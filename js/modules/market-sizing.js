/**
 * Market Sizing Module — India MedTech CDD Platform
 * Handles bottom-up & top-down models, growth trends, segment analysis, and sensitivity tables
 */

window.Modules = window.Modules || {};

window.Modules.MarketSizing = {
  initialized: false,
  containerId: null,
  charts: {},

  init(containerId) {
    this.containerId = containerId;
    this.initialized = true;
    this.charts = {};
  },

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;
    
    // Clear and add basic layout
    container.innerHTML = '';
    container.className = 'module-container animate-in';

    const data = window.AppData.marketData;
    if (!data) {
      container.innerHTML = '<div class="alert error">Market data not loaded.</div>';
      return;
    }

    // ── 1. KPI CARDS ROW ───────────────────────────────────────
    const kpiRow = document.createElement('div');
    kpiRow.className = 'metrics-grid';
    kpiRow.innerHTML = `
      <div class="card card-metric">
        <div class="metric-label">Total Market Size (2025)</div>
        <div class="metric-value">$${data.overview.totalMarketSize2025}B</div>
        <div class="metric-change positive">
          <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14" style="display:inline;vertical-align:middle;margin-right:2px;"><path fill-rule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-8.293 8.293a1 1 0 01-1.414 0L3 13.414l-1.293 1.293a1 1 0 11-1.414-1.414l3-3a1 1 0 011.414 0L8 13.586 15.586 6H12z" clip-rule="evenodd"/></svg>
          15-17% CAGR
        </div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Projected Market (2030)</div>
        <div class="metric-value">$${data.overview.projectedSize2030}B</div>
        <div class="metric-change positive">~3x Expansion</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Import Dependency</div>
        <div class="metric-value">${data.overview.importDependency}%</div>
        <div class="metric-change negative">High Risk</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Domestic Manufacturers</div>
        <div class="metric-value">${data.overview.numberOfManufacturers}+</div>
        <div class="metric-change positive">PLI-Driven Growth</div>
      </div>
    `;
    container.appendChild(kpiRow);

    // ── 2. CHARTS SECTION ─────────────────────────────────────
    const chartGrid = document.createElement('div');
    chartGrid.className = 'chart-grid mt-6';
    chartGrid.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="chart-title">Market Growth Trend ($ Billion)</h3>
        </div>
        <div class="card-body">
          <div class="chart-container" style="height: 300px; position: relative;">
            <canvas id="market-trend-canvas"></canvas>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <h3 class="chart-title">Segment Breakdown (2025)</h3>
        </div>
        <div class="card-body">
          <div class="chart-container" style="height: 300px; position: relative;">
            <canvas id="market-segment-canvas"></canvas>
          </div>
        </div>
      </div>
    `;
    container.appendChild(chartGrid);

    // Initialize the charts
    this.renderCharts(data);

    // ── 3. DETAILED SEGMENTS TABLE ─────────────────────────────
    const segmentsCard = document.createElement('div');
    segmentsCard.className = 'card mt-6';
    segmentsCard.innerHTML = `
      <div class="card-header">
        <h3>Segment Analysis</h3>
      </div>
      <div class="card-body">
        <table class="data-table">
          <thead>
            <tr>
              <th>Segment</th>
              <th>2025 Size ($B)</th>
              <th>2026 Size ($B)</th>
              <th>2030 Size ($B)</th>
              <th>CAGR (%)</th>
              <th>Import Share (%)</th>
              <th>Key Players</th>
            </tr>
          </thead>
          <tbody>
            ${data.segments.map(seg => `
              <tr>
                <td style="font-weight: 600;">${seg.name}</td>
                <td>$${seg.marketSize2025}B</td>
                <td>$${seg.marketSize2026}B</td>
                <td>$${seg.projected2030}B</td>
                <td>${seg.cagr}%</td>
                <td>
                  <span class="badge ${seg.importShare > 80 ? 'badge-red' : seg.importShare > 60 ? 'badge-gold' : 'badge-green'}">
                    ${seg.importShare}%
                  </span>
                </td>
                <td style="font-size: 0.85rem; color: #94a3b8;">${seg.keyPlayers.slice(0, 2).join(', ')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    container.appendChild(segmentsCard);

    // ── 4. CALCULATORS SECTION (Bottom-up vs Top-down) ──────────
    const calculatorsGrid = document.createElement('div');
    calculatorsGrid.className = 'chart-grid mt-6';
    calculatorsGrid.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Bottom-Up Market Sizing Model</h3>
          <p class="text-muted">Hospital-based device deployment estimate</p>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label class="flex justify-between">
              <span>Hospitals in India</span>
              <span id="val-bu-hospitals" class="accent">70,000</span>
            </label>
            <input type="range" id="slider-bu-hospitals" class="range-slider" min="40000" max="100000" step="5000" value="70000">
          </div>
          <div class="form-group mt-4">
            <label class="flex justify-between">
              <span>Average Beds per Hospital</span>
              <span id="val-bu-beds" class="accent">50</span>
            </label>
            <input type="range" id="slider-bu-beds" class="range-slider" min="10" max="200" step="5" value="50">
          </div>
          <div class="form-group mt-4">
            <label class="flex justify-between">
              <span>Avg Device Capital Spend per Bed (USD)</span>
              <span id="val-bu-spend" class="accent">$4,800</span>
            </label>
            <input type="range" id="slider-bu-spend" class="range-slider" min="1000" max="10000" step="200" value="4800">
          </div>
          <div class="form-group mt-4">
            <label class="flex justify-between">
              <span>Average Bed Occupancy Rate</span>
              <span id="val-bu-occupancy" class="accent">65%</span>
            </label>
            <input type="range" id="slider-bu-occupancy" class="range-slider" min="30" max="95" step="5" value="65">
          </div>
          <div class="form-group mt-4">
            <label class="flex justify-between">
              <span>Equipment Replacement Cycle (Years)</span>
              <span id="val-bu-cycle" class="accent">7 years</span>
            </label>
            <input type="range" id="slider-bu-cycle" class="range-slider" min="3" max="12" step="1" value="7">
          </div>
          <div class="sidebar-divider my-4"></div>
          <div class="flex justify-between items-center">
            <div>
              <div class="text-muted" style="font-size:0.85rem;">Estimated Bottom-Up Market</div>
              <div id="bu-estimate" style="font-size:1.75rem; font-weight:700; color:#3b82f6;">$0.00B</div>
            </div>
            <div style="text-align:right;">
              <div class="text-muted" style="font-size:0.85rem;">Actual (2025 Reference)</div>
              <div style="font-size:1.25rem; font-weight:600; color:#94a3b8;">$16.80B</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Top-Down Market Sizing Model</h3>
          <p class="text-muted">Macroeconomic & Healthcare spend allocation</p>
        </div>
        <div class="card-body">
          <div class="form-group">
            <label>India GDP (USD Billion)</label>
            <input type="number" id="input-td-gdp" class="form-input" value="3940" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); width:100%; box-sizing:border-box; color: #f1f5f9; padding: 8px; border-radius: 6px;">
          </div>
          <div class="form-group mt-4">
            <label class="flex justify-between">
              <span>Healthcare Spend as % of GDP</span>
              <span id="val-td-healthcare" class="accent">3.3%</span>
            </label>
            <input type="range" id="slider-td-healthcare" class="range-slider" min="1.5" max="7.0" step="0.1" value="3.3">
          </div>
          <div class="form-group mt-4">
            <label class="flex justify-between">
              <span>MedTech Share of Healthcare Spend</span>
              <span id="val-td-medtech" class="accent">6.5%</span>
            </label>
            <input type="range" id="slider-td-medtech" class="range-slider" min="2.0" max="15.0" step="0.5" value="6.5">
          </div>
          <div style="height:86px;"></div> <!-- Spacer to match heights -->
          <div class="sidebar-divider my-4"></div>
          <div class="flex justify-between items-center">
            <div>
              <div class="text-muted" style="font-size:0.85rem;">Estimated Top-Down Market</div>
              <div id="td-estimate" style="font-size:1.75rem; font-weight:700; color:#f59e0b;">$0.00B</div>
            </div>
            <div style="text-align:right;">
              <div class="text-muted" style="font-size:0.85rem;">Actual (2025 Reference)</div>
              <div style="font-size:1.25rem; font-weight:600; color:#94a3b8;">$16.80B</div>
            </div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(calculatorsGrid);

    // Setup interactive calculator events
    this.setupCalculatorListeners(data);
    this.calculateModels(data);

    // ── 5. SENSITIVITY ANALYSIS ───────────────────────────────
    const sensitivityCard = document.createElement('div');
    sensitivityCard.className = 'card mt-6';
    sensitivityCard.innerHTML = `
      <div class="card-header">
        <h3>Sensitivity Analysis: Market Size ($B) vs. Healthcare Spend & MedTech Share</h3>
        <p class="text-muted">Top-down model sensitivity under varying macroeconomic scenarios (GDP fixed at $3.94T)</p>
      </div>
      <div class="card-body">
        <table class="data-table" style="text-align: center;">
          <thead>
            <tr>
              <th rowspan="2" style="text-align: left; vertical-align: middle;">MedTech Share \\ GDP Health %</th>
              <th>2.0%</th>
              <th>2.5%</th>
              <th>3.0%</th>
              <th>3.3% (Base)</th>
              <th>4.0%</th>
              <th>5.0%</th>
            </tr>
          </thead>
          <tbody id="sensitivity-tbody">
            <!-- Populated dynamically -->
          </tbody>
        </table>
      </div>
    `;
    container.appendChild(sensitivityCard);
    this.renderSensitivityTable();

    // ── 6. POLICY IMPACT ──────────────────────────────────────
    const policyCard = document.createElement('div');
    policyCard.className = 'card mt-6';
    policyCard.innerHTML = `
      <div class="card-header">
        <h3>Regulatory & Policy Landscape</h3>
        <p class="text-muted">Key Indian government initiatives influencing market size and growth dynamics</p>
      </div>
      <div class="card-body">
        <div class="three-col-grid">
          ${data.policyDrivers.map(policy => `
            <div class="card" style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05); padding: 16px;">
              <div class="flex justify-between items-center mb-2">
                <h4 style="margin: 0; font-size: 1rem; font-weight: 600; color: #f1f5f9;">${policy.name}</h4>
                <span class="badge ${policy.impact === 'High' ? 'badge-blue' : 'badge-gold'}">${policy.impact} Impact</span>
              </div>
              <p class="text-muted" style="font-size: 0.85rem; line-height: 1.4; margin-bottom: 8px;">${policy.description}</p>
              <div class="flex justify-between" style="font-size: 0.8rem;">
                <span style="color: #64748b;">Year: <strong>${policy.year}</strong></span>
                <span style="color: #f59e0b;">Alloc: <strong>${policy.budgetAllocation}</strong></span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    container.appendChild(policyCard);
  },

  renderCharts(data) {
    // 1. Line Chart: Market Growth Trend
    const years = data.yearlyTrend.map(t => t.year);
    const sizes = data.yearlyTrend.map(t => t.marketSize);
    
    // Split into historical (up to 2025) and projected
    const historicalSizes = data.yearlyTrend.map(t => t.projected ? null : t.marketSize);
    const projectedSizes = data.yearlyTrend.map(t => t.projected || t.year === 2025 ? t.marketSize : null);

    window.ChartFactory.createLineChart('market-trend-canvas', years, [
      {
        label: 'Historical Size ($B)',
        data: historicalSizes,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
      },
      {
        label: 'Projected Size ($B)',
        data: projectedSizes,
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.05)',
        fill: true,
        borderDash: [5, 5],
      }
    ], {
      plugins: {
        legend: { display: true }
      }
    });

    // 2. Doughnut Chart: Segment Breakdown
    const segNames = data.segments.map(s => s.name);
    const segSizes = data.segments.map(s => s.marketSize2025);
    window.ChartFactory.createDoughnutChart('market-segment-canvas', segNames, segSizes);
  },

  setupCalculatorListeners(data) {
    // Bottom-Up Sliders
    const buHospitals = document.getElementById('slider-bu-hospitals');
    const buBeds = document.getElementById('slider-bu-beds');
    const buSpend = document.getElementById('slider-bu-spend');
    const buOccupancy = document.getElementById('slider-bu-occupancy');
    const buCycle = document.getElementById('slider-bu-cycle');

    const updateBottomUp = () => {
      document.getElementById('val-bu-hospitals').textContent = Number(buHospitals.value).toLocaleString();
      document.getElementById('val-bu-beds').textContent = buBeds.value;
      document.getElementById('val-bu-spend').textContent = '$' + Number(buSpend.value).toLocaleString();
      document.getElementById('val-bu-occupancy').textContent = buOccupancy.value + '%';
      document.getElementById('val-bu-cycle').textContent = buCycle.value + ' years';
      this.calculateModels(data);
    };

    [buHospitals, buBeds, buSpend, buOccupancy, buCycle].forEach(slider => {
      slider.addEventListener('input', updateBottomUp);
    });

    // Top-Down Inputs
    const tdGdp = document.getElementById('input-td-gdp');
    const tdHealthcare = document.getElementById('slider-td-healthcare');
    const tdMedtech = document.getElementById('slider-td-medtech');

    const updateTopDown = () => {
      document.getElementById('val-td-healthcare').textContent = tdHealthcare.value + '%';
      document.getElementById('val-td-medtech').textContent = tdMedtech.value + '%';
      this.calculateModels(data);
    };

    tdGdp.addEventListener('input', updateTopDown);
    [tdHealthcare, tdMedtech].forEach(slider => {
      slider.addEventListener('input', updateTopDown);
    });
  },

  calculateModels(data) {
    // Calculate Bottom-Up
    const hospitals = parseFloat(document.getElementById('slider-bu-hospitals').value);
    const beds = parseFloat(document.getElementById('slider-bu-beds').value);
    const spend = parseFloat(document.getElementById('slider-bu-spend').value);
    const occupancy = parseFloat(document.getElementById('slider-bu-occupancy').value) / 100;
    const cycle = parseFloat(document.getElementById('slider-bu-cycle').value);

    // Bottom Up Sizing Formula: Total Beds * Spend Per Bed * Occupancy / Replacement Cycle
    const totalBeds = hospitals * beds;
    const annualSpend = (totalBeds * spend * occupancy) / cycle;
    const buBillion = annualSpend / 1000000000;

    document.getElementById('bu-estimate').textContent = '$' + buBillion.toFixed(2) + 'B';

    // Calculate Top-Down
    const gdp = parseFloat(document.getElementById('input-td-gdp').value) || 0;
    const healthcarePct = parseFloat(document.getElementById('slider-td-healthcare').value) / 100;
    const medtechPct = parseFloat(document.getElementById('slider-td-medtech').value) / 100;

    // Top-down formula: GDP * Healthcare % * MedTech Share
    const tdBillion = gdp * healthcarePct * medtechPct;
    document.getElementById('td-estimate').textContent = '$' + tdBillion.toFixed(2) + 'B';
  },

  renderSensitivityTable() {
    const tbody = document.getElementById('sensitivity-tbody');
    if (!tbody) return;

    const gdp = 3940; // Fixed GDP $3.94T
    const healthSpends = [2.0, 2.5, 3.0, 3.3, 4.0, 5.0];
    const medtechShares = [4.0, 5.0, 6.0, 6.5, 8.0, 10.0, 12.0];

    tbody.innerHTML = '';
    
    medtechShares.forEach(share => {
      const tr = document.createElement('tr');
      
      // First cell: share label
      const labelTd = document.createElement('td');
      labelTd.style.textAlign = 'left';
      labelTd.style.fontWeight = '600';
      labelTd.innerHTML = `${share.toFixed(1)}% ${share === 6.5 ? '<span class="badge badge-blue">Base</span>' : ''}`;
      tr.appendChild(labelTd);

      // Remaining cells: calculation results
      healthSpends.forEach(health => {
        const val = gdp * (health / 100) * (share / 100);
        const td = document.createElement('td');
        td.textContent = `$${val.toFixed(2)}B`;
        
        // Highlight base case closely
        if (health === 3.3 && share === 6.5) {
          td.style.background = 'rgba(59, 130, 246, 0.15)';
          td.style.fontWeight = '700';
          td.style.color = '#3b82f6';
          td.innerHTML += ' <span style="font-size:0.7rem; display:block; color:#f59e0b;">(Base)</span>';
        }
        tr.appendChild(td);
      });

      tbody.appendChild(tr);
    });
  },

  getExportData() {
    const data = window.AppData.marketData;
    return {
      title: 'Market Sizing Model',
      sheets: {
        'Summary': [
          { 'Metric': 'Total Market Size 2025', 'Value': `$${data.overview.totalMarketSize2025}B` },
          { 'Metric': 'Total Market Size 2026', 'Value': `$${data.overview.totalMarketSize2026}B` },
          { 'Metric': 'Projected Size 2030', 'Value': `$${data.overview.projectedSize2030}B` },
          { 'Metric': 'Market CAGR', 'Value': data.overview.cagr },
          { 'Metric': 'Import Dependency', 'Value': `${data.overview.importDependency}%` },
          { 'Metric': 'Domestic Manufacturing Share', 'Value': `${data.overview.domesticManufacturingShare}%` },
          { 'Metric': 'Hospitals Count', 'Value': data.overview.numberOfHospitals }
        ],
        'Segments': data.segments.map(s => ({
          'Segment Name': s.name,
          '2025 Size ($B)': s.marketSize2025,
          '2026 Size ($B)': s.marketSize2026,
          '2030 Projected ($B)': s.projected2030,
          'CAGR (%)': s.cagr,
          'Import Share (%)': s.importShare,
          'Key Players': s.keyPlayers.join(', ')
        })),
        'Growth Trend': data.yearlyTrend.map(t => ({
          'Year': t.year,
          'Market Size ($B)': t.marketSize,
          'Domestic Share (%)': t.domesticShare,
          'Type': t.projected ? 'Projected' : 'Historical'
        }))
      }
    };
  }
};
