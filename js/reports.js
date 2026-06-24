function generateReportPDF(title, sections) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  let y = 20;

  doc.setFontSize(18);
  doc.setTextColor(0, 150, 120);
  doc.text(title, 14, y);
  y += 10;

  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, y);
  y += 12;

  sections.forEach((section) => {
    if (y > 270) { doc.addPage(); y = 20; }

    doc.setFontSize(13);
    doc.setTextColor(26, 35, 50);
    doc.text(section.title, 14, y);
    y += 8;

    doc.setFontSize(10);
    doc.setTextColor(60);

    if (typeof section.content === 'string') {
      const lines = doc.splitTextToSize(section.content, 180);
      doc.text(lines, 14, y);
      y += lines.length * 5 + 8;
    } else if (Array.isArray(section.content)) {
      doc.autoTable({
        startY: y,
        head: [section.content[0]],
        body: section.content.slice(1),
        theme: 'grid',
        headStyles: { fillColor: [26, 35, 50] },
        margin: { left: 14 },
      });
      y = doc.lastAutoTable.finalY + 12;
    }
  });

  return doc;
}

function saveReport(data, type, title, summary, doc) {
  const filename = `${type}_report_${new Date().toISOString().slice(0, 10)}.pdf`;
  doc.save(filename);
  data.reports.unshift({
    id: data.nextId.report++,
    report_type: type,
    title,
    summary,
    filename,
    generated_by: sessionStorage.getItem('sentinel_username') || 'admin',
    created_at: new Date().toISOString(),
  });
  saveData(data);
}

function generateDailyReport() {
  const data = getData();
  const today = new Date().toISOString().slice(0, 10);
  const activities = data.activities.filter((a) => a.login_time.startsWith(today));
  const alerts = data.alerts.filter((a) => a.created_at.startsWith(today));
  const highRisk = data.users.filter((u) => u.risk_level === 'High' && u.role === 'user').length;

  const doc = generateReportPDF(`SentinelUEBA Daily Report — ${today}`, [
    { title: 'Executive Summary', content: `Daily security report. Activities: ${activities.length}, Alerts: ${alerts.length}, High-risk users: ${highRisk}.` },
    { title: 'Metrics', content: [['Metric', 'Count'], ['Activities', String(activities.length)], ['Alerts', String(alerts.length)], ['High-Risk Users', String(highRisk)]] },
  ]);

  saveReport(data, 'daily', `Daily Report — ${today}`, `${activities.length} activities, ${alerts.length} alerts`, doc);
  return `Daily report generated (${activities.length} activities)`;
}

function generateWeeklyReport() {
  const data = getData();
  const weekAgo = new Date(Date.now() - 7 * 86400000);

  const activities = data.activities.filter((a) => new Date(a.login_time) >= weekAgo);
  const alerts = data.alerts.filter((a) => new Date(a.created_at) >= weekAgo);

  const doc = generateReportPDF('SentinelUEBA Weekly Report', [
    { title: 'Weekly Overview', content: `7-day period. Total activities: ${activities.length}, alerts: ${alerts.length}.` },
    { title: 'Alert Breakdown', content: [['Severity', 'Count'], ['High', String(alerts.filter((a) => a.severity === 'High').length)], ['Medium', String(alerts.filter((a) => a.severity === 'Medium').length)], ['Low', String(alerts.filter((a) => a.severity === 'Low').length)]] },
  ]);

  saveReport(data, 'weekly', 'Weekly Report', `${activities.length} activities over 7 days`, doc);
  return 'Weekly report downloaded as PDF';
}

function generateHighRiskReport() {
  const data = getData();
  const risky = data.users.filter((u) => u.role === 'user' && ['High', 'Medium'].includes(u.risk_level)).sort((a, b) => b.risk_score - a.risk_score);

  const rows = [['Username', 'Department', 'Risk Score', 'Level'], ...risky.map((u) => [u.username, u.department, String(Math.round(u.risk_score)), u.risk_level])];

  const doc = generateReportPDF('SentinelUEBA High-Risk User Report', [
    { title: 'Analysis', content: `${risky.length} users with elevated risk profiles.` },
    { title: 'Risk Users', content: rows },
  ]);

  saveReport(data, 'high_risk', 'High-Risk User Report', `${risky.length} medium/high risk users`, doc);
  return `High-risk report generated (${risky.length} users)`;
}
