/* ═══════════════════════════════════════════════════════════════════
   CHART FACTORY — Dark-Themed Chart.js Wrapper
   India MedTech CDD Platform
   ═══════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── Track chart instances for cleanup ─────────────────────────
  const chartInstances = {};

  // ── Curated Color Palette ─────────────────────────────────────
  const COLORS = [
    '#3b82f6', // Electric Blue
    '#f59e0b', // Gold
    '#10b981', // Emerald
    '#ef4444', // Red
    '#8b5cf6', // Purple
    '#ec4899', // Pink
    '#06b6d4', // Cyan
    '#84cc16', // Lime
    '#f97316', // Orange
    '#14b8a6', // Teal
  ];

  const COLORS_ALPHA = COLORS.map(c => c + '33'); // ~20% opacity

  // ── Shared Default Options (Dark Theme) ───────────────────────
  const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 800,
      easing: 'easeOutQuart',
    },
    layout: {
      padding: { top: 4, bottom: 4 },
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          color: '#94a3b8',
          font: { family: "'Inter', sans-serif", size: 11, weight: 500 },
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 8,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.95)',
        titleColor: '#f1f5f9',
        bodyColor: '#94a3b8',
        borderColor: 'rgba(59, 130, 246, 0.2)',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 12,
        titleFont: { family: "'Inter', sans-serif", size: 13, weight: 600 },
        bodyFont: { family: "'Inter', sans-serif", size: 12 },
        displayColors: true,
        boxPadding: 4,
      },
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.04)',
          drawBorder: false,
        },
        ticks: {
          color: '#64748b',
          font: { family: "'Inter', sans-serif", size: 11 },
          padding: 8,
        },
        border: { display: false },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.04)',
          drawBorder: false,
        },
        ticks: {
          color: '#64748b',
          font: { family: "'Inter', sans-serif", size: 11 },
          padding: 8,
        },
        border: { display: false },
      },
    },
  };

  // ── Utility: Deep merge ───────────────────────────────────────
  function deepMerge(target, source) {
    const result = { ...target };
    for (const key of Object.keys(source)) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = deepMerge(result[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
    return result;
  }

  // ── Get or create canvas context ──────────────────────────────
  function getContext(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
      console.warn(`[ChartFactory] Canvas #${canvasId} not found`);
      return null;
    }
    return canvas.getContext('2d');
  }

  // ── Destroy existing chart on a canvas ────────────────────────
  function destroyChart(canvasId) {
    if (chartInstances[canvasId]) {
      chartInstances[canvasId].destroy();
      delete chartInstances[canvasId];
    }
  }

  // ── Create and register a chart ───────────────────────────────
  function createChart(canvasId, config) {
    destroyChart(canvasId);
    const ctx = getContext(canvasId);
    if (!ctx) return null;
    const chart = new Chart(ctx, config);
    chartInstances[canvasId] = chart;
    return chart;
  }

  // ═══════════════════════════════════════════════════════════════
  //  PUBLIC API
  // ═══════════════════════════════════════════════════════════════

  window.ChartFactory = {
    colors: COLORS,
    colorsAlpha: COLORS_ALPHA,
    defaultOptions: defaultOptions,

    // ── BAR CHART ──────────────────────────────────────────────
    createBarChart(canvasId, labels, datasets, options = {}) {
      const mergedOptions = deepMerge(defaultOptions, options);

      // Auto-style datasets
      const styledDatasets = datasets.map((ds, i) => ({
        backgroundColor: ds.backgroundColor || COLORS[i % COLORS.length] + 'cc',
        borderColor: ds.borderColor || COLORS[i % COLORS.length],
        borderWidth: ds.borderWidth ?? 1,
        borderRadius: ds.borderRadius ?? 6,
        barPercentage: ds.barPercentage ?? 0.7,
        ...ds,
      }));

      return createChart(canvasId, {
        type: 'bar',
        data: { labels, datasets: styledDatasets },
        options: mergedOptions,
      });
    },

    // ── LINE CHART ─────────────────────────────────────────────
    createLineChart(canvasId, labels, datasets, options = {}) {
      const mergedOptions = deepMerge(defaultOptions, options);

      const styledDatasets = datasets.map((ds, i) => ({
        borderColor: ds.borderColor || COLORS[i % COLORS.length],
        backgroundColor: ds.backgroundColor || COLORS_ALPHA[i % COLORS.length],
        borderWidth: ds.borderWidth ?? 2,
        pointRadius: ds.pointRadius ?? 3,
        pointHoverRadius: ds.pointHoverRadius ?? 6,
        pointBackgroundColor: ds.pointBackgroundColor || COLORS[i % COLORS.length],
        pointBorderColor: ds.pointBorderColor || 'transparent',
        fill: ds.fill ?? true,
        tension: ds.tension ?? 0.4,
        ...ds,
      }));

      return createChart(canvasId, {
        type: 'line',
        data: { labels, datasets: styledDatasets },
        options: mergedOptions,
      });
    },

    // ── DOUGHNUT CHART ─────────────────────────────────────────
    createDoughnutChart(canvasId, labels, data, options = {}) {
      const doughnutDefaults = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        animation: { duration: 800, easing: 'easeOutQuart' },
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: {
              color: '#94a3b8',
              font: { family: "'Inter', sans-serif", size: 11, weight: 500 },
              padding: 16,
              usePointStyle: true,
              pointStyleWidth: 8,
            },
          },
          tooltip: defaultOptions.plugins.tooltip,
        },
      };
      const mergedOptions = deepMerge(doughnutDefaults, options);

      return createChart(canvasId, {
        type: 'doughnut',
        data: {
          labels,
          datasets: [{
            data,
            backgroundColor: COLORS.slice(0, data.length),
            borderColor: '#0a0e1a',
            borderWidth: 2,
            hoverOffset: 8,
          }],
        },
        options: mergedOptions,
      });
    },

    // ── RADAR CHART ────────────────────────────────────────────
    createRadarChart(canvasId, labels, datasets, options = {}) {
      const radarDefaults = {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 800, easing: 'easeOutQuart' },
        scales: {
          r: {
            grid: { color: 'rgba(255, 255, 255, 0.06)' },
            angleLines: { color: 'rgba(255, 255, 255, 0.06)' },
            pointLabels: {
              color: '#94a3b8',
              font: { family: "'Inter', sans-serif", size: 11 },
            },
            ticks: {
              display: false,
              backdropColor: 'transparent',
            },
          },
        },
        plugins: {
          legend: defaultOptions.plugins.legend,
          tooltip: defaultOptions.plugins.tooltip,
        },
      };
      const mergedOptions = deepMerge(radarDefaults, options);

      const styledDatasets = datasets.map((ds, i) => ({
        borderColor: ds.borderColor || COLORS[i % COLORS.length],
        backgroundColor: ds.backgroundColor || COLORS[i % COLORS.length] + '22',
        borderWidth: ds.borderWidth ?? 2,
        pointRadius: ds.pointRadius ?? 3,
        pointBackgroundColor: ds.pointBackgroundColor || COLORS[i % COLORS.length],
        ...ds,
      }));

      return createChart(canvasId, {
        type: 'radar',
        data: { labels, datasets: styledDatasets },
        options: mergedOptions,
      });
    },

    // ── BUBBLE CHART ───────────────────────────────────────────
    createBubbleChart(canvasId, datasets, options = {}) {
      const mergedOptions = deepMerge(defaultOptions, options);

      const styledDatasets = datasets.map((ds, i) => ({
        backgroundColor: ds.backgroundColor || COLORS[i % COLORS.length] + '88',
        borderColor: ds.borderColor || COLORS[i % COLORS.length],
        borderWidth: ds.borderWidth ?? 1,
        hoverRadius: ds.hoverRadius ?? 2,
        ...ds,
      }));

      return createChart(canvasId, {
        type: 'bubble',
        data: { datasets: styledDatasets },
        options: mergedOptions,
      });
    },

    // ── STACKED BAR CHART ──────────────────────────────────────
    createStackedBarChart(canvasId, labels, datasets, options = {}) {
      const stackedDefaults = deepMerge(defaultOptions, {
        scales: {
          x: { stacked: true },
          y: { stacked: true },
        },
      });
      const mergedOptions = deepMerge(stackedDefaults, options);

      const styledDatasets = datasets.map((ds, i) => ({
        backgroundColor: ds.backgroundColor || COLORS[i % COLORS.length] + 'cc',
        borderColor: ds.borderColor || COLORS[i % COLORS.length],
        borderWidth: ds.borderWidth ?? 1,
        borderRadius: ds.borderRadius ?? 4,
        ...ds,
      }));

      return createChart(canvasId, {
        type: 'bar',
        data: { labels, datasets: styledDatasets },
        options: mergedOptions,
      });
    },

    // ── HORIZONTAL BAR CHART ───────────────────────────────────
    createHorizontalBarChart(canvasId, labels, datasets, options = {}) {
      const mergedOptions = deepMerge(defaultOptions, {
        indexAxis: 'y',
        ...options,
      });

      const styledDatasets = datasets.map((ds, i) => ({
        backgroundColor: ds.backgroundColor || COLORS[i % COLORS.length] + 'cc',
        borderColor: ds.borderColor || COLORS[i % COLORS.length],
        borderWidth: ds.borderWidth ?? 1,
        borderRadius: ds.borderRadius ?? 6,
        barPercentage: ds.barPercentage ?? 0.6,
        ...ds,
      }));

      return createChart(canvasId, {
        type: 'bar',
        data: { labels, datasets: styledDatasets },
        options: mergedOptions,
      });
    },

    // ── DESTROY ────────────────────────────────────────────────
    destroyChart,

    // ── GET INSTANCE ───────────────────────────────────────────
    getChart(canvasId) {
      return chartInstances[canvasId] || null;
    },

    // ── DESTROY ALL ────────────────────────────────────────────
    destroyAll() {
      for (const id of Object.keys(chartInstances)) {
        destroyChart(id);
      }
    },
  };
})();
