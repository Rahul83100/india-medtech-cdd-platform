/* ═══════════════════════════════════════════════════════════════════
   APP CONTROLLER — India MedTech CDD Platform
   Module routing, navigation, modals, notifications, global state
   ═══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Module Configuration ──────────────────────────────────────
  const MODULE_CONFIG = {
    'dashboard': {
      title: 'Dashboard',
      subtitle: 'Executive Overview — India MedTech Sector',
      module: 'Dashboard',
      container: 'dashboard-container',
    },
    'market-sizing': {
      title: 'Market Sizing',
      subtitle: 'Bottom-Up & Top-Down Market Analysis',
      module: 'MarketSizing',
      container: 'market-sizing-container',
    },
    'competitive': {
      title: 'Competitive Landscape',
      subtitle: 'Company Benchmarking & Market Position Analysis',
      module: 'Competitive',
      container: 'competitive-container',
    },
    'hypothesis': {
      title: 'Hypothesis Testing',
      subtitle: 'Evidence-Based Hypothesis Validation Engine',
      module: 'Hypothesis',
      container: 'hypothesis-container',
    },
    'expert-sourcing': {
      title: 'Expert Sourcing',
      subtitle: 'KOL Identification & Interview Campaign Management',
      module: 'ExpertSourcing',
      container: 'expert-sourcing-container',
    },
    'survey': {
      title: 'Survey Analysis',
      subtitle: 'Hospital Procurement Survey — Statistical Analysis',
      module: 'Survey',
      container: 'survey-container',
    },
    'fact-base': {
      title: 'Fact Base',
      subtitle: 'Research Fact Assembly & Evidence Management',
      module: 'FactBase',
      container: 'fact-base-container',
    },
    'export': {
      title: 'Export Center',
      subtitle: 'Generate Excel Workbooks & PDF Reports',
      module: 'Export',
      container: 'export-container',
    },
  };

  // ── Internal State ────────────────────────────────────────────
  const initializedModules = new Set();
  let currentModule = 'dashboard';
  let toastCounter = 0;

  // ═══════════════════════════════════════════════════════════════
  //  NAVIGATION
  // ═══════════════════════════════════════════════════════════════

  function navigateTo(moduleKey) {
    const config = MODULE_CONFIG[moduleKey];
    if (!config) {
      console.warn(`[App] Unknown module: ${moduleKey}`);
      return;
    }

    // Skip if already on this module
    if (moduleKey === currentModule) return;
    currentModule = moduleKey;

    // ── Update nav active state ─────────────────────────────
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.classList.toggle('active', item.dataset.module === moduleKey);
    });

    // ── Update page title & subtitle ────────────────────────
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');
    if (pageTitle) pageTitle.textContent = config.title;
    if (pageSubtitle) pageSubtitle.textContent = config.subtitle;

    // ── Show/hide module sections ───────────────────────────
    const sections = document.querySelectorAll('.module-section');
    sections.forEach(section => {
      section.classList.remove('active');
    });
    const targetSection = document.getElementById(`section-${moduleKey}`);
    if (targetSection) {
      targetSection.classList.add('active');
    }

    // ── Initialize module if first visit ────────────────────
    initModuleIfNeeded(moduleKey);

    // ── Scroll main content to top ──────────────────────────
    const mainContent = document.getElementById('main-content');
    if (mainContent) mainContent.scrollTop = 0;
  }

  function initModuleIfNeeded(moduleKey) {
    if (initializedModules.has(moduleKey)) return;

    const config = MODULE_CONFIG[moduleKey];
    const moduleName = config.module;
    const containerId = config.container;

    if (window.Modules && window.Modules[moduleName]) {
      try {
        window.Modules[moduleName].init(containerId);
        window.Modules[moduleName].render();
        initializedModules.add(moduleKey);
        console.log(`[App] Module "${moduleName}" initialized`);
      } catch (err) {
        console.error(`[App] Error initializing module "${moduleName}":`, err);
        showErrorFallback(containerId, moduleName);
      }
    } else {
      console.warn(`[App] Module "${moduleName}" not registered on window.Modules`);
      showErrorFallback(containerId, moduleName);
    }
  }

  function showErrorFallback(containerId, moduleName) {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = `
        <div class="empty-state">
          <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="32" cy="32" r="28"/>
            <path d="M24 24l16 16M40 24L24 40"/>
          </svg>
          <h3>Module Not Available</h3>
          <p class="text-muted mt-2">"${moduleName}" module is not loaded. Ensure the script file is included.</p>
        </div>
      `;
    }
  }

  // ═══════════════════════════════════════════════════════════════
  //  MODAL SYSTEM
  // ═══════════════════════════════════════════════════════════════

  function showModal(title, content, footer) {
    const overlay = document.getElementById('modal-overlay');
    const headerEl = document.getElementById('modal-header');
    const bodyEl = document.getElementById('modal-body');
    const footerEl = document.getElementById('modal-footer');

    if (!overlay) return;

    // Build header
    headerEl.innerHTML = `
      <h3>${title}</h3>
      <button class="modal-close" onclick="window.App.hideModal()" aria-label="Close modal">&times;</button>
    `;

    // Build body (string or DOM element)
    if (typeof content === 'string') {
      bodyEl.innerHTML = content;
    } else if (content instanceof HTMLElement) {
      bodyEl.innerHTML = '';
      bodyEl.appendChild(content);
    }

    // Build footer
    if (footer) {
      footerEl.innerHTML = typeof footer === 'string' ? footer : '';
      if (footer instanceof HTMLElement) {
        footerEl.innerHTML = '';
        footerEl.appendChild(footer);
      }
      footerEl.style.display = '';
    } else {
      footerEl.innerHTML = '';
      footerEl.style.display = 'none';
    }

    overlay.classList.remove('hidden');
  }

  function hideModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
    }
  }

  // Close modal on overlay click (outside modal content)
  function setupModalListeners() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) hideModal();
      });
    }

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hideModal();
    });
  }

  // ═══════════════════════════════════════════════════════════════
  //  NOTIFICATION / TOAST SYSTEM
  // ═══════════════════════════════════════════════════════════════

  const TOAST_ICONS = {
    success: '<svg viewBox="0 0 20 20" fill="none" stroke="#10b981" stroke-width="2"><circle cx="10" cy="10" r="8"/><path d="M6.5 10l2.5 2.5 5-5"/></svg>',
    warning: '<svg viewBox="0 0 20 20" fill="none" stroke="#f59e0b" stroke-width="2"><path d="M10 2l8.5 15H1.5L10 2z"/><path d="M10 8v3M10 14h0"/></svg>',
    error: '<svg viewBox="0 0 20 20" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="10" cy="10" r="8"/><path d="M7 7l6 6M13 7l-6 6"/></svg>',
    info: '<svg viewBox="0 0 20 20" fill="none" stroke="#3b82f6" stroke-width="2"><circle cx="10" cy="10" r="8"/><path d="M10 9v5M10 6.5h0"/></svg>',
  };

  function notify(message, type = 'info', duration = 4000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const id = `toast-${++toastCounter}`;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.id = id;
    toast.innerHTML = `
      <span class="toast-icon">${TOAST_ICONS[type] || TOAST_ICONS.info}</span>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    // Auto-dismiss
    setTimeout(() => {
      toast.classList.add('toast-out');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  // ═══════════════════════════════════════════════════════════════
  //  GLOBAL STATE
  // ═══════════════════════════════════════════════════════════════

  const globalState = {
    currentModule: 'dashboard',
    selectedCompany: null,
    selectedExpert: null,
    filters: {},
    customData: {},
  };

  // ═══════════════════════════════════════════════════════════════
  //  SIDEBAR NAV LISTENERS
  // ═══════════════════════════════════════════════════════════════

  function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const moduleKey = item.dataset.module;
        if (moduleKey) navigateTo(moduleKey);
      });

      // Keyboard accessibility
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const moduleKey = item.dataset.module;
          if (moduleKey) navigateTo(moduleKey);
        }
      });
    });
  }

  // ═══════════════════════════════════════════════════════════════
  //  INITIALIZATION
  // ═══════════════════════════════════════════════════════════════

  function init() {
    console.log('[App] India MedTech CDD Platform v1.0 initializing…');

    // Setup event listeners
    setupNavigation();
    setupModalListeners();

    // Initialize the default module (Dashboard)
    initModuleIfNeeded('dashboard');

    console.log('[App] Initialization complete');
  }

  // ═══════════════════════════════════════════════════════════════
  //  PUBLIC API — window.App
  // ═══════════════════════════════════════════════════════════════

  window.App = {
    /** Navigate to a module by key (e.g. 'market-sizing') */
    navigateTo,

    /** Show a modal dialog */
    showModal,

    /** Hide the active modal */
    hideModal,

    /** Show a toast notification. type: 'success' | 'warning' | 'error' | 'info' */
    notify,

    /** Global shared state object */
    state: globalState,

    /** Module config (read-only reference) */
    config: MODULE_CONFIG,

    /** Re-render a specific module */
    refreshModule(moduleKey) {
      const config = MODULE_CONFIG[moduleKey];
      if (config && window.Modules && window.Modules[config.module]) {
        try {
          window.Modules[config.module].render();
        } catch (err) {
          console.error(`[App] Error refreshing "${config.module}":`, err);
        }
      }
    },

    /** Get export data from a module */
    getModuleExportData(moduleKey) {
      const config = MODULE_CONFIG[moduleKey];
      if (config && window.Modules && window.Modules[config.module]) {
        try {
          return window.Modules[config.module].getExportData();
        } catch (err) {
          console.error(`[App] Error getting export data from "${config.module}":`, err);
          return null;
        }
      }
      return null;
    },
  };

  // ── Boot on DOM ready ─────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
