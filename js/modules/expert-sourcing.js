/**
 * Expert Sourcing Module — India MedTech CDD Platform
 * Handles searching, sorting, status triaging, and custom email solicitation generation
 */

window.Modules = window.Modules || {};

window.Modules.ExpertSourcing = {
  initialized: false,
  containerId: null,
  experts: [],
  filters: {
    search: '',
    type: 'all',
    specialty: 'all',
    availability: 'all',
    priority: 'all'
  },

  init(containerId) {
    this.containerId = containerId;
    this.initialized = true;
    
    // Load experts from central store
    if (this.experts.length === 0) {
      this.experts = JSON.parse(JSON.stringify(window.AppData.experts || []));
    }
  },

  render() {
    const container = document.getElementById(this.containerId);
    if (!container) return;

    container.innerHTML = '';
    container.className = 'module-container animate-in';

    // ── 1. KPI CARDS ROW ───────────────────────────────────────
    const totalCount = this.experts.length;
    const p1Count = this.experts.filter(e => e.priority === 1).length;
    const contactedCount = this.experts.filter(e => e.availability === 'Contacted').length;
    const scheduledCount = this.experts.filter(e => e.availability === 'Scheduled').length;
    const completedCount = this.experts.filter(e => e.availability === 'Completed').length;

    const kpiRow = document.createElement('div');
    kpiRow.className = 'metrics-grid';
    kpiRow.innerHTML = `
      <div class="card card-metric">
        <div class="metric-label">Total KOLs Sourced</div>
        <div class="metric-value">${totalCount} Experts</div>
        <div class="metric-change positive">${p1Count} Priority-1 (KOL)</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Campaign Outreaches</div>
        <div class="metric-value">${contactedCount} Outreached</div>
        <div class="metric-change positive">Solicitations Sent</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Scheduled Interviews</div>
        <div class="metric-value" style="color: #f59e0b;">${scheduledCount} Booked</div>
        <div class="metric-change positive">Next 48 Hours</div>
      </div>
      <div class="card card-metric">
        <div class="metric-label">Interviews Completed</div>
        <div class="metric-value" style="color: #10b981;">${completedCount} Done</div>
        <div class="metric-change positive">Insights Captured</div>
      </div>
    `;
    container.appendChild(kpiRow);

    // ── 2. SEARCH & FILTER BAR ─────────────────────────────────
    const filterCard = document.createElement('div');
    filterCard.className = 'card mt-6';
    
    // Unique values for filters
    const types = ['all', ...new Set(this.experts.map(e => e.type))];
    const specialties = ['all', ...new Set(this.experts.map(e => e.specialty))];
    const availabilities = ['all', 'Available', 'Busy', 'Contacted', 'Scheduled', 'Completed'];

    filterCard.innerHTML = `
      <div class="card-body flex flex-wrap gap-4 items-end" style="justify-content: space-between;">
        <div class="form-group" style="flex: 1; min-width: 200px;">
          <label>Search Expert / Institution</label>
          <input type="text" id="expert-search" class="form-input" style="width: 100%; box-sizing:border-box; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;" value="${this.filters.search}" placeholder="Search name, title, hospital...">
        </div>
        <div class="form-group" style="min-width: 120px;">
          <label>Expert Type</label>
          <select id="filter-type" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
            ${types.map(t => `<option value="${t}" ${this.filters.type === t ? 'selected' : ''}>${t === 'all' ? 'All Types' : t}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="min-width: 150px;">
          <label>Specialty Area</label>
          <select id="filter-specialty" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
            ${specialties.map(s => `<option value="${s}" ${this.filters.specialty === s ? 'selected' : ''}>${s === 'all' ? 'All Specialties' : s}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="min-width: 120px;">
          <label>Status</label>
          <select id="filter-availability" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
            ${availabilities.map(a => `<option value="${a}" ${this.filters.availability === a ? 'selected' : ''}>${a === 'all' ? 'All Statuses' : a}</option>`).join('')}
          </select>
        </div>
        <div class="form-group" style="min-width: 100px;">
          <label>Priority</label>
          <select id="filter-priority" class="form-select" style="width:100%; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
            <option value="all" ${this.filters.priority === 'all' ? 'selected' : ''}>All</option>
            <option value="1" ${this.filters.priority === '1' ? 'selected' : ''}>P-1 (High)</option>
            <option value="2" ${this.filters.priority === '2' ? 'selected' : ''}>P-2 (Med)</option>
            <option value="3" ${this.filters.priority === '3' ? 'selected' : ''}>P-3 (Low)</option>
          </select>
        </div>
        <button class="btn btn-secondary" style="height: 38px;" onclick="window.Modules.ExpertSourcing.resetFilters()">Reset</button>
      </div>
    `;
    container.appendChild(filterCard);

    // Setup input listeners
    this.setupFilterListeners();

    // ── 3. EXPERTS GRID ────────────────────────────────────────
    const gridContainer = document.createElement('div');
    gridContainer.className = 'chart-grid mt-6';
    gridContainer.id = 'experts-grid-container';
    container.appendChild(gridContainer);

    this.renderExpertsList();
  },

  setupFilterListeners() {
    const search = document.getElementById('expert-search');
    const type = document.getElementById('filter-type');
    const spec = document.getElementById('filter-specialty');
    const avail = document.getElementById('filter-availability');
    const prio = document.getElementById('filter-priority');

    if (!search) return;

    const onFilterChange = () => {
      this.filters.search = search.value;
      this.filters.type = type.value;
      this.filters.specialty = spec.value;
      this.filters.availability = avail.value;
      this.filters.priority = prio.value;
      this.renderExpertsList();
    };

    search.addEventListener('input', onFilterChange);
    [type, spec, avail, prio].forEach(el => el.addEventListener('change', onFilterChange));
  },

  resetFilters() {
    this.filters = { search: '', type: 'all', specialty: 'all', availability: 'all', priority: 'all' };
    this.render();
  },

  renderExpertsList() {
    const grid = document.getElementById('experts-grid-container');
    if (!grid) return;

    // Filter logic
    const filtered = this.experts.filter(e => {
      const matchSearch = e.name.toLowerCase().includes(this.filters.search.toLowerCase()) || 
                          e.institution.toLowerCase().includes(this.filters.search.toLowerCase()) ||
                          e.title.toLowerCase().includes(this.filters.search.toLowerCase());
      
      const matchType = this.filters.type === 'all' || e.type === this.filters.type;
      const matchSpec = this.filters.specialty === 'all' || e.specialty === this.filters.specialty;
      const matchAvail = this.filters.availability === 'all' || e.availability === this.filters.availability;
      const matchPrio = this.filters.priority === 'all' || e.priority === parseInt(this.filters.priority);

      return matchSearch && matchType && matchSpec && matchAvail && matchPrio;
    });

    grid.innerHTML = '';
    
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: span 2; padding: 40px 0;">
          <h3>No Experts Match Filters</h3>
          <p class="text-muted mt-2">Adjust search terms or tags to see clinical/industry KOLs.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(e => {
      const card = document.createElement('div');
      card.className = 'card expert-card';
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.justifyContent = 'space-between';

      const prioColor = e.priority === 1 ? '#ef4444' : e.priority === 2 ? '#f59e0b' : '#3b82f6';
      const statusBadgeClass = e.availability === 'Completed' ? 'badge-green' : e.availability === 'Scheduled' ? 'badge-gold' : e.availability === 'Contacted' ? 'badge-blue' : e.availability === 'Busy' ? 'badge-red' : '';

      card.innerHTML = `
        <div>
          <div class="flex justify-between items-start">
            <div>
              <h4 style="margin:0; font-size:1.1rem; color:#f1f5f9;">${e.name}</h4>
              <div style="font-size:0.8rem; color:#94a3b8; margin-top:2px;">${e.title}</div>
              <div style="font-size:0.75rem; color:#64748b; font-weight:600;">${e.institution} (${e.city})</div>
            </div>
            <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
              <span class="badge" style="border: 1px solid ${prioColor}; color:${prioColor}; font-size:0.75rem; background:transparent;">P-${e.priority}</span>
              ${statusBadgeClass ? `<span class="badge ${statusBadgeClass}">${e.availability}</span>` : `<span class="badge" style="border:1px solid #94a3b8; color:#94a3b8; background:transparent;">${e.availability}</span>`}
            </div>
          </div>

          <div style="margin-top:12px;">
            <div style="font-size:0.75rem; color:#64748b; margin-bottom:4px;">Relevance Score: <strong>${e.relevanceScore}%</strong></div>
            <div style="background:rgba(255,255,255,0.06); height:4px; border-radius:2px; overflow:hidden;">
              <div style="width:${e.relevanceScore}%; background:#3b82f6; height:100%;"></div>
            </div>
          </div>

          <p style="font-size:0.8rem; color:#94a3b8; line-height:1.4; margin:12px 0;">${e.bio}</p>

          <div class="flex flex-wrap gap-1.5 mt-2">
            ${e.tags.slice(0, 3).map(tag => `<span class="tag" style="font-size:0.7rem; padding: 2px 6px;">${tag}</span>`).join('')}
          </div>
        </div>

        <div style="margin-top:16px; display:flex; gap:8px;">
          <button class="btn btn-secondary btn-sm" style="flex:1;" onclick="window.Modules.ExpertSourcing.viewProfile(${e.id})">Details</button>
          <button class="btn btn-primary btn-sm" style="flex:1.2;" onclick="window.Modules.ExpertSourcing.generateSolicitation(${e.id})">Solicit KOL</button>
          <button class="btn btn-accent btn-sm" onclick="window.Modules.ExpertSourcing.triageStatus(${e.id})">Triage</button>
        </div>
      `;
      grid.appendChild(card);
    });
  },

  viewProfile(id) {
    const e = this.experts.find(ex => ex.id === id);
    if (!e) return;

    const contentHTML = `
      <div style="padding: 10px 0;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
          <div>
            <h4 style="margin:0; font-size:1.2rem; color:#f1f5f9;">${e.name}</h4>
            <div style="color:#94a3b8; font-size:0.9rem;">${e.title}</div>
            <div style="color:#64748b; font-size:0.85rem; font-weight:600;">${e.institution} (${e.city})</div>
          </div>
          <span class="badge badge-blue">${e.type}</span>
        </div>
        <p style="font-size:0.9rem; line-height:1.4; color:#e2e8f0;">${e.bio}</p>
        <div class="sidebar-divider my-3"></div>
        
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:16px;">
          <div>
            <h5 style="color:#3b82f6; margin-bottom:6px;">Expertise Areas</h5>
            <ul style="padding-left:16px; font-size:0.85rem; color:#94a3b8; margin:0;">
              ${e.expertiseAreas.map(ea => `<li>${ea}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h5 style="color:#f59e0b; margin-bottom:6px;">Academic Credentials</h5>
            <table class="data-table" style="font-size:0.8rem;">
              <tr><td>Publications</td><td><strong>${e.publicationCount}</strong> articles</td></tr>
              <tr><td>H-Index</td><td><strong>${e.hIndex}</strong> index</td></tr>
              <tr><td>Experience</td><td><strong>${e.yearsExperience}</strong> years</td></tr>
              <tr><td>Contact Info</td><td style="font-size:0.75rem; color:#3b82f6;">${e.email}</td></tr>
            </table>
          </div>
        </div>
      </div>
    `;

    const footerHTML = `
      <button class="btn btn-secondary" onclick="window.App.hideModal()">Close</button>
      <button class="btn btn-primary" onclick="window.Modules.ExpertSourcing.generateSolicitation(${e.id})">Generate Outreach Email</button>
    `;

    window.App.showModal('KOL Profile Details', contentHTML, footerHTML);
  },

  generateSolicitation(id) {
    const e = this.experts.find(ex => ex.id === id);
    if (!e) return;

    // L.E.K. Style Custom Solicitation Email Template
    const emailSubject = `L.E.K. Consulting — Industry Research Interview Request (MedTech Sector)`;
    const emailBody = `Dear ${e.name.split(' ')[0] === 'Dr.' ? e.name : 'Dr. ' + e.name.split(' ').slice(1).join(' ')},

I hope this email finds you well.

My name is Rahul R, representing L.E.K. Consulting's Capability Network. We are currently conducting commercial due diligence in the Indian medical device landscape. Given your extensive expertise in ${e.subSpecialty || e.specialty} and your notable publications on ${e.expertiseAreas[0] || 'clinical technology'}, we would highly value 30 minutes of your time for a paid, confidential research discussion.

Specifically, we are looking to gather expert perspective on:
1. Domestic manufacturing trends vs. high-end imported technologies in Indian hospitals.
2. Clinical adoption and validation requirements for new diagnostic systems.
3. The real-world impact of government regulations like the PLI scheme.

We are pleased to offer a standard professional honorarium for your time and guidance. Please let us know if you have availability later this week for a brief call.

Thank you very much for considering our request.

Sincerely,
Rahul R
L.E.K. Capability Network (LCN)
L.E.K. Consulting`;

    const contentHTML = `
      <div class="form-group">
        <label>Email Subject</label>
        <input type="text" class="form-input" style="width:100%; box-sizing:border-box; padding:8px; font-weight:600; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9;" value="${emailSubject}" readonly>
      </div>
      <div class="form-group mt-3">
        <label>Outreach Email Body</label>
        <textarea id="solicitation-body" class="form-input" style="width:100%; height:250px; box-sizing:border-box; padding:8px; font-size:0.85rem; font-family:monospace; line-height:1.4; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9;" readonly>${emailBody}</textarea>
      </div>
      <p style="font-size:0.75rem; color:#f59e0b; margin-top:8px;">★ This template references the expert's specific specialty and publications, matching L.E.K. brand standards.</p>
    `;

    const footerHTML = `
      <button class="btn btn-secondary" onclick="window.App.hideModal()">Close</button>
      <button class="btn btn-primary" onclick="window.Modules.ExpertSourcing.copySolicitationEmail(${e.id})">Copy to Clipboard</button>
    `;

    window.App.showModal('KOL Solicitation Generator', contentHTML, footerHTML);
  },

  copySolicitationEmail(id) {
    const txt = document.getElementById('solicitation-body');
    if (txt) {
      txt.select();
      navigator.clipboard.writeText(txt.value);
      
      // Update status to "Contacted"
      const exp = this.experts.find(e => e.id === id);
      if (exp && exp.availability === 'Available') {
        exp.availability = 'Contacted';
      }
      
      window.App.hideModal();
      window.App.notify('Solicitation email copied to clipboard! Status triaged to "Contacted".', 'success');
      this.render();
    }
  },

  triageStatus(id) {
    const e = this.experts.find(ex => ex.id === id);
    if (!e) return;

    const contentHTML = `
      <div class="form-group">
        <label>Update Outreach Status for ${e.name}</label>
        <select id="edit-triage-status" class="form-select" style="width:100%; box-sizing:border-box; padding:8px; background:#111827; border:1px solid rgba(255,255,255,0.1); color:#f1f5f9; border-radius:6px;">
          <option value="Available" ${e.availability === 'Available' ? 'selected' : ''}>Available (Sourced)</option>
          <option value="Contacted" ${e.availability === 'Contacted' ? 'selected' : ''}>Contacted (Email Sent)</option>
          <option value="Scheduled" ${e.availability === 'Scheduled' ? 'selected' : ''}>Scheduled (Interview Booked)</option>
          <option value="Completed" ${e.availability === 'Completed' ? 'selected' : ''}>Completed (Insight Captured)</option>
          <option value="Busy" ${e.availability === 'Busy' ? 'selected' : ''}>Busy / Declined</option>
        </select>
      </div>
    `;

    const footerHTML = `
      <button class="btn btn-secondary" onclick="window.App.hideModal()">Cancel</button>
      <button class="btn btn-primary" onclick="window.Modules.ExpertSourcing.saveTriageStatus(${e.id})">Save Status</button>
    `;

    window.App.showModal('Triaging Pipeline Status', contentHTML, footerHTML);
  },

  saveTriageStatus(id) {
    const e = this.experts.find(ex => ex.id === id);
    if (!e) return;

    const status = document.getElementById('edit-triage-status').value;
    e.availability = status;
    
    window.App.hideModal();
    window.App.notify(`Status for ${e.name} triaged to "${status}".`, 'success');
    this.render();
  },

  getExportData() {
    return {
      title: 'Experts Database',
      sheets: {
        'Outreach List': this.experts.map(e => ({
          'Name': e.name,
          'Title': e.title,
          'Institution': e.institution,
          'City': e.city,
          'Specialty': e.specialty,
          'Credentials': `${e.publicationCount} Pubs, H-Index ${e.hIndex}`,
          'Triage Status': e.availability,
          'Relevance Score (%)': e.relevanceScore,
          'Priority': e.priority,
          'Outreach Email': e.email
        }))
      }
    };
  }
};
