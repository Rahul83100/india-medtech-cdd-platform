/**
 * Fact Base Module — India MedTech CDD Platform
 * Handles organizing, filtering, adding and linking research facts to case files
 */

window.Modules = window.Modules || {};

window.Modules.FactBase = {
  initialized: false,
  containerId: null,
  facts: [],

  init(containerId) {
    this.containerId = containerId;
    this.initialized = true;

    if (this.facts.length === 0) {
      this.loadInitialFacts();
    }
  },

  loadInitialFacts() {
    this.facts = [
      { id: 1, statement: 'India MedTech market valued at $16.8B in 2025; projected to hit $50.0B by 2030 (15-17% CAGR).', source: 'IBEF Medical Devices Report 2025', sourceType: 'Industry Report', theme: 'Market Size', strength: 'Strong' },
      { id: 2, statement: 'India import dependency stands at 75-80% overall, peaking at 85%+ for active implants and high-end imaging.', source: 'NITI Aayog Policy Papers', sourceType: 'Government', theme: 'Growth', strength: 'Strong' },
      { id: 3, statement: 'PLI Phase-I allocated INR 3,420 Cr to establish medical device parks and fund local production lines.', source: 'MoHFW Notifications', sourceType: 'Government', theme: 'Policy', strength: 'Strong' },
      { id: 4, statement: 'Private corporate hospitals represent 71% of surveyed sample, showing higher willingness to adopt high-tech diagnostic platforms.', source: 'CDD Survey Data Q1', sourceType: 'Survey', theme: 'Procurement', strength: 'Strong' },
      { id: 5, statement: 'Diagnostics and Imaging is the largest segment in India valued at $5.2B in 2025.', source: 'Invest India Datasets', sourceType: 'Industry Report', theme: 'Market Size', strength: 'Strong' },
      { id: 6, statement: 'Lack of Clinical Evidence is the #1 barrier to local adoption for 42% of Tier-1 hospital chains.', source: 'CDD Survey Data Q6', sourceType: 'Survey', theme: 'Procurement', strength: 'Strong' },
      { id: 7, statement: 'Poly Medicure holds leading local market share in IV cannulae and export focus (55% export revenue).', source: 'Poly Medicure Q3 FY25 Filings', sourceType: 'Company Filing', theme: 'Competition', strength: 'Strong' },
      { id: 8, statement: 'Meril Life Sciences is expanding aggressively in cardiovascular stents and orthopedic implants segments.', source: 'Corporate Directory Profiles', sourceType: 'Company Filing', theme: 'Competition', strength: 'Moderate' },
      { id: 9, statement: 'Average equipment replacement cycle for Tier-1 private hospitals is 5-7 years, vs 10+ years in rural public health clinics.', source: 'CDD Survey Data Q11', sourceType: 'Survey', theme: 'Procurement', strength: 'Strong' },
      { id: 10, statement: 'Trivitron Healthcare expanded manufacturing capacity in Sri City to double local assembly lines.', source: 'Press Releases (March 2025)', sourceType: 'Academic', theme: 'Competition', strength: 'Moderate' },
      { id: 11, statement: 'AI diagnostics integration is highlighted by KOLs as the fastest growing subsegment (+22.3% CAGR).', source: 'KOL Dr. R. Sharma Interview', sourceType: 'Expert Interview', theme: 'Technology', strength: 'Strong' },
      { id: 12, statement: 'Public procurement (GeM portal) is strictly bound to L1 (lowest pricing) rules on generic consumables.', source: 'GeM Purchase Guidelines', sourceType: 'Government', theme: 'Policy', strength: 'Strong' },
      { id: 13, statement: 'Customs duty concessions on medical device components were reduced to encourage local parts assembly.', source: 'Budget 2024-25 Announcements', sourceType: 'Government', theme: 'Policy', strength: 'Strong' },
      { id: 14, statement: 'Skanray Technologies operates a strong engineering base for local ICU ventilators and anesthesia machines.', source: 'Competitor Database', sourceType: 'Company Filing', theme: 'Competition', strength: 'Moderate' },
      { id: 15, statement: 'Medical tourism (joint replacement and cardiac care) drives a 16.5% CAGR in high-value implant consumption.', source: 'Tourism Ministry Data', sourceType: 'Government', theme: 'Growth', strength: 'Moderate' },
      { id: 16, statement: 'Over 88% of surveyed procurement officers are aware of the government PLI incentives.', source: 'CDD Survey Data Q7', sourceType: 'Survey', theme: 'Policy', strength: 'Strong' },
      { id: 17, statement: 'Indian manufacturers are obtaining CE mark and FDA clearances to double export volumes to emerging markets.', source: 'Pharmabiz Industry Panels', sourceType: 'Industry Report', theme: 'Growth', strength: 'Moderate' },
      { id: 18, statement: 'Poor after-sales support remains a critical blocker for 28% of Tier-2 hospital managers considering local brands.', source: 'CDD Survey Data Q6', sourceType: 'Survey', theme: 'Procurement', strength: 'Strong' },
      { id: 19, statement: 'Government health spend as % of GDP remains low at 2.1% but is targeted to rise to 2.5% by 2027.', source: 'National Health Policy', sourceType: 'Government', theme: 'Policy', strength: 'Strong' },
      { id: 20, statement: 'In-Vitro Diagnostics (IVD) reagents local compounding represents a $2.1B market size.', source: 'AMTZ Compounding Studies', sourceType: 'Academic', theme: 'Market Size', strength: 'Moderate' }
    ];
  },

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    container.innerHTML = '';
    container.className = 'module-container animate-in';

    // ── 1. AGGREGATE STATS ROW ───────────────────────────────
    const totalCount = this.facts.length;
    const strongCount = this.facts.filter(f => f.strength === 'Strong').length;
    const govtCount = this.facts.filter(f => f.sourceType === 'Government').length;
    const compCount = this.facts.filter(f => f.theme === 'Competition').length;

    const kpiRow = document.createElement('div');
    kpiRow.className = 'metrics-grid';
    kpiRow.innerHTML = `
      <div class="card card-metric">
        <div class="metric-label">Fact Base Size</div>
        <div class="metric-value">${totalCount} Facts</div>
        <div class="metric-change positive">Verified Evidence</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Strong Evidence %</div>
        <div class="metric-value">${((strongCount / totalCount) * 100).toFixed(0)}%</div>
        <div class="metric-change positive">High Quality</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Govt/Official Sources</div>
        <div class="metric-value">${govtCount} Sources</div>
        <div class="metric-change positive">High Credibility</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Competitor Data Points</div>
        <div class="metric-value">${compCount} Facts</div>
        <div class="metric-change positive">Market Intel</div>
      </div>
    `;
    container.appendChild(kpiRow);

    // ── 2. FILTER & HEADER SECTION ────────────────────────────
    const actionRow = document.createElement('div');
    actionRow.className = 'flex justify-between items-center mt-6 mb-4';
    actionRow.innerHTML = `
      <h3 style="margin:0;">Evidence Fact Cards</h3>
      <button class="btn btn-primary" onclick="window.Modules.FactBase.showAddFactModal()">+ Add New Fact</button>
    `;
    container.appendChild(actionRow);

    // Filter toolbar
    const toolbar = document.createElement('div');
    toolbar.className = 'card mb-4';
    
    const sourceTypes = ['all', 'Government', 'Industry Report', 'Company Filing', 'Survey', 'Expert Interview', 'Academic'];
    const themes = ['all', 'Market Size', 'Growth', 'Competition', 'Policy', 'Technology', 'Procurement'];

    toolbar.innerHTML = `
      <div class="card-body flex flex-wrap gap-4 items-center" style="justify-content: flex-start;">
        <div class="form-group" style="min-width: 150px;">
          <label>Filter by Theme</label>
          <select id="fact-theme-sel" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
            ${themes.map(t => `<option value="${t}">${t === 'all' ? 'All Themes' : t}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="min-width: 150px;">
          <label>Filter by Source Type</label>
          <select id="fact-sourcetype-sel" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
            ${sourceTypes.map(s => `<option value="${s}">${s === 'all' ? 'All Sources' : s}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="min-width: 100px;">
          <label>Strength</label>
          <select id="fact-strength-sel" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
            <option value="all">All</option>
            <option value="Strong">Strong</option>
            <option value="Moderate">Moderate</option>
            <option value="Weak">Weak</option>
          </select>
        </div>
      </div>
    `;
    container.appendChild(toolbar);

    // Grid of cards
    const grid = document.createElement('div');
    grid.className = 'chart-grid';
    grid.id = 'facts-grid-container';
    container.appendChild(grid);

    // Listeners
    this.setupListeners();
    this.renderFactsList();
  },

  setupListeners() {
    const theme = document.getElementById('fact-theme-sel');
    const source = document.getElementById('fact-sourcetype-sel');
    const strength = document.getElementById('fact-strength-sel');

    if (!theme) return;

    const onFilter = () => {
      this.renderFactsList();
    };

    theme.addEventListener('change', onFilter);
    source.addEventListener('change', onFilter);
    strength.addEventListener('change', onFilter);
  },

  renderFactsList() {
    const grid = document.getElementById('facts-grid-container');
    if (!grid) return;

    const themeVal = document.getElementById('fact-theme-sel').value;
    const sourceVal = document.getElementById('fact-sourcetype-sel').value;
    const strengthVal = document.getElementById('fact-strength-sel').value;

    const filtered = this.facts.filter(f => {
      const matchTheme = themeVal === 'all' || f.theme === themeVal;
      const matchSource = sourceVal === 'all' || f.sourceType === sourceVal;
      const matchStrength = strengthVal === 'all' || f.strength === strengthVal;
      return matchTheme && matchSource && matchStrength;
    });

    grid.innerHTML = '';

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: span 2; padding:40px 0;">
          <h3>No Facts Match Filters</h3>
          <p class="text-muted mt-2">Adjust options to see relevant evidence cards.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(f => {
      const card = document.createElement('div');
      card.className = 'card fact-card';
      card.style.position = 'relative';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.justifyContent = 'space-between';

      const strengthClass = f.strength === 'Strong' ? 'badge-green' : f.strength === 'Moderate' ? 'badge-gold' : 'badge-red';
      const sourceClass = f.sourceType === 'Government' ? 'badge-blue' : 'badge-gold';

      card.innerHTML = `
        <div>
          <div class="flex justify-between items-start mb-2">
            <span class="badge ${sourceClass}" style="font-size:0.7rem;">${f.sourceType}</span>
            <span class="badge ${strengthClass}" style="font-size:0.7rem;">${f.strength} Evidence</span>
          </div>
          <p style="font-size:0.9rem; font-weight:500; color:#f1f5f9; line-height:1.5; margin:10px 0;">${f.statement}</p>
        </div>
        <div>
          <div class="sidebar-divider my-2"></div>
          <div class="flex justify-between items-center" style="font-size:0.75rem;">
            <span style="color:#64748b; font-style:italic; max-width:65%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
              Source: ${f.source}
            </span>
            <span class="tag" style="background:rgba(59,130,246,0.1); color:#3b82f6; border-radius:4px; padding: 2px 6px;">
              ${f.theme}
            </span>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  },

  showAddFactModal() {
    const contentHTML = `
      <div class="form-group">
        <label>Fact / Observation Statement</label>
        <textarea id="add-fact-statement" class="form-input" style="width:100%; height:80px; box-sizing:border-box; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;" placeholder="e.g. Poly Medicure has expanded surgical glove production facility in Rajasthan..."></textarea>
      </div>
      <div class="form-group mt-3">
        <label>Source Document / Reference</label>
        <input type="text" id="add-fact-source" class="form-input" style="width:100%; box-sizing:border-box; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;" placeholder="e.g. Ministry notification, Company press release">
      </div>
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px; class='mt-3'">
        <div class="form-group mt-3">
          <label>Source Type</label>
          <select id="add-fact-sourcetype" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
            <option value="Government">Government</option>
            <option value="Industry Report">Industry Report</option>
            <option value="Company Filing">Company Filing</option>
            <option value="Survey">Survey</option>
            <option value="Expert Interview">Expert Interview</option>
            <option value="Academic">Academic</option>
          </select>
        </div>
        <div class="form-group mt-3">
          <label>Evidence Theme</label>
          <select id="add-fact-theme" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
            <option value="Market Size">Market Size</option>
            <option value="Growth">Growth</option>
            <option value="Competition">Competition</option>
            <option value="Policy">Policy</option>
            <option value="Technology">Technology</option>
            <option value="Procurement">Procurement</option>
          </select>
        </div>
      </div>
      <div class="form-group mt-3">
        <label>Evidence Strength</label>
        <select id="add-fact-strength" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
          <option value="Strong">Strong (Direct Official Citations)</option>
          <option value="Moderate">Moderate (Press / Third-Party Estimates)</option>
          <option value="Weak">Weak (Anecdotal observations)</option>
        </select>
      </div>
    `;

    const footerHTML = `
      <button class="btn btn-secondary" onclick="window.App.hideModal()">Cancel</button>
      <button class="btn btn-primary" onclick="window.Modules.FactBase.saveNewFact()">Add Fact</button>
    `;

    window.App.showModal('Add Fact Base Entry', contentHTML, footerHTML);
  },

  saveNewFact() {
    const stmt = document.getElementById('add-fact-statement').value;
    const src = document.getElementById('add-fact-source').value;
    const srcType = document.getElementById('add-fact-sourcetype').value;
    const theme = document.getElementById('add-fact-theme').value;
    const strength = document.getElementById('add-fact-strength').value;

    if (!stmt || !src) {
      window.App.notify('Statement and Source citation are required.', 'error');
      return;
    }

    const newFact = {
      id: this.facts.length + 1,
      statement: stmt,
      source: src,
      sourceType: srcType,
      theme: theme,
      strength: strength
    };

    this.facts.unshift(newFact);
    window.App.hideModal();
    window.App.notify('Fact added to Central Fact Base.', 'success');
    this.render();
  },

  getExportData() {
    return {
      title: 'Fact Base',
      sheets: {
        'Research Facts': this.facts.map(f => ({
          'ID': f.id,
          'Observation/Fact': f.statement,
          'Source Citation': f.source,
          'Source Category': f.sourceType,
          'Theme Category': f.theme,
          'Evidence Level': f.strength
        }))
      }
    };
  }
};
