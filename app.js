let currentRange  = '7';
let currentFilter = 'all';
let currentPage   = 1;
const PAGE_SIZE   = 6;

document.addEventListener('DOMContentLoaded', () => {
  buildInsights();
  buildDAUChart(7);
  buildRevenueChart();
  buildFunnel();
  buildFeatures();
  buildHeatmap();
  renderTable();
  startLiveClock();
  bindEvents();
});

function startLiveClock() {
  const el = document.getElementById('lastUpdated');
  let secs = 0;
  setInterval(() => {
    secs++;
    if (secs < 60)        el.textContent = `${secs}s ago`;
    else if (secs < 3600) el.textContent = `${Math.floor(secs / 60)}m ago`;
    else                  el.textContent = `${Math.floor(secs / 3600)}h ago`;
  }, 1000);
}

function bindEvents() {

  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      const page = item.dataset.page || 'dashboard';
      document.getElementById('pageTitle').textContent = formatPageTitle(page);
      showToast(`Navigated to ${formatPageTitle(page)}`);
    });
  });

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentRange = tab.dataset.range;
      buildDAUChart(parseInt(currentRange));
      updateKPIs(currentRange);
      showToast(`Switched to ${tab.textContent} view`);
    });
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      currentPage   = 1;
      renderTable();
    });
  });

  document.getElementById('searchInput').addEventListener('input', e => {
    currentPage = 1;
    renderTable(e.target.value);
  });

  document.getElementById('prevPage').addEventListener('click', () => {
    if (currentPage > 1) { currentPage--; renderTable(); }
  });

  document.getElementById('nextPage').addEventListener('click', () => {
    const filtered = getFilteredUsers();
    const pages    = Math.ceil(filtered.length / PAGE_SIZE);
    if (currentPage < pages) { currentPage++; renderTable(); }
  });

  document.getElementById('exportBtn').addEventListener('click', () => {
    exportCSV();
  });

  document.getElementById('reportBtn').addEventListener('click', () => {
    showToast('Report builder coming soon — connect your data source first.');
  });

  document.getElementById('refreshInsights').addEventListener('click', () => {
    const el = document.getElementById('insightsBody');
    el.style.opacity = '0.4';
    setTimeout(() => {
      buildInsights();
      el.style.opacity = '1';
      document.getElementById('scanTime').textContent = 'just now';
      showToast('AI insights refreshed');
    }, 800);
  });
}

function updateKPIs(range) {
  const d = DB.kpi[range];
  if (!d) return;
  animateValue('kpiMAU',     d.mau);
  animateValue('kpiMRR',     d.mrr);
  animateValue('kpiSession', d.session);
  animateValue('kpiAdopt',   d.adopt);
  setDelta('kpiMAUDelta',     d.mauD,   d.mauUp);
  setDelta('kpiMRRDelta',     d.mrrD,   d.mrrUp);
  setDelta('kpiSessionDelta', d.sessD,  d.sessUp);
  setDelta('kpiAdoptDelta',   d.adoptD, d.adoptUp);
}

function animateValue(id, val) {
  const el = document.getElementById(id);
  el.style.opacity = '0.4';
  setTimeout(() => { el.textContent = val; el.style.opacity = '1'; }, 200);
}

function setDelta(id, val, isUp) {
  const el       = document.getElementById(id);
  el.textContent = (isUp ? '▲ ' : '▼ ') + val.replace(/^[+-]/, '');
  el.className   = 'kpi-delta ' + (isUp ? 'up' : 'down');
}

function getFilteredUsers(search = '') {
  return DB.users.filter(u => {
    const matchFilter = currentFilter === 'all' || u.status === currentFilter;
    const matchSearch = !search ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });
}

function renderTable(search = document.getElementById('searchInput').value) {
  const filtered = getFilteredUsers(search);
  const pages    = Math.ceil(filtered.length / PAGE_SIZE) || 1;
  if (currentPage > pages) currentPage = pages;

  const slice = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const tbody = document.getElementById('userTableBody');
  tbody.innerHTML = '';

  if (slice.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--text3);">No users match this filter.</td></tr>`;
  } else {
    slice.forEach(u => {
      const initials = u.name.split(' ').map(n => n[0]).join('');
      tbody.innerHTML += `
        <tr>
          <td>
            <div class="user-cell">
              <div class="user-avatar">${initials}</div>
              <div>
                <div class="user-cell-name">${u.name}</div>
                <div class="user-cell-email">${u.email}</div>
              </div>
            </div>
          </td>
          <td style="color:#a78bfa;">${u.plan}</td>
          <td style="color:#5c5a6e;">${u.seen}</td>
          <td>${u.sessions.toLocaleString()}</td>
          <td>${u.events.toLocaleString()}</td>
          <td style="color:#e8e6f0;font-weight:600;">${u.mrr}</td>
          <td><span class="pill ${u.status}">${u.status}</span></td>
        </tr>`;
    });
  }

  document.getElementById('tableCount').textContent = `Showing ${slice.length} of ${filtered.length} users`;
  document.getElementById('pageInfo').textContent   = `Page ${currentPage} of ${pages}`;
  document.getElementById('userCount').textContent  = filtered.length;
}

function exportCSV() {
  const headers = ['Name', 'Email', 'Plan', 'Last Seen', 'Sessions', 'Events', 'MRR', 'Status'];
  const rows    = DB.users.map(u => [u.name, u.email, u.plan, u.seen, u.sessions, u.events, u.mrr, u.status]);
  const csv     = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob    = new Blob([csv], { type: 'text/csv' });
  const url     = URL.createObjectURL(blob);
  const a       = document.createElement('a');
  a.href        = url;
  a.download    = `proxima-users-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('CSV exported successfully');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

function formatPageTitle(page) {
  const map = {
    dashboard:  'Product Analytics',
    realtime:   'Real-time Monitor',
    events:     'Event Explorer',
    funnels:    'Conversion Funnels',
    retention:  'Retention Analysis',
    paths:      'User Paths',
    segments:   'User Segments',
    cohorts:    'Cohort Analysis',
    profiles:   'User Profiles',
    mrr:        'MRR / ARR',
    churn:      'Churn Analysis',
    insights:   'AI Insights',
    forecasts:  'Forecasts'
  };
  return map[page] || 'Dashboard';
}
