/**
 * Competitive Landscape Module — India MedTech CDD Platform
 * Handles company benchmarking, radar comparisons, SWOT analysis, and segment imports
 */

window.Modules = window.Modules || {};

window.Modules.Competitive = {
  initialized: false,
  containerId: null,
  radarChart: null,

  init(containerId) {
    this.containerId = containerId;
    this.initialized = true;
    this.radarChart = null;
  },

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    container.innerHTML = '';
    container.className = 'module-container animate-in';

    const companies = window.AppData.companies;
    const marketData = window.AppData.marketData;
    if (!companies) {
      container.innerHTML = '<div class="alert error">Company data not loaded.</div>';
      return;
    }

    // ── 1. KPI CARDS ─────────────────────────────────────────
    const totalRev = companies.reduce((acc, c) => acc + c.revenue2025, 0);
    const avgRd = companies.reduce((acc, c) => acc + c.rdSpend, 0) / companies.length;
    const topPlayer = [...companies].sort((a,b) => b.marketShare - a.marketShare)[0];

    const kpiRow = document.createElement('div');
    kpiRow.className = 'metrics-grid';
    kpiRow.innerHTML = `
      <div class="card card-metric">
        <div class="metric-label">Tracked Competitors</div>
        <div class="metric-value">${companies.length} Companies</div>
        <div class="metric-change positive">Listed & Private</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Aggregated Revenue (2025)</div>
        <div class="metric-value">$${totalRev.toLocaleString()}M</div>
        <div class="metric-change positive">14.5% Aggregate CAGR</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Average R&D Spend</div>
        <div class="metric-value">${avgRd.toFixed(1)}%</div>
        <div class="metric-change positive">Of Net Revenue</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Market Leader (Share)</div>
        <div class="metric-value">${topPlayer.name}</div>
        <div class="metric-change positive">${topPlayer.marketShare}% Share</div>
      </div>
    `;
    container.appendChild(kpiRow);

    // ── 2. CHARTS GRID ────────────────────────────────────────
    const chartsRow = document.createElement('div');
    chartsRow.className = 'chart-grid mt-6';
    chartsRow.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="chart-title">Revenue Benchmarking ($ Millions, 2025)</h3>
        </div>
        <div class="card-body">
          <div class="chart-container" style="height: 320px; position: relative;">
            <canvas id="rev-bench-canvas"></canvas>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <h3 class="chart-title">Competitor Positioning Matrix</h3>
          <p class="text-muted" style="font-size:0.75rem; margin-top:-5px;">Bubble size represents Market Share %</p>
        </div>
        <div class="card-body">
          <div class="chart-container" style="height: 320px; position: relative;">
            <canvas id="positioning-canvas"></canvas>
          </div>
        </div>
      </div>
    `;
    container.appendChild(chartsRow);

    // ── 3. COMPARISON RADAR & SWOT SECTION ────────────────────
    const compareRow = document.createElement('div');
    compareRow.className = 'chart-grid mt-6';
    compareRow.innerHTML = `
      <div class="card">
        <div class="card-header flex justify-between items-center">
          <h3>Competitor Feature Comparison</h3>
          <div style="display: flex; gap: 8px;">
            <select id="comp-sel-1" class="form-select" style="max-width:140px; padding: 4px 8px; font-size:0.85rem; border-radius:6px; background:#111827; color:#f1f5f9; border:1px solid rgba(255,255,255,0.1);"></select>
            <select id="comp-sel-2" class="form-select" style="max-width:140px; padding: 4px 8px; font-size:0.85rem; border-radius:6px; background:#111827; color:#f1f5f9; border:1px solid rgba(255,255,255,0.1);"></select>
            <select id="comp-sel-3" class="form-select" style="max-width:140px; padding: 4px 8px; font-size:0.85rem; border-radius:6px; background:#111827; color:#f1f5f9; border:1px solid rgba(255,255,255,0.1);"></select>
          </div>
        </div>
        <div class="card-body">
          <div class="chart-container" style="height: 320px; position: relative;">
            <canvas id="radar-canvas"></canvas>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header flex justify-between items-center">
          <h3>Strategic SWOT Analysis</h3>
          <select id="swot-comp-sel" class="form-select" style="max-width:180px; padding: 4px 8px; font-size:0.85rem; border-radius:6px; background:#111827; color:#f1f5f9; border:1px solid rgba(255,255,255,0.1);"></select>
        </div>
        <div class="card-body" id="swot-display" style="height:320px; overflow-y:auto;">
          <!-- Populated dynamically -->
        </div>
      </div>
    `;
    container.appendChild(compareRow);

    // Populate selectors and wire comparison
    this.setupComparison(companies);

    // Render Charts
    this.renderCharts(companies, marketData);

    // ── 4. DETAILED COMPETITOR TABLE ──────────────────────────
    const tableCard = document.createElement('div');
    tableCard.className = 'card mt-6';
    tableCard.innerHTML = `
      <div class="card-header">
        <h3>Competitor Profiles & Financial Metrics</h3>
      </div>
      <div class="card-body">
        <table class="data-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Founded</th>
              <th>HQ</th>
              <th>Revenue (2025)</th>
              <th>CAGR (YoY)</th>
              <th>Export Revenue %</th>
              <th>R&D Spend %</th>
              <th>Market Share %</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            ${companies.map(c => {
              const yoyGrowth = (((c.revenue2025 - c.revenue2024)/c.revenue2024) * 100).toFixed(1);
              return `
                <tr style="cursor: pointer;" onclick="window.Modules.Competitive.showCompanyDetailModal('${c.id}')">
                  <td style="font-weight:600; color: #3b82f6;">${c.name}</td>
                  <td>${c.founded}</td>
                  <td>${c.headquarters.split(',')[0]}</td>
                  <td>$${c.revenue2025}M</td>
                  <td class="positive">+${yoyGrowth}%</td>
                  <td>${c.exportRevenue}%</td>
                  <td>${c.rdSpend}%</td>
                  <td style="font-weight:600;">${c.marketShare}%</td>
                  <td><span class="badge ${c.type === 'Public' ? 'badge-blue' : 'badge-gold'}">${c.type}</span></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
    container.appendChild(tableCard);
  },

  renderCharts(companies, marketData) {
    // Sort companies by revenue for bar chart
    const sortedComps = [...companies].sort((a,b) => b.revenue2025 - a.revenue2025).slice(0, 10);
    const names = sortedComps.map(c => c.name);
    const revenues = sortedComps.map(c => c.revenue2025);

    // 1. Horizontal Bar Chart: Revenue Benchmarking
    window.ChartFactory.createHorizontalBarChart('rev-bench-canvas', names, [
      {
        label: 'Revenue ($ Millions)',
        data: revenues,
        backgroundColor: '#3b82f6cc',
        borderColor: '#3b82f6'
      }
    ]);

    // 2. Positioning Bubble Chart (Revenue, Growth, Market Share)
    const bubbleData = companies.map((c, i) => {
      const growth = ((c.revenue2025 - c.revenue2024) / c.revenue2024) * 100;
      return {
        label: c.name,
        data: [{
          x: c.revenue2025,
          y: growth,
          r: c.marketShare * 3 + 2 // Radius scales with market share
        }],
        backgroundColor: window.ChartFactory.colors[i % window.ChartFactory.colors.length] + 'aa',
        borderColor: window.ChartFactory.colors[i % window.ChartFactory.colors.length]
      };
    });

    window.ChartFactory.createBubbleChart('positioning-canvas', bubbleData, {
      scales: {
        x: {
          title: { display: true, text: 'Revenue (USD Million)', color: '#94a3b8' },
          min: 0,
        },
        y: {
          title: { display: true, text: 'Revenue Growth Rate (%)', color: '#94a3b8' },
          min: 0,
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(context) {
              const dataset = context.dataset;
              const point = dataset.data[0];
              return `${dataset.label}: Rev $${point.x}M, Growth ${point.y.toFixed(1)}%, Share ${(point.r - 2)/3}%`;
            }
          }
        }
      }
    });
  },

  setupComparison(companies) {
    const sel1 = document.getElementById('comp-sel-1');
    const sel2 = document.getElementById('comp-sel-2');
    const sel3 = document.getElementById('comp-sel-3');
    const swotSel = document.getElementById('swot-comp-sel');

    if (!sel1 || !sel2 || !sel3 || !swotSel) return;

    // Pop options
    companies.forEach((c, idx) => {
      const opt = `<option value="${c.id}">${c.name}</option>`;
      sel1.innerHTML += opt;
      sel2.innerHTML += opt;
      sel3.innerHTML += opt;
      swotSel.innerHTML += opt;
    });

    // Default selections
    sel1.value = companies[0].id;
    sel2.value = companies[1] ? companies[1].id : companies[0].id;
    sel3.value = companies[2] ? companies[2].id : companies[0].id;
    swotSel.value = companies[0].id;

    // Hook listeners
    const updateRadar = () => {
      this.renderRadarChart(companies);
    };

    const updateSwot = () => {
      const comp = companies.find(c => c.id === swotSel.value);
      const swotBox = document.getElementById('swot-display');
      if (comp && swotBox) {
        swotBox.innerHTML = `
          <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 12px; height: 100%;">
            <div style="border: 1px solid rgba(16,185,129,0.15); background:rgba(16,185,129,0.02); padding: 12px; border-radius: 8px;">
              <h4 style="margin:0 0 8px 0; color:#10b981; display:flex; align-items:center;">
                <span style="font-size:1.15rem; margin-right:4px;">S</span> Strengths
              </h4>
              <ul style="padding-left:16px; margin:0; font-size:0.85rem; color:#94a3b8; line-height:1.4;">
                ${comp.strengths.map(s => `<li style="margin-bottom:6px;">${s}</li>`).join('')}
              </ul>
            </div>
            <div style="border: 1px solid rgba(239,68,68,0.15); background:rgba(239,68,68,0.02); padding: 12px; border-radius: 8px;">
              <h4 style="margin:0 0 8px 0; color:#ef4444; display:flex; align-items:center;">
                <span style="font-size:1.15rem; margin-right:4px;">W</span> Weaknesses
              </h4>
              <ul style="padding-left:16px; margin:0; font-size:0.85rem; color:#94a3b8; line-height:1.4;">
                ${comp.weaknesses.map(w => `<li style="margin-bottom:6px;">${w}</li>`).join('')}
              </ul>
            </div>
            <div style="border: 1px solid rgba(59,130,246,0.15); background:rgba(59,130,246,0.02); padding: 12px; border-radius: 8px;">
              <h4 style="margin:0 0 8px 0; color:#3b82f6; display:flex; align-items:center;">
                <span style="font-size:1.15rem; margin-right:4px;">O</span> Opportunities
              </h4>
              <ul style="padding-left:16px; margin:0; font-size:0.85rem; color:#94a3b8; line-height:1.4;">
                <li style="margin-bottom:6px;">Benefit from expanding Production-Linked Incentive (PLI) Scheme.</li>
                <li style="margin-bottom:6px;">Expand export presence to fast-growing GCC and SE Asia markets.</li>
                <li style="margin-bottom:6px;">Leverage AI integration for diagnostic equipment.</li>
              </ul>
            </div>
            <div style="border: 1px solid rgba(245,158,11,0.15); background:rgba(245,158,11,0.02); padding: 12px; border-radius: 8px;">
              <h4 style="margin:0 0 8px 0; color:#f59e0b; display:flex; align-items:center;">
                <span style="font-size:1.15rem; margin-right:4px;">T</span> Threats
              </h4>
              <ul style="padding-left:16px; margin:0; font-size:0.85rem; color:#94a3b8; line-height:1.4;">
                <li style="margin-bottom:6px;">Increased competition from foreign multinational MedTech players.</li>
                <li style="margin-bottom:6px;">Strict price capping policies on implants and cardiac devices in India.</li>
                <li style="margin-bottom:6px;">Fluctuations in foreign exchange rates affecting raw materials.</li>
              </ul>
            </div>
          </div>
        `;
      }
    };

    sel1.addEventListener('change', updateRadar);
    sel2.addEventListener('change', updateRadar);
    sel3.addEventListener('change', updateRadar);
    swotSel.addEventListener('change', updateSwot);

    updateRadar();
    updateSwot();
  },

  renderRadarChart(companies) {
    const c1Id = document.getElementById('comp-sel-1').value;
    const c2Id = document.getElementById('comp-sel-2').value;
    const c3Id = document.getElementById('comp-sel-3').value;

    const c1 = companies.find(c => c.id === c1Id);
    const c2 = companies.find(c => c.id === c2Id);
    const c3 = companies.find(c => c.id === c3Id);

    // Let's normalized data to a 1-100 scale based on the maximum in the array
    const maxRev = Math.max(...companies.map(c => c.revenue2025));
    const maxEmployees = Math.max(...companies.map(c => c.employees));
    const maxShare = Math.max(...companies.map(c => c.marketShare));
    const maxExport = 100; // already pct
    const maxRd = Math.max(...companies.map(c => c.rdSpend));

    const getScores = (c) => [
      (c.revenue2025 / maxRev) * 100,
      (c.employees / maxEmployees) * 100,
      (c.exportRevenue / maxExport) * 100,
      (c.rdSpend / maxRd) * 100,
      (c.marketShare / maxShare) * 100
    ];

    const labels = ['Revenue Size', 'Talent Base (FTEs)', 'Export Focus', 'R&D Intention', 'Market Share'];
    
    const datasets = [];
    if (c1) {
      datasets.push({
        label: c1.name,
        data: getScores(c1),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)'
      });
    }
    if (c2) {
      datasets.push({
        label: c2.name,
        data: getScores(c2),
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.1)'
      });
    }
    if (c3) {
      datasets.push({
        label: c3.name,
        data: getScores(c3),
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)'
      });
    }

    window.ChartFactory.createRadarChart('radar-canvas', labels, datasets, {
      scales: {
        r: {
          suggestedMin: 0,
          suggestedMax: 100
        }
      }
    });
  },

  showCompanyDetailModal(companyId) {
    const comp = window.AppData.companies.find(c => c.id === companyId);
    if (!comp) return;

    const contentHTML = `
      <div style="padding: 10px 0;">
        <p style="font-size:1.05rem; line-height:1.5; color:#e2e8f0; margin-bottom:16px;">${comp.description}</p>
        
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px; margin-bottom:20px;">
          <div>
            <h4 style="color:#3b82f6; margin-bottom:8px;">Operational Metrics</h4>
            <table class="data-table" style="font-size:0.85rem;">
              <tr><td>HQ Location</td><td style="color:#f1f5f9;">${comp.headquarters}</td></tr>
              <tr><td>Founded Year</td><td style="color:#f1f5f9;">${comp.founded}</td></tr>
              <tr><td>Employee Base</td><td style="color:#f1f5f9;">${comp.employees.toLocaleString()} FTEs</td></tr>
              <tr><td>Website</td><td><a href="${comp.website}" target="_blank" style="color:#3b82f6; text-decoration:none;">Link</a></td></tr>
            </table>
          </div>
          <div>
            <h4 style="color:#f59e0b; margin-bottom:8px;">Financial Details</h4>
            <table class="data-table" style="font-size:0.85rem;">
              <tr><td>2025 Net Revenue</td><td style="color:#f1f5f9;">$${comp.revenue2025} Million</td></tr>
              <tr><td>R&D Intensity</td><td style="color:#f1f5f9;">${comp.rdSpend}% of Revenue</td></tr>
              <tr><td>Export Dependency</td><td style="color:#f1f5f9;">${comp.exportRevenue}% Exported</td></tr>
              <tr><td>Regulatory Type</td><td><span class="badge ${comp.type === 'Public' ? 'badge-blue' : 'badge-gold'}">${comp.type}</span></td></tr>
            </table>
          </div>
        </div>

        <h4 style="color:#10b981; margin-bottom:8px;">Key Product Portfolios</h4>
        <div class="flex flex-wrap gap-2 mb-4">
          ${comp.keyProducts.map(p => `<span class="badge badge-blue" style="font-size:0.8rem; padding: 4px 8px;">${p}</span>`).join('')}
        </div>

        <h4 style="color:#ef4444; margin-bottom:8px;">Recent Corporate News</h4>
        <ul style="padding-left:20px; color:#94a3b8; font-size:0.85rem; line-height:1.5;">
          ${comp.recentNews.map(n => `<li style="margin-bottom:6px;"><strong>${n.date}</strong>: ${n.headline}</li>`).join('')}
        </ul>
      </div>
    `;

    const footerHTML = `
      <button class="btn btn-secondary" onclick="window.App.hideModal()">Close Dashboard Profile</button>
      <button class="btn btn-primary" onclick="window.App.hideModal(); window.App.navigateTo('fact-base');">Add to Fact Base</button>
    `;

    window.App.showModal(comp.name, contentHTML, footerHTML);
  },

  getExportData() {
    const companies = window.AppData.companies;
    return {
      title: 'Competitive Analysis',
      sheets: {
        'Competitors': companies.map(c => ({
          'Company Name': c.name,
          'HQ': c.headquarters,
          'Founded': c.founded,
          'Company Type': c.type,
          'Revenue 2025 ($M)': c.revenue2025,
          'Revenue 2024 ($M)': c.revenue2024,
          'Revenue 2023 ($M)': c.revenue2023,
          'Employees': c.employees,
          'Market Share (%)': c.marketShare,
          'R&D Intensity (%)': c.rdSpend,
          'Export Revenue (%)': c.exportRevenue,
          'Key Products': c.keyProducts.join(', '),
          'Strengths': c.strengths.join('; '),
          'Weaknesses': c.weaknesses.join('; ')
        }))
      }
    };
  }
};
