/**
 * Hypothesis Testing Module — India MedTech CDD Platform
 * Handles testing hypotheses, evidence scoring, and fact linking
 */

window.Modules = window.Modules || {};

window.Modules.Hypothesis = {
  initialized: false,
  containerId: null,
  hypotheses: [],

  init(containerId) {
    this.containerId = containerId;
    this.initialized = true;

    // Load initial hypotheses if empty
    if (this.hypotheses.length === 0) {
      this.loadInitialHypotheses();
    }
  },

  loadInitialHypotheses() {
    this.hypotheses = [
      {
        id: 'H1',
        statement: "India's MedTech market will exceed $50B by 2030",
        verdict: 'Confirmed', // Confirmed, Partially Confirmed, Disproved, Under Review
        confidence: 88, // % supporting evidence strength
        notes: 'Supported by strong government PLI funding, rapid diagnostic scaling, and expanding hospital beds across Tier-2/3 cities.',
        evidence: [
          { source: 'IBEF MedTech Report 2025', strength: 'Strong', support: true, excerpt: 'Market projected to grow at 15-17% CAGR, hitting $50B by 2030.' },
          { source: 'NITI Aayog Health Report', strength: 'Strong', support: true, excerpt: 'Healthcare infrastructure expansion necessitates 3x growth in diagnostic systems.' },
          { source: 'Invest India Datasets', strength: 'Moderate', support: true, excerpt: 'FDI inflows in MedTech grew 22% YoY in 2024.' }
        ]
      },
      {
        id: 'H2',
        statement: 'The PLI scheme will reduce overall MedTech import dependency below 60% by 2028',
        verdict: 'Partially Confirmed',
        confidence: 65,
        notes: 'Domestic manufacturing is surging for consumables and diagnostics. However, high-end imaging (MRI/CT) and active implants remain heavily imported due to technology gaps.',
        evidence: [
          { source: 'AMTZ Manufacturing Report 2025', strength: 'Strong', support: true, excerpt: 'Consumables import share dropped from 65% to 55% post-PLI phase 1.' },
          { source: 'FICCI MedTech Panel', strength: 'Moderate', support: false, excerpt: 'Multinational imaging platforms represent 85%+ of capital shipments; domestic replacements require 5+ years of R&D.' },
          { source: 'KPMG Diagnostics Study', strength: 'Moderate', support: true, excerpt: 'Domestic IVD kits production capacity doubled in 2024.' }
        ]
      },
      {
        id: 'H3',
        statement: 'Diagnostics & Medical Imaging represents the fastest-growing MedTech segment in India',
        verdict: 'Confirmed',
        confidence: 94,
        notes: 'Highly supported by structural shift towards preventative healthcare and AI-driven radiology services in corporate hospital networks.',
        evidence: [
          { source: 'WHO India Health Profile 2025', strength: 'Strong', support: true, excerpt: 'In-vitro diagnostics (IVD) volume expanded by 19.5% annually in private diagnostic centers.' },
          { source: 'Trivitron Healthcare Filings', strength: 'Moderate', support: true, excerpt: 'Diagnostic division recorded a 21% YoY sales surge in FY25.' },
          { source: 'Hospital Procurement Survey', strength: 'Strong', support: true, excerpt: '72% of Tier-1 private hospitals list Diagnostic Imaging as their top capital expenditure priority for FY26.' }
        ]
      },
      {
        id: 'H4',
        statement: 'Domestic MedTech manufacturers will capture >40% market share by 2030',
        verdict: 'Under Review',
        confidence: 45,
        notes: 'Under review. Heavily contingent on local sourcing regulations and public procurement policies favoring domestic bidders (Make in India).',
        evidence: [
          { source: 'Ministry of Commerce Notice', strength: 'Strong', support: true, excerpt: 'Preference to Class-I local suppliers in public healthcare tenders.' },
          { source: 'PE Due Diligence Assessment', strength: 'Moderate', support: false, excerpt: 'Low brand reputation in complex surgical equipment limits private sector adoption of local brands.' }
        ]
      },
      {
        id: 'H5',
        statement: 'Digital Health & Wearables will be the most disruptive sector by 2027',
        verdict: 'Partially Confirmed',
        confidence: 70,
        notes: 'High consumer interest, but low physician integration and lack of reimbursement limits immediate therapeutic scaling.',
        evidence: [
          { source: 'Procurement Survey Q10', strength: 'Moderate', support: true, excerpt: '88% of doctors recommend remote monitors, but only 12% hospital billing integration.' },
          { source: 'IRDAI Policy Guidelines', strength: 'Strong', support: false, excerpt: 'Standard insurance packages exclude home wearable remote monitoring cover.' }
        ]
      },
      {
        id: 'H6',
        statement: 'Price/Cost remains the #1 procurement decision factor for Government Hospitals',
        verdict: 'Confirmed',
        confidence: 98,
        notes: 'Highly confirmed. Government procurement is bound by L1 (lowest bidder) rules, whereas private hospital chains focus on quality and physician preference.',
        evidence: [
          { source: 'Hospital Survey (Govt Segment)', strength: 'Strong', support: true, excerpt: '91% of government hospital respondents ranked price as the primary purchase criteria.' },
          { source: 'Directorate General of Health Services (DGHS)', strength: 'Strong', support: true, excerpt: 'Public health purchase guidelines enforce L1 compliance on 95% of generic consumables.' }
        ]
      }
    ];
  },

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    container.innerHTML = '';
    container.className = 'module-container animate-in';

    // ── 1. AGGREGATE SUMMARY ROW ─────────────────────────────
    const confirmedCount = this.hypotheses.filter(h => h.verdict === 'Confirmed').length;
    const partialCount = this.hypotheses.filter(h => h.verdict === 'Partially Confirmed').length;
    const reviewCount = this.hypotheses.filter(h => h.verdict === 'Under Review').length;
    const disprovedCount = this.hypotheses.filter(h => h.verdict === 'Disproved').length;

    const summaryRow = document.createElement('div');
    summaryRow.className = 'metrics-grid';
    summaryRow.innerHTML = `
      <div class="card card-metric">
        <div class="metric-label">Confirmed Hypotheses</div>
        <div class="metric-value" style="color: #10b981;">${confirmedCount}</div>
        <div class="metric-label" style="font-size:0.75rem;">Strong Fact Alignment</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Partially Confirmed</div>
        <div class="metric-value" style="color: #f59e0b;">${partialCount}</div>
        <div class="metric-label" style="font-size:0.75rem;">Requires Market Monitoring</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Under Review</div>
        <div class="metric-value" style="color: #3b82f6;">${reviewCount}</div>
        <div class="metric-label" style="font-size:0.75rem;">Requires Primary Interviews</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Disproved Hypotheses</div>
        <div class="metric-value" style="color: #ef4444;">${disprovedCount}</div>
        <div class="metric-label" style="font-size:0.75rem;">Thesis Rejected</div>
      </div>
    `;
    container.appendChild(summaryRow);

    // ── 2. SECTION HEADER WITH ADD ACTION ─────────────────────
    const headerRow = document.createElement('div');
    headerRow.className = 'flex justify-between items-center mt-6 mb-4';
    headerRow.innerHTML = `
      <h3 style="margin:0;">L.E.K. Case Thesis Hypotheses</h3>
      <button class="btn btn-primary" onclick="window.Modules.Hypothesis.showAddHypothesisModal()">+ Add New Hypothesis</button>
    `;
    container.appendChild(headerRow);

    // ── 3. HYPOTHESES GRID ────────────────────────────────────
    const listGrid = document.createElement('div');
    listGrid.className = 'chart-grid';
    this.hypotheses.forEach(h => {
      const card = document.createElement('div');
      card.className = 'card hypothesis-card';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.justifyContent = 'space-between';

      const badgeClass = h.verdict === 'Confirmed' ? 'badge-green' : h.verdict === 'Partially Confirmed' ? 'badge-gold' : h.verdict === 'Disproved' ? 'badge-red' : 'badge-blue';
      
      card.innerHTML = `
        <div class="card-header flex justify-between items-start">
          <span style="font-size: 0.8rem; font-weight: 700; color: #64748b;">${h.id}</span>
          <span class="badge ${badgeClass}">${h.verdict}</span>
        </div>
        <div class="card-body mt-2">
          <h4 style="margin: 0; font-size:1.1rem; font-weight:600; line-height:1.4; color:#f1f5f9;">${h.statement}</h4>
          <p style="font-size: 0.85rem; color:#94a3b8; margin: 10px 0;">${h.notes}</p>
          
          <div class="sidebar-divider my-3"></div>
          <h5 style="margin: 0 0 6px 0; font-size: 0.8rem; text-transform: uppercase; color: #64748b;">Linked Evidence Bases</h5>
          <div style="max-height:150px; overflow-y:auto; padding-right:4px;">
            ${h.evidence.map(e => `
              <div style="background:rgba(255,255,255,0.02); border-left: 2px solid ${e.support ? '#10b981' : '#ef4444'}; padding: 6px 8px; margin-bottom: 6px; border-radius: 0 4px 4px 0; font-size:0.8rem;">
                <div class="flex justify-between" style="font-weight:600; margin-bottom:2px;">
                  <span style="color:#e2e8f0;">${e.source}</span>
                  <span style="color: ${e.support ? '#10b981' : '#ef4444'}">${e.support ? 'Supports' : 'Contradicts'} (${e.strength})</span>
                </div>
                <div class="text-muted" style="font-style:italic;">"${e.excerpt}"</div>
              </div>
            `).join('')}
          </div>
        </div>
        
        <div class="card-footer mt-4 flex justify-between items-center">
          <div style="flex-grow:1; margin-right:12px;">
            <div class="flex justify-between" style="font-size: 0.75rem; color:#94a3b8; margin-bottom:2px;">
              <span>Confidence Rating</span>
              <strong>${h.confidence}%</strong>
            </div>
            <div style="background: rgba(255,255,255,0.08); height: 6px; border-radius: 3px; overflow: hidden;">
              <div style="background: ${h.verdict === 'Confirmed' ? '#10b981' : h.verdict === 'Partially Confirmed' ? '#f59e0b' : '#3b82f6'}; width: ${h.confidence}%; height:100%;"></div>
            </div>
          </div>
          <button class="btn btn-secondary btn-sm" onclick="window.Modules.Hypothesis.editNotes('${h.id}')">Add Notes</button>
        </div>
      `;
      listGrid.appendChild(card);
    });
    container.appendChild(listGrid);
  },

  editNotes(id) {
    const hyp = this.hypotheses.find(h => h.id === id);
    if (!hyp) return;

    const contentHTML = `
      <div class="form-group">
        <label>Case Notes for ${hyp.id}</label>
        <textarea id="edit-hyp-notes" class="form-input" style="width:100%; height:120px; box-sizing:border-box; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; padding:8px; border-radius:6px; font-family:inherit;">${hyp.notes}</textarea>
      </div>
      <div class="form-group mt-4">
        <label>Verdict Overwrite</label>
        <select id="edit-hyp-verdict" class="form-select" style="width:100%; box-sizing:border-box; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; padding:8px; border-radius:6px;">
          <option value="Confirmed" ${hyp.verdict === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
          <option value="Partially Confirmed" ${hyp.verdict === 'Partially Confirmed' ? 'selected' : ''}>Partially Confirmed</option>
          <option value="Under Review" ${hyp.verdict === 'Under Review' ? 'selected' : ''}>Under Review</option>
          <option value="Disproved" ${hyp.verdict === 'Disproved' ? 'selected' : ''}>Disproved</option>
        </select>
      </div>
    `;

    const footerHTML = `
      <button class="btn btn-secondary" onclick="window.App.hideModal()">Cancel</button>
      <button class="btn btn-primary" onclick="window.Modules.Hypothesis.saveNotes('${hyp.id}')">Save Changes</button>
    `;

    window.App.showModal(`Update Hypothesis ${hyp.id}`, contentHTML, footerHTML);
  },

  saveNotes(id) {
    const hyp = this.hypotheses.find(h => h.id === id);
    if (!hyp) return;

    const text = document.getElementById('edit-hyp-notes').value;
    const verdict = document.getElementById('edit-hyp-verdict').value;

    hyp.notes = text;
    hyp.verdict = verdict;

    // Adjust confidence loosely based on verdict
    if (verdict === 'Confirmed') hyp.confidence = 90;
    else if (verdict === 'Partially Confirmed') hyp.confidence = 65;
    else if (verdict === 'Under Review') hyp.confidence = 45;
    else hyp.confidence = 10;

    window.App.hideModal();
    window.App.notify(`Hypothesis ${id} updated successfully.`, 'success');
    this.render();
  },

  showAddHypothesisModal() {
    const contentHTML = `
      <div class="form-group">
        <label>Hypothesis Statement</label>
        <input type="text" id="add-hyp-statement" class="form-input" style="width:100%; box-sizing:border-box; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;" placeholder="e.g. India will build 10 new medical device parks by 2028">
      </div>
      <div class="form-group mt-3">
        <label>Initial Verdict</label>
        <select id="add-hyp-verdict" class="form-select" style="width:100%; box-sizing:border-box; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
          <option value="Under Review">Under Review</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Partially Confirmed">Partially Confirmed</option>
          <option value="Disproved">Disproved</option>
        </select>
      </div>
      <div class="form-group mt-3">
        <label>Evidence Reference (Optional)</label>
        <textarea id="add-hyp-evidence" class="form-input" style="width:100%; height:80px; box-sizing:border-box; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;" placeholder="Evidence citation, e.g. AMTZ master plan document..."></textarea>
      </div>
    `;

    const footerHTML = `
      <button class="btn btn-secondary" onclick="window.App.hideModal()">Cancel</button>
      <button class="btn btn-primary" onclick="window.Modules.Hypothesis.saveNewHypothesis()">Create Hypothesis</button>
    `;

    window.App.showModal('Create Custom Case Hypothesis', contentHTML, footerHTML);
  },

  saveNewHypothesis() {
    const stmt = document.getElementById('add-hyp-statement').value;
    const verdict = document.getElementById('add-hyp-verdict').value;
    const evidenceText = document.getElementById('add-hyp-evidence').value;

    if (!stmt) {
      window.App.notify('Hypothesis statement is required.', 'error');
      return;
    }

    const nextId = 'H' + (this.hypotheses.length + 1);
    const newHyp = {
      id: nextId,
      statement: stmt,
      verdict: verdict,
      confidence: verdict === 'Confirmed' ? 85 : verdict === 'Partially Confirmed' ? 60 : verdict === 'Under Review' ? 40 : 15,
      notes: 'Custom user-defined hypothesis. Awaiting further secondary validation.',
      evidence: []
    };

    if (evidenceText) {
      newHyp.evidence.push({
        source: 'User Entry',
        strength: 'Moderate',
        support: true,
        excerpt: evidenceText
      });
    }

    this.hypotheses.push(newHyp);
    window.App.hideModal();
    window.App.notify(`Created ${nextId} successfully.`, 'success');
    this.render();
  },

  getExportData() {
    return {
      title: 'Hypotheses',
      sheets: {
        'Thesis Claims': this.hypotheses.map(h => ({
          'ID': h.id,
          'Claim': h.statement,
          'Current Verdict': h.verdict,
          'Confidence (%)': h.confidence,
          'Case Notes': h.notes,
          'Evidence Items Count': h.evidence.length
        })),
        'Evidence Audit Trail': this.hypotheses.flatMap(h => 
          h.evidence.map(e => ({
            'Hypothesis ID': h.id,
            'Source Document': e.source,
            'Support Indicator': e.support ? 'Supports' : 'Contradicts',
            'Strength': e.strength,
            'Excerpt': e.excerpt
          }))
        )
      }
    };
  }
};
