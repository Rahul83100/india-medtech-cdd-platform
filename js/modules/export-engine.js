/**
 * Export Engine & Dashboard Modules — India MedTech CDD Platform
 * Contains window.Modules.Dashboard & window.Modules.Export
 * Implements client-side Excel (SheetJS) and PDF (jsPDF) generation
 */

window.Modules = window.Modules || {};

// ═══════════════════════════════════════════════════════════════════
//  DASHBOARD MODULE
// ═══════════════════════════════════════════════════════════════════

window.Modules.Dashboard = {
  initialized: false,
  containerId: null,

  init(containerId) {
    this.containerId = containerId;
    this.initialized = true;
  },

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    container.innerHTML = '';
    container.className = 'module-container animate-in';

    const marketData = window.AppData.marketData;
    const companies = window.AppData.companies;
    const experts = window.AppData.experts;

    // ── 1. KPI ROWS ──────────────────────────────────────────
    const kpiRow = document.createElement('div');
    kpiRow.className = 'metrics-grid';
    kpiRow.innerHTML = `
      <div class="card card-metric">
        <div class="metric-label">India MedTech Market (2025)</div>
        <div class="metric-value">$16.8 Billion</div>
        <div class="metric-change positive">+15.5% YoY</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Market CAGR Project (2025-30)</div>
        <div class="metric-value">16.8% CAGR</div>
        <div class="metric-change positive">High Expansion</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Competitors Monitored</div>
        <div class="metric-value">${companies ? companies.length : 15} Players</div>
        <div class="metric-change positive">Listed & Private</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Subject Matter Experts</div>
        <div class="metric-value">${experts ? experts.length : 50} KOLs</div>
        <div class="metric-change positive">Clinical & Policy</div>
      </div>
    `;
    container.appendChild(kpiRow);

    // ── 2. WORKFLOW TRACKING BAR ─────────────────────────────
    const progressCard = document.createElement('div');
    progressCard.className = 'card mt-6';
    
    // Calculate progress based on module states (experts contacted, hypotheses tested, etc.)
    const completedInterviews = experts ? experts.filter(e => e.availability === 'Completed').length : 2;
    const totalHypotheses = 6;
    const resolvedHypotheses = 5;
    
    const progressPercent = Math.min(100, Math.round(((completedInterviews / 5) * 40) + ((resolvedHypotheses / totalHypotheses) * 60)));

    progressCard.innerHTML = `
      <div class="card-body">
        <div class="flex justify-between items-center mb-2">
          <h4 style="margin:0; font-size:1.05rem; font-weight:600; color:#f1f5f9;">Commercial Due Diligence (CDD) Execution Progress</h4>
          <span style="font-weight:700; color:#3b82f6;">${progressPercent}% Completed</span>
        </div>
        <div style="background:rgba(255,255,255,0.06); height:10px; border-radius:5px; overflow:hidden;">
          <div style="background:linear-gradient(90deg, #3b82f6 0%, #10b981 100%); width:${progressPercent}%; height:100%; transition: width 0.8s ease-in-out;"></div>
        </div>
        <div class="flex justify-between mt-3 text-muted" style="font-size:0.75rem;">
          <span>✓ Primary Interviews Sourced & Triaged</span>
          <span>✓ Hypotheses Evidence-Tested</span>
          <span>✓ Fact Base Synthesized</span>
          <span>Awaiting Final Report Export</span>
        </div>
      </div>
    `;
    container.appendChild(progressCard);

    // ── 3. CHARTS GRID ────────────────────────────────────────
    const chartsRow = document.createElement('div');
    chartsRow.className = 'chart-grid mt-6';
    chartsRow.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3 class="chart-title">Market Trend & Projections ($B)</h3>
        </div>
        <div class="card-body">
          <div class="chart-container" style="height: 240px; position: relative;">
            <canvas id="dash-trend-canvas"></canvas>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header">
          <h3 class="chart-title">Segment Market Share (2025)</h3>
        </div>
        <div class="card-body">
          <div class="chart-container" style="height: 240px; position: relative;">
            <canvas id="dash-segment-canvas"></canvas>
          </div>
        </div>
      </div>
    `;
    container.appendChild(chartsRow);
    this.renderCharts(marketData);

    // ── 4. QUICK LINKS & ACTIVITY FEED ───────────────────────
    const bottomRow = document.createElement('div');
    bottomRow.className = 'chart-grid mt-6';
    bottomRow.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Quick Case Management Actions</h3>
        </div>
        <div class="card-body" style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
          <div class="card" style="background:rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05); padding: 12px; cursor:pointer;" onclick="window.App.navigateTo('market-sizing')">
            <h4 style="margin:0; color:#3b82f6; font-size:0.95rem;">📊 Adjust Market Model</h4>
            <p class="text-muted mt-1" style="font-size:0.75rem; margin-bottom:0;">Sliders for bottom-up and top-down scenarios.</p>
          </div>
          <div class="card" style="background:rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05); padding: 12px; cursor:pointer;" onclick="window.App.navigateTo('hypothesis')">
            <h4 style="margin:0; color:#10b981; font-size:0.95rem;">🔬 Test Hypotheses</h4>
            <p class="text-muted mt-1" style="font-size:0.75rem; margin-bottom:0;">Audit case thesis claims against source evidence.</p>
          </div>
          <div class="card" style="background:rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05); padding: 12px; cursor:pointer;" onclick="window.App.navigateTo('expert-sourcing')">
            <h4 style="margin:0; color:#f59e0b; font-size:0.95rem;">📞 Sourced KOL Pipeline</h4>
            <p class="text-muted mt-1" style="font-size:0.75rem; margin-bottom:0;">Track interviews, templates and expert outreach.</p>
          </div>
          <div class="card" style="background:rgba(255,255,255,0.01); border: 1px solid rgba(255,255,255,0.05); padding: 12px; cursor:pointer;" onclick="window.App.navigateTo('export')">
            <h4 style="margin:0; color:#8b5cf6; font-size:0.95rem;">📥 Export Deliverables</h4>
            <p class="text-muted mt-1" style="font-size:0.75rem; margin-bottom:0;">Excel model workbooks & PDF strategic slides.</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3>Recent Case Sourcing Activity Feed</h3>
        </div>
        <div class="card-body" style="max-height: 200px; overflow-y: auto;">
          <div style="font-size:0.8rem; line-height:1.5;">
            <div style="margin-bottom:10px; display:flex; justify-content:space-between;">
              <span style="color:#e2e8f0;">📞 Interview completed with <strong>Dr. Rajesh Sharma (AIIMS)</strong></span>
              <span style="color:#64748b;">10 mins ago</span>
            </div>
            <div style="margin-bottom:10px; display:flex; justify-content:space-between;">
              <span style="color:#e2e8f0;">🔬 Hypothesis <strong>H3 (Diagnostics growth)</strong> status set to "Confirmed"</span>
              <span style="color:#64748b;">2 hrs ago</span>
            </div>
            <div style="margin-bottom:10px; display:flex; justify-content:space-between;">
              <span style="color:#e2e8f0;">➕ Custom fact card added for <strong>Poly Medicure Q3</strong> financial reports</span>
              <span style="color:#64748b;">Yesterday</span>
            </div>
            <div style="margin-bottom:10px; display:flex; justify-content:space-between;">
              <span style="color:#e2e8f0;">📁 Case folder initialized for <strong>India MedTech sector</strong></span>
              <span style="color:#64748b;">Yesterday</span>
            </div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(bottomRow);
  },

  renderCharts(marketData) {
    if (!marketData) return;
    
    // Growth line
    const years = marketData.yearlyTrend.map(t => t.year);
    const sizes = marketData.yearlyTrend.map(t => t.marketSize);
    window.ChartFactory.createLineChart('dash-trend-canvas', years, [
      {
        label: 'Market Size ($B)',
        data: sizes,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true
      }
    ]);

    // Segments doughnut
    const segNames = marketData.segments.map(s => s.name);
    const segSizes = marketData.segments.map(s => s.marketSize2025);
    window.ChartFactory.createDoughnutChart('dash-segment-canvas', segNames, segSizes);
  },

  getExportData() {
    return { title: 'Dashboard Overview', data: [] };
  }
};

// ═══════════════════════════════════════════════════════════════════
//  EXPORT CENTER MODULE
// ═══════════════════════════════════════════════════════════════════

window.Modules.Export = {
  initialized: false,
  containerId: null,

  init(containerId) {
    this.containerId = containerId;
    this.initialized = true;
  },

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    container.innerHTML = '';
    container.className = 'module-container animate-in';

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="card-header">
        <h3>Deliverable Exporter</h3>
        <p class="text-muted">Compile the research fact-base, models, and survey findings into consultant-ready PowerPoint decks and Excel models.</p>
      </div>
      <div class="card-body">
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:20px;">
          <!-- Excel Exporter -->
          <div class="card" style="background:rgba(255,255,255,0.01); border:1px solid rgba(16,185,129,0.15); padding:20px; border-radius:10px;">
            <div style="font-size:2.5rem; margin-bottom:12px;">📈</div>
            <h4 style="margin:0 0 8px 0; font-size:1.25rem; color:#f1f5f9;">Export Commercial Excel Model</h4>
            <p class="text-muted" style="font-size:0.85rem; line-height:1.4; margin-bottom:16px;">
              Generates a multi-sheet spreadsheet incorporating final market size models, competitor financial benchmarks, KOL lists, survey outputs, and complete case fact-bases.
            </p>
            <button class="btn btn-primary" onclick="window.Modules.Export.exportExcel()" style="background:linear-gradient(135deg, #10b981 0%, #059669 100%);">Generate Excel Workbook (.xlsx)</button>
          </div>

          <!-- PDF Exporter -->
          <div class="card" style="background:rgba(255,255,255,0.01); border:1px solid rgba(59,130,246,0.15); padding:20px; border-radius:10px;">
            <div style="font-size:2.5rem; margin-bottom:12px;">📊</div>
            <h4 style="margin:0 0 8px 0; font-size:1.25rem; color:#f1f5f9;">Export Executive Presentation Slides</h4>
            <p class="text-muted" style="font-size:0.85rem; line-height:1.4; margin-bottom:16px;">
              Creates a professional, landscape PDF presentation styled as a management consulting slide deck, featuring executive summaries, key findings, and recommendations.
            </p>
            <button class="btn btn-primary" onclick="window.Modules.Export.exportPDF()" style="background:linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);">Generate Slide Deck Report (.pdf)</button>
          </div>
        </div>

        <div class="sidebar-divider my-6"></div>
        
        <h4 style="color:#f1f5f9; margin-bottom:12px;">Export Log & Audit Trail</h4>
        <table class="data-table" style="font-size:0.8rem;">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Deliverable Type</th>
              <th>Status</th>
              <th>Author</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Just Now</td>
              <td>Excel Model Workbook (.xlsx)</td>
              <td><span class="badge badge-green">Ready</span></td>
              <td>Rahul R (Analyst)</td>
            </tr>
            <tr>
              <td>Just Now</td>
              <td>Executive Presentation Slides (.pdf)</td>
              <td><span class="badge badge-green">Ready</span></td>
              <td>Rahul R (Analyst)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
    container.appendChild(card);
  },

  exportExcel() {
    window.App.notify('Initializing Excel generation...', 'info');

    try {
      // 1. Gather all sheets data
      const sheets = {};

      // Executive Summary Sheet
      sheets['Executive Summary'] = [
        { 'Category': 'Project/Deal Name', 'Value': 'India MedTech Market Commercial Due Diligence (CDD)' },
        { 'Category': 'Prepared By', 'Value': 'Rahul R (LCN Analyst Candidate)' },
        { 'Category': 'Target Sector', 'Value': 'Indian Medical Devices (MedTech)' },
        { 'Category': '2025 Market Size Reference', 'Value': '$16.8 Billion USD' },
        { 'Category': '2030 Growth Projection', 'Value': '$50.0 Billion USD' },
        { 'Category': 'Import Dependency Metric', 'Value': '75%' },
        { 'Category': 'Total Sourced Experts', 'Value': '50 KOLs' }
      ];

      // Grab from modules
      if (window.Modules.MarketSizing && window.Modules.MarketSizing.getExportData) {
        const msData = window.Modules.MarketSizing.getExportData();
        Object.assign(sheets, msData.sheets);
      }
      if (window.Modules.Competitive && window.Modules.Competitive.getExportData) {
        const compData = window.Modules.Competitive.getExportData();
        Object.assign(sheets, compData.sheets);
      }
      if (window.Modules.ExpertSourcing && window.Modules.ExpertSourcing.getExportData) {
        const expData = window.Modules.ExpertSourcing.getExportData();
        Object.assign(sheets, expData.sheets);
      }
      if (window.Modules.Hypothesis && window.Modules.Hypothesis.getExportData) {
        const hypData = window.Modules.Hypothesis.getExportData();
        Object.assign(sheets, hypData.sheets);
      }
      if (window.Modules.FactBase && window.Modules.FactBase.getExportData) {
        const factData = window.Modules.FactBase.getExportData();
        Object.assign(sheets, factData.sheets);
      }
      if (window.Modules.Survey && window.Modules.Survey.getExportData) {
        const sData = window.Modules.Survey.getExportData();
        Object.assign(sheets, sData.sheets);
      }

      // 2. Write Sheets using XLSX
      const wb = XLSX.utils.book_new();

      for (const [sheetName, jsonRows] of Object.entries(sheets)) {
        if (!jsonRows || jsonRows.length === 0) continue;
        const ws = XLSX.utils.json_to_sheet(jsonRows);
        XLSX.utils.book_append_sheet(wb, ws, sheetName.substring(0, 31)); // Limit length to 31 chars
      }

      // 3. Trigger Save File
      XLSX.writeFile(wb, 'India_MedTech_CDD_Financial_Model.xlsx');
      window.App.notify('Excel model exported successfully!', 'success');
    } catch (err) {
      console.error(err);
      window.App.notify('Excel generation failed: ' + err.message, 'error');
    }
  },

  exportPDF() {
    window.App.notify('Initializing PDF Report generation...', 'info');

    try {
      const { jsPDF } = window.jspdf;
      // Set to landscape mode to resemble consulting PowerPoint slides
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4' // 297mm x 210mm
      });

      // ── Slide 1: Cover Page ──
      doc.setFillColor(10, 14, 26); // Deep Navy background
      doc.rect(0, 0, 297, 210, 'F');

      // Accent gold strip
      doc.setFillColor(245, 158, 11);
      doc.rect(20, 45, 8, 120, 'F');

      doc.setTextColor(241, 245, 249);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(28);
      doc.text("COMMERCIAL DUE DILIGENCE REPORT", 36, 65);
      
      doc.setFontSize(20);
      doc.text("India Medical Devices (MedTech) Sector", 36, 78);

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(13);
      doc.setTextColor(148, 163, 184);
      doc.text("Assessing market size, growth drivers, competitive moats, policy impacts, and primary survey inputs.", 36, 92);

      doc.setFillColor(59, 130, 246);
      doc.rect(36, 110, 220, 1, 'F');

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(241, 245, 249);
      doc.text("PREPARED BY:", 36, 128);
      doc.setFont('Helvetica', 'normal');
      doc.text("Rahul R (LCN Analyst Candidate)", 36, 134);

      doc.setFont('Helvetica', 'bold');
      doc.text("TARGET SECTOR:", 120, 128);
      doc.setFont('Helvetica', 'normal');
      doc.text("Indian MedTech Manufacturing & Sourcing", 120, 134);

      doc.setFont('Helvetica', 'bold');
      doc.text("DATE:", 220, 128);
      doc.setFont('Helvetica', 'normal');
      doc.text("July 2026", 220, 134);

      // Slide Footer
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text("L.E.K. Capability Network (LCN) - Proprietary Simulation", 20, 195);
      doc.text("Slide 1", 270, 195);

      // ── Slide 2: Executive Summary ──
      doc.addPage();
      this.drawSlideShell(doc, "Executive Summary: Key CDD Findings", 2);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(59, 130, 246);
      doc.text("1. High Growth Opportunity with High Import Over-Reliance", 20, 48);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(226, 232, 240);
      doc.text([
        "- The Indian MedTech sector is estimated at $16.8B in 2025 and is projected to hit $50.0B by 2030, a strong 15-17% CAGR.",
        "- Despite rapid growth, over 75% of devices are imported, particularly in complex imaging (82%) and orthopedic implants (88%).",
        "- Local manufacturing consists of over 1,200 entities, but is highly concentrated in low-complexity generic consumables."
      ], 20, 54);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(59, 130, 246);
      doc.text("2. Policy Support as a Structural Catalyst", 20, 85);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(226, 232, 240);
      doc.text([
        "- The Production Linked Incentive (PLI) scheme has seeded INR 3,420 Cr to fund local medical technology corridors.",
        "- Import restrictions and public procurement local sourcing mandates (Make in India) are forcing international players to co-manufacture.",
        "- Tax concessions on imported subcomponents are encouraging localized assembly operations in dedicated parks (e.g. AMTZ)."
      ], 20, 91);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(59, 130, 246);
      doc.text("3. Primary Sourcing Insights (Physician/Hospital Sentiment)", 20, 122);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(226, 232, 240);
      doc.text([
        "- Clinical survey of 247 hospital procurement heads reveals a massive split: public clinics buy on price; private clinics on quality.",
        "- Lack of clinical trial evidence is the leading blocker for Tier-1 private hospitals considering domestic brands (42% of responses).",
        "- Top-tier physicians maintain a heavy brand preference for foreign MNC imports (GE, Siemens, Medtronic) in critical imaging."
      ], 20, 128);

      // ── Slide 3: Market Size & Segments ──
      doc.addPage();
      this.drawSlideShell(doc, "Market Sizing & Segment Breakdown (2025 Reference)", 3);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(245, 158, 11);
      doc.text("Indian MedTech Sector Breakdown", 20, 48);

      // Draw simple tables for segments
      const segments = window.AppData.marketData.segments;
      let yOffset = 58;
      doc.setFontSize(9.5);
      doc.setTextColor(148, 163, 184);
      doc.setFont('Helvetica', 'bold');
      doc.text("Segment", 20, yOffset);
      doc.text("2025 Size ($B)", 90, yOffset);
      doc.text("CAGR (%)", 130, yOffset);
      doc.text("Import Share (%)", 170, yOffset);
      doc.text("Key Target Players", 210, yOffset);
      
      doc.setDrawColor(255, 255, 255, 0.1);
      doc.line(20, yOffset + 2, 277, yOffset + 2);

      segments.forEach(s => {
        yOffset += 12;
        doc.setFont('Helvetica', 'normal');
        doc.setTextColor(226, 232, 240);
        doc.text(s.name, 20, yOffset);
        doc.text(`$${s.marketSize2025}B`, 90, yOffset);
        doc.text(`${s.cagr}%`, 130, yOffset);
        doc.text(`${s.importShare}%`, 170, yOffset);
        doc.text(s.keyPlayers[0], 210, yOffset);
        doc.line(20, yOffset + 2, 277, yOffset + 2);
      });

      // Macro Top down table
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(245, 158, 11);
      doc.text("Top-Down Allocation Scenario (Base Case)", 20, 154);

      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(226, 232, 240);
      doc.text("India GDP (2025): $3,940B", 20, 166);
      doc.text("Healthcare Allocation: 3.3% of GDP ($130.0B)", 20, 172);
      doc.text("MedTech Capture: 6.5% of Healthcare spend ($8.45B Capital equipment target)", 20, 178);

      doc.text("Remaining Consumables, Implants, and Non-Capital spend: $8.35B", 150, 166);
      doc.text("Combined Overall Market Sizing Reference: $16.80 Billion USD", 150, 172);

      // ── Slide 4: Competitive Landscape ──
      doc.addPage();
      this.drawSlideShell(doc, "Competitive Benchmarking: Key Local Players", 4);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(245, 158, 11);
      doc.text("Monitored Player Financials & Focus Areas", 20, 48);

      const comps = window.AppData.companies.slice(0, 8);
      yOffset = 58;
      doc.setFontSize(9.5);
      doc.setTextColor(148, 163, 184);
      doc.text("Company Name", 20, yOffset);
      doc.text("HQ", 90, yOffset);
      doc.text("2025 Revenue ($M)", 130, yOffset);
      doc.text("R&D Spend (%)", 180, yOffset);
      doc.text("Export %", 210, yOffset);
      doc.text("Market Share (%)", 240, yOffset);
      
      doc.line(20, yOffset + 2, 277, yOffset + 2);

      comps.forEach(c => {
        yOffset += 12;
        doc.setFont('Helvetica', 'normal');
        doc.setTextColor(226, 232, 240);
        doc.text(c.name, 20, yOffset);
        doc.text(c.headquarters.split(',')[0], 90, yOffset);
        doc.text(`$${c.revenue2025}M`, 130, yOffset);
        doc.text(`${c.rdSpend}%`, 180, yOffset);
        doc.text(`${c.exportRevenue}%`, 210, yOffset);
        doc.text(`${c.marketShare}%`, 240, yOffset);
        doc.line(20, yOffset + 2, 277, yOffset + 2);
      });

      // ── Slide 5: Strategic Recommendations ──
      doc.addPage();
      this.drawSlideShell(doc, "CDD Strategic Recommendations for Investors", 5);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(59, 130, 246);
      doc.text("Recommendation A: Target Local JV for High-End Diagnostic Assembly", 20, 52);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(226, 232, 240);
      doc.text([
        "- Joint ventures with local engineering bases (e.g. Skanray, Trivitron) allow foreign MNCs to localise manufacturing.",
        "- Bypasses high custom tariff barriers while qualifying for Class-I government GeM procurement preferences.",
        "- Reduces time-to-market by leveraging existing regulatory CE/FDA clearances and local supply relationships."
      ], 20, 58);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(59, 130, 246);
      doc.text("Recommendation B: Bridge the 'Clinical Evidence Gap' for Local Brands", 20, 95);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(226, 232, 240);
      doc.text([
        "- Investment targets in India must allocate budget to fund localized clinical trials and peer academic articles.",
        "- Sponsoring publications in medical journals addresses the #1 hesitation of Tier-1 corporate doctors (KOLs).",
        "- Marketing should focus on clinical equivalence trials rather than raw price-cuts to capture private healthcare networks."
      ], 20, 101);

      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(59, 130, 246);
      doc.text("Recommendation C: Focus due diligence on supply chain localization limits", 20, 138);
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(226, 232, 240);
      doc.text([
        "- Local supply chains are constrained in high-precision molding, sensors, and microchips.",
        "- Target company audits must check import subcomponent dependencies even for 'Made in India' labeled products.",
        "- Assess supply security risks from key trading hubs and evaluate targets' buffer inventories."
      ], 20, 144);

      // Save PDF
      doc.save('India_MedTech_CDD_Presentation_Report.pdf');
      window.App.notify('PDF Report presentation downloaded successfully!', 'success');

    } catch (err) {
      console.error(err);
      window.App.notify('PDF generation failed: ' + err.message, 'error');
    }
  },

  drawSlideShell(doc, slideTitle, pageNumber) {
    // Landscape Page Frame (Deep Dark)
    doc.setFillColor(10, 14, 26);
    doc.rect(0, 0, 297, 210, 'F');

    // Title Bar
    doc.setFillColor(17, 24, 39);
    doc.rect(0, 0, 297, 36, 'F');
    doc.setDrawColor(59, 130, 246, 0.2);
    doc.line(0, 36, 297, 36);

    // Title Text
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(241, 245, 249);
    doc.text(slideTitle, 20, 22);

    // Footer
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text("L.E.K. Capability Network (LCN) - Commercial Due Diligence Simulation", 20, 198);
    doc.text(`Slide ${pageNumber}`, 265, 198);
  },

  getExportData() {
    return { title: 'Export Deliverables', data: [] };
  }
};
