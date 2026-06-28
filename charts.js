let dauChartInstance     = null;
let revenueChartInstance = null;

function buildDAUChart(days) {
  const ctx  = document.getElementById('dauChart');
  const data = DB.generateDAU(days);

  if (dauChartInstance) { dauChartInstance.destroy(); }

  dauChartInstance = new Chart(ctx, {
    data: {
      labels: data.labels,
      datasets: [
        {
          type: 'line',
          label: 'DAU',
          data: data.dau,
          borderColor: '#a78bfa',
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 4,
          pointHoverBackgroundColor: '#a78bfa',
          tension: 0.4,
          yAxisID: 'y',
          fill: true,
          backgroundColor: 'rgba(124,58,237,0.06)'
        },
        {
          type: 'bar',
          label: 'Events',
          data: data.events,
          backgroundColor: 'rgba(79,70,229,0.18)',
          borderColor: 'rgba(79,70,229,0.4)',
          borderWidth: 1,
          yAxisID: 'y2',
          borderRadius: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#14141f',
          borderColor: '#ffffff18',
          borderWidth: 1,
          titleColor: '#e8e6f0',
          bodyColor: '#9896a8',
          titleFont: { size: 10, family: 'JetBrains Mono' },
          bodyFont:  { size: 10, family: 'JetBrains Mono' },
          padding: 8
        }
      },
      scales: {
        x: {
          ticks: {
            color: '#5c5a6e',
            font: { size: 8 },
            maxTicksLimit: days > 30 ? 10 : 8,
            maxRotation: 0
          },
          grid: { color: '#ffffff08' }
        },
        y: {
          position: 'left',
          ticks: { color: '#5c5a6e', font: { size: 8 } },
          grid:  { color: '#ffffff08' },
          title: { display: true, text: 'Users', color: '#5c5a6e', font: { size: 8 } }
        },
        y2: {
          position: 'right',
          ticks: { color: '#5c5a6e', font: { size: 8 } },
          grid:  { display: false },
          title: { display: true, text: 'Events', color: '#5c5a6e', font: { size: 8 } }
        }
      }
    }
  });
}

function buildRevenueChart() {
  const ctx = document.getElementById('revenueChart');
  const d   = DB.revenue;

  if (revenueChartInstance) { revenueChartInstance.destroy(); }

  revenueChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: d.labels,
      datasets: [{
        data: d.values,
        backgroundColor: d.colors,
        borderColor: '#0a0a0f',
        borderWidth: 3,
        hoverOffset: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '72%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#14141f',
          borderColor: '#ffffff18',
          borderWidth: 1,
          titleColor: '#e8e6f0',
          bodyColor: '#9896a8',
          titleFont: { size: 10, family: 'JetBrains Mono' },
          bodyFont:  { size: 10, family: 'JetBrains Mono' },
          callbacks: {
            label: ctx => ` $${ctx.raw.toLocaleString()} · ${Math.round(ctx.raw / d.values.reduce((a, b) => a + b, 0) * 100)}%`
          }
        }
      }
    }
  });

  const leg   = document.getElementById('revLegend');
  const total = d.values.reduce((a, b) => a + b, 0);
  leg.innerHTML = '';
  d.labels.forEach((label, i) => {
    const pct = Math.round(d.values[i] / total * 100);
    leg.innerHTML += `
      <div class="rev-row">
        <span class="rev-label">
          <span class="rev-dot" style="background:${d.colors[i]}"></span>${label}
        </span>
        <span class="rev-value">$${d.values[i].toLocaleString()} · ${pct}%</span>
      </div>`;
  });
}

function buildFunnel() {
  const el  = document.getElementById('funnelContainer');
  const max = DB.funnel[0].count;
  el.innerHTML = '';
  DB.funnel.forEach((step, i) => {
    const pct       = Math.round(step.count / max * 100);
    const conv      = i === 0 ? '—' : Math.round(step.count / DB.funnel[i - 1].count * 100) + '%';
    const convColor = i === 0 ? '#5c5a6e' : '#a78bfa';
    el.innerHTML += `
      <div class="funnel-step">
        <div class="funnel-bar-wrap">
          <div class="funnel-fill" style="width:${pct}%;background:${step.color};">
            <span class="funnel-name">${step.name}</span>
          </div>
        </div>
        <div class="funnel-count">${step.count.toLocaleString()}</div>
        <div class="funnel-pct" style="color:${convColor};">${conv}</div>
      </div>`;
  });
}

function buildFeatures() {
  const el = document.getElementById('featureContainer');
  el.innerHTML = '';
  DB.features.forEach(f => {
    const color = f.pct > 70 ? '#10b981' : f.pct > 40 ? '#7c3aed' : '#4f46e5';
    el.innerHTML += `
      <div class="bar-row">
        <span class="bar-label">${f.name}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${f.pct}%;background:${color};"></div></div>
        <span class="bar-val">${f.pct}%</span>
      </div>`;
  });
}

function buildHeatmap() {
  const grid = document.getElementById('heatmapGrid');
  grid.innerHTML = '';
  DB.heatmap.forEach((v, i) => {
    const alpha  = 0.08 + v * 0.82;
    const cell   = document.createElement('div');
    const events = Math.round(v * 12400);
    cell.className        = 'heatmap-cell';
    cell.style.background = `rgba(124,58,237,${alpha.toFixed(2)})`;
    cell.title            = `${String(i).padStart(2, '0')}:00 — ${events.toLocaleString()} events`;
    grid.appendChild(cell);
  });
}

function buildInsights() {
  const el = document.getElementById('insightsBody');
  el.innerHTML = '';
  DB.insights.forEach(ins => {
    el.innerHTML += `
      <div class="insight">
        <div class="insight-type ${ins.type}">${ins.typeLabel}</div>
        <div class="insight-text">${ins.text}</div>
        <div class="insight-stat ${ins.statClass}">${ins.stat}</div>
      </div>`;
  });
}
