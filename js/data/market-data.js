/**
 * India MedTech Market Data
 * Comprehensive dataset for Commercial Due Diligence (CDD) Platform
 *
 * Sources: IBEF, Invest India, AMTZ, Frost & Sullivan, NITI Aayog,
 *          NATHEALTH, FICCI/KPMG, WHO, Ministry of Health & Family Welfare
 *
 * Last Updated: July 2025
 */

window.AppData = window.AppData || {};

window.AppData.marketData = {

  // ─────────────────────────────────────────────
  // 1. MARKET OVERVIEW
  // ─────────────────────────────────────────────
  overview: {
    totalMarketSize2025: 16.8,            // USD Billion
    totalMarketSize2026: 18.3,
    projectedSize2030: 50,
    cagr: '15-17%',
    importDependency: 75,                 // percent
    domesticManufacturingShare: 25,
    numberOfManufacturers: 1200,
    numberOfHospitals: 70000,
    governmentHealthSpendGDP: 2.1
  },

  // ─────────────────────────────────────────────
  // 2. MARKET SEGMENTS (6 segments)
  // ─────────────────────────────────────────────
  segments: [
    // ── Segment 1: Diagnostics & Imaging ──
    {
      name: 'Diagnostics & Imaging',
      marketSize2025: 5.2,
      marketSize2026: 5.8,
      projected2030: 15.5,
      cagr: 18.2,
      importShare: 82,
      keyDrivers: [
        'Rising chronic disease burden',
        'Government screening programs',
        'AI-powered diagnostics adoption'
      ],
      keyPlayers: [
        'Trivitron Healthcare',
        'Transasia Bio-Medicals',
        'Siemens Healthineers India'
      ],
      subsegments: [
        { name: 'In-Vitro Diagnostics (IVD)', size: 2.1, growth: 19.5 },
        { name: 'Medical Imaging', size: 2.4, growth: 16.8 },
        { name: 'Point-of-Care Testing', size: 0.7, growth: 22.3 }
      ]
    },

    // ── Segment 2: Consumables & Disposables ──
    {
      name: 'Consumables & Disposables',
      marketSize2025: 3.8,
      marketSize2026: 4.2,
      projected2030: 8.5,
      cagr: 14.0,
      importShare: 55,
      keyDrivers: [
        'Expanding hospital infrastructure',
        'Infection-control awareness post-COVID',
        'Government immunization & surgical volume growth'
      ],
      keyPlayers: [
        'Poly Medicure',
        'HLL Lifecare',
        'Romsons'
      ],
      subsegments: [
        { name: 'Syringes & Needles', size: 1.2, growth: 13.5 },
        { name: 'IV Sets & Cannulae', size: 1.0, growth: 14.2 },
        { name: 'Surgical Gloves & Drapes', size: 0.9, growth: 12.8 },
        { name: 'Wound Care Products', size: 0.7, growth: 16.0 }
      ]
    },

    // ── Segment 3: Orthopedic & Implants ──
    {
      name: 'Orthopedic & Implants',
      marketSize2025: 2.8,
      marketSize2026: 3.1,
      projected2030: 8.0,
      cagr: 16.5,
      importShare: 88,
      keyDrivers: [
        'Aging population and rising osteoporosis prevalence',
        'Medical tourism for joint replacements',
        'Price-cap regulations driving domestic manufacturing'
      ],
      keyPlayers: [
        'Meril Life Sciences',
        'Sahajanand Medical Technologies',
        'Auxein Medical'
      ],
      subsegments: [
        { name: 'Joint Replacements', size: 1.1, growth: 17.2 },
        { name: 'Trauma Implants', size: 0.8, growth: 15.5 },
        { name: 'Spinal Implants', size: 0.5, growth: 18.0 },
        { name: 'Dental Implants', size: 0.4, growth: 14.8 }
      ]
    },

    // ── Segment 4: Patient Monitoring & Life Support ──
    {
      name: 'Patient Monitoring & Life Support',
      marketSize2025: 2.1,
      marketSize2026: 2.3,
      projected2030: 5.5,
      cagr: 15.0,
      importShare: 78,
      keyDrivers: [
        'ICU bed expansion across tier-2 & tier-3 cities',
        'Post-pandemic critical care infrastructure buildup',
        'Adoption of connected & remote monitoring solutions'
      ],
      keyPlayers: [
        'BPL Medical Technologies',
        'Skanray Technologies',
        'Schiller Healthcare India'
      ],
      subsegments: [
        { name: 'Patient Monitors', size: 0.7, growth: 14.5 },
        { name: 'Ventilators', size: 0.6, growth: 16.0 },
        { name: 'Defibrillators', size: 0.4, growth: 13.8 },
        { name: 'Infusion Pumps', size: 0.4, growth: 15.5 }
      ]
    },

    // ── Segment 5: Surgical Instruments ──
    {
      name: 'Surgical Instruments',
      marketSize2025: 1.6,
      marketSize2026: 1.7,
      projected2030: 4.0,
      cagr: 12.0,
      importShare: 65,
      keyDrivers: [
        'Growth of minimally invasive surgery adoption',
        'Expansion of ambulatory surgical centers',
        'Rising surgical volumes under Ayushman Bharat'
      ],
      keyPlayers: [
        'Healthium Medtech',
        'Allied Medical',
        'Recorders & Medicare Systems'
      ],
      subsegments: [
        { name: 'Minimally Invasive Surgery', size: 0.6, growth: 14.5 },
        { name: 'General Surgical Instruments', size: 0.6, growth: 10.2 },
        { name: 'Electrosurgical Equipment', size: 0.4, growth: 11.8 }
      ]
    },

    // ── Segment 6: Digital Health & Wearables ──
    {
      name: 'Digital Health & Wearables',
      marketSize2025: 1.3,
      marketSize2026: 1.6,
      projected2030: 8.5,
      cagr: 28.0,
      importShare: 70,
      keyDrivers: [
        'ABDM and digital health ID adoption',
        'Smartphone penetration enabling remote care',
        'Chronic disease management via continuous monitoring'
      ],
      keyPlayers: [
        'GOQii',
        'HealthifyMe',
        'Dozee'
      ],
      subsegments: [
        { name: 'Remote Patient Monitoring', size: 0.5, growth: 30.2 },
        { name: 'Wearable Health Devices', size: 0.4, growth: 27.5 },
        { name: 'Telehealth Platforms', size: 0.4, growth: 26.0 }
      ]
    }
  ],

  // ─────────────────────────────────────────────
  // 3. YEARLY TREND (2018 – 2030)
  // ─────────────────────────────────────────────
  yearlyTrend: [
    { year: 2018, marketSize: 7.5,  domesticShare: 18 },
    { year: 2019, marketSize: 8.3,  domesticShare: 19 },
    { year: 2020, marketSize: 9.1,  domesticShare: 20 },
    { year: 2021, marketSize: 10.5, domesticShare: 21 },
    { year: 2022, marketSize: 12.0, domesticShare: 22 },
    { year: 2023, marketSize: 13.8, domesticShare: 23 },
    { year: 2024, marketSize: 15.2, domesticShare: 24 },
    { year: 2025, marketSize: 16.8, domesticShare: 25 },
    { year: 2026, marketSize: 18.3, domesticShare: 28 },
    { year: 2027, marketSize: 21.0, domesticShare: 32, projected: true },
    { year: 2028, marketSize: 25.5, domesticShare: 36, projected: true },
    { year: 2029, marketSize: 32.0, domesticShare: 40, projected: true },
    { year: 2030, marketSize: 50.0, domesticShare: 45, projected: true }
  ],

  // ─────────────────────────────────────────────
  // 4. POLICY DRIVERS
  // ─────────────────────────────────────────────
  policyDrivers: [
    {
      name: 'PLI Scheme for Medical Devices',
      year: 2020,
      impact: 'High',
      description: 'Production-Linked Incentive scheme offering incremental sales-based incentives over 5 years to boost domestic manufacturing of high-value medical devices including CT scanners, MRI machines, and implantable devices.',
      budgetAllocation: 'INR 3,420 Cr'
    },
    {
      name: 'Ayushman Bharat - PMJAY',
      year: 2018,
      impact: 'High',
      description: 'World\'s largest government-funded health insurance scheme covering 500 million beneficiaries with up to INR 5 lakh per family annually, dramatically increasing demand for medical devices in empanelled hospitals.',
      budgetAllocation: 'INR 7,200 Cr/year'
    },
    {
      name: 'National Medical Devices Policy 2023',
      year: 2023,
      impact: 'High',
      description: 'Comprehensive policy framework targeting reduction of import dependence from 75% to 30% by 2030, establishing medical device parks, streamlining regulatory approvals, and positioning India as a global manufacturing hub.'
    },
    {
      name: 'Make in India - Medical Devices',
      year: 2014,
      impact: 'Medium',
      description: 'Flagship initiative allowing 100% FDI under the automatic route for medical devices, providing tax incentives and simplified licensing to attract global manufacturers to establish production in India.'
    },
    {
      name: 'BIS Standards & Quality Control Orders',
      year: 2020,
      impact: 'Medium',
      description: 'Mandatory Bureau of Indian Standards (BIS) certification for 37 categories of medical devices to ensure quality parity between domestic and imported products, with phased implementation through 2025.'
    },
    {
      name: 'Customs Duty Exemption on Medical Device Components',
      year: 2021,
      impact: 'Medium',
      description: 'Exemption or reduction of customs duty on raw materials and sub-components used in domestic medical device manufacturing to reduce input costs and improve price competitiveness against imports.'
    },
    {
      name: 'National Digital Health Mission / ABDM',
      year: 2020,
      impact: 'High',
      description: 'Ayushman Bharat Digital Mission creating a unified digital health infrastructure with unique Health IDs, digitized health records, and health information exchange, enabling interoperability across digital health and wearable device ecosystems.',
      budgetAllocation: 'INR 1,600 Cr (Phase 1)'
    }
  ],

  // ─────────────────────────────────────────────
  // 5. MARKET SIZING MODEL
  // ─────────────────────────────────────────────
  marketSizingModel: {
    bottomUp: {
      hospitals: 70000,
      avgBeds: 50,
      avgDeviceSpendPerBed: 4800,          // USD per bed per year
      occupancyRate: 0.65,
      replacementCycle: 7                  // years
    },
    topDown: {
      gdp: 3940,                           // USD Billion
      healthcareSpendPercent: 3.3,
      medtechShareOfHealthcare: 6.5        // percent
    }
  },

  // ─────────────────────────────────────────────
  // 6. SOURCES
  // ─────────────────────────────────────────────
  sources: [
    {
      id: 'SRC-001',
      name: 'IBEF - Medical Devices Industry Report 2025',
      url: 'https://www.ibef.org/industry/medical-devices',
      type: 'Industry Report'
    },
    {
      id: 'SRC-002',
      name: 'Invest India - Medical Devices Sector',
      url: 'https://www.investindia.gov.in/sector/medical-devices',
      type: 'Government'
    },
    {
      id: 'SRC-003',
      name: 'AMTZ - Andhra Pradesh MedTech Zone Reports',
      url: 'https://www.amtz.in/reports',
      type: 'Industry Report'
    },
    {
      id: 'SRC-004',
      name: 'Frost & Sullivan - India MedTech Market Outlook',
      url: 'https://www.frost.com/research/industry/healthcare',
      type: 'Research'
    },
    {
      id: 'SRC-005',
      name: 'NITI Aayog - Make in India: Medical Devices',
      url: 'https://www.niti.gov.in/sites/default/files/2023-05/Medical-Devices-Report.pdf',
      type: 'Government'
    },
    {
      id: 'SRC-006',
      name: 'NATHEALTH - Healthcare Industry Report',
      url: 'https://www.nathealth.co.in/knowledge-centre',
      type: 'Industry Report'
    },
    {
      id: 'SRC-007',
      name: 'FICCI-KPMG - Emerging Trends in Indian Healthcare',
      url: 'https://ficci.in/sector/21/Project_docs/ficci-kpmg-healthcare-report.pdf',
      type: 'Research'
    },
    {
      id: 'SRC-008',
      name: 'WHO - India Country Health Profile',
      url: 'https://www.who.int/countries/ind',
      type: 'Research'
    },
    {
      id: 'SRC-009',
      name: 'Ministry of Health & Family Welfare - Annual Report 2024-25',
      url: 'https://main.mohfw.gov.in/sites/default/files/Annual-Report-2024-25.pdf',
      type: 'Government'
    }
  ]

};
