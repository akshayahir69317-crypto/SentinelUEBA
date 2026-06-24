const SentinelCharts = {
  accent: '#00d4aa',
  danger: '#ff4757',
  warning: '#ffa502',
  info: '#3498db',
  success: '#2ed573',

  line(ctx, labels, datasets) {
    return new Chart(ctx, {
      type: 'line',
      data: { labels, datasets },
      options: {
        responsive: true,
        plugins: { legend: { labels: { color: '#8892a4' } } },
        scales: {
          x: { ticks: { color: '#8892a4' }, grid: { color: '#2a3548' } },
          y: { ticks: { color: '#8892a4' }, grid: { color: '#2a3548' }, beginAtZero: true },
        },
      },
    });
  },

  doughnut(ctx, labels, data, colors) {
    return new Chart(ctx, {
      type: 'doughnut',
      data: { labels, datasets: [{ data, backgroundColor: colors, borderWidth: 0 }] },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom', labels: { color: '#8892a4', padding: 12 } } },
      },
    });
  },

  bar(ctx, labels, data, colors) {
    return new Chart(ctx, {
      type: 'bar',
      data: { labels, datasets: [{ label: 'Risk Score', data, backgroundColor: colors }] },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { color: '#8892a4' }, grid: { color: '#2a3548' } },
          y: { ticks: { color: '#8892a4' }, grid: { color: '#2a3548' }, beginAtZero: true, max: 100 },
        },
      },
    });
  },

  getRiskTrend(data) {
    const daily = {};
    data.activities.forEach((a) => {
      const key = a.login_time.slice(0, 10);
      if (!daily[key]) daily[key] = { scores: [], high: 0, medium: 0 };
      daily[key].scores.push(a.risk_score);
      if (a.risk_level === 'High') daily[key].high++;
      if (a.risk_level === 'Medium') daily[key].medium++;
    });
    const labels = Object.keys(daily).sort();
    return {
      labels,
      avg: labels.map((d) => Math.round(daily[d].scores.reduce((s, v) => s + v, 0) / daily[d].scores.length)),
      high: labels.map((d) => daily[d].high),
      medium: labels.map((d) => daily[d].medium),
    };
  },

  getAlertStats(data) {
    const bySeverity = {};
    data.alerts.filter((a) => !a.is_resolved).forEach((a) => {
      bySeverity[a.severity] = (bySeverity[a.severity] || 0) + 1;
    });
    return bySeverity;
  },

  getAlertByType(data) {
    const byType = {};
    data.alerts.forEach((a) => {
      byType[a.alert_type] = (byType[a.alert_type] || 0) + 1;
    });
    return byType;
  },

  getBehaviorTrends(data) {
    const daily = {};
    data.activities.forEach((a) => {
      const key = a.login_time.slice(0, 10);
      if (!daily[key]) daily[key] = { files: 0, downloads: 0, failed: 0, offHours: 0 };
      daily[key].files += a.files_accessed || 0;
      daily[key].downloads += a.download_count || 0;
      daily[key].failed += a.failed_login_attempts || 0;
      daily[key].offHours += a.is_off_hours ? 1 : 0;
    });
    const labels = Object.keys(daily).sort();
    return {
      labels,
      files: labels.map((d) => daily[d].files),
      downloads: labels.map((d) => daily[d].downloads),
      failed: labels.map((d) => daily[d].failed),
    };
  },

  getTopRiskyUsers(data) {
    return data.users
      .filter((u) => u.role === 'user')
      .sort((a, b) => b.risk_score - a.risk_score)
      .slice(0, 10);
  },
};
