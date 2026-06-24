function renderNav(activePage) {
  const username = sessionStorage.getItem('sentinel_username') || 'admin';
  const pages = [
    { id: 'dashboard', href: 'dashboard.html', icon: 'bi-speedometer2', label: 'Dashboard' },
    { id: 'activities', href: 'activities.html', icon: 'bi-activity', label: 'Activities' },
    { id: 'alerts', href: 'alerts.html', icon: 'bi-exclamation-triangle', label: 'Alerts' },
    { id: 'users', href: 'users.html', icon: 'bi-people', label: 'Users' },
    { id: 'analytics', href: 'analytics.html', icon: 'bi-bar-chart-line', label: 'Analytics' },
    { id: 'reports', href: 'reports.html', icon: 'bi-file-earmark-pdf', label: 'Reports' },
  ];

  const navLinks = pages.map((p) =>
    `<li class="nav-item"><a class="nav-link ${activePage === p.id ? 'active' : ''}" href="${p.href}"><i class="bi ${p.icon} me-1"></i> ${p.label}</a></li>`
  ).join('');

  return `
  <nav class="navbar navbar-expand-lg navbar-dark sentinel-nav">
    <div class="container-fluid px-4">
      <a class="navbar-brand d-flex align-items-center gap-2" href="dashboard.html">
        <i class="bi bi-shield-lock-fill brand-icon"></i>
        <span class="brand-text">Sentinel<span class="text-accent">UEBA</span></span>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav me-auto ms-lg-4">${navLinks}</ul>
        <div class="d-flex align-items-center gap-3">
          <span class="status-badge"><span class="pulse-dot"></span> Live Monitoring</span>
          <span class="text-muted small"><i class="bi bi-person-circle me-1"></i>${username}</span>
          <a href="index.html" onclick="logout()" class="btn btn-outline-accent btn-sm"><i class="bi bi-box-arrow-right"></i> Logout</a>
        </div>
      </div>
    </div>
  </nav>`;
}

function initPage(activePage, renderFn) {
  if (!requireAuth()) return;
  document.getElementById('navbar').innerHTML = renderNav(activePage);
  getData();
  renderFn();
}

function riskBadge(level, score) {
  return `<span class="badge risk-${level.toLowerCase()}">${level} (${Math.round(score)})</span>`;
}

function severityBadge(sev) {
  return `<span class="badge severity-badge-${sev.toLowerCase()}">${sev}</span>`;
}
