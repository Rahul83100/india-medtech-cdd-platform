/**
 * Indian MedTech Company Profiles
 * Commercial Due Diligence (CDD) Platform
 *
 * Data registered on window.AppData.companies
 * All revenue figures in USD Million (approximate estimates)
 */

window.AppData = window.AppData || {};

window.AppData.companies = [
  // ─────────────────────────────────────────────
  // 1. Trivitron Healthcare
  // ─────────────────────────────────────────────
  {
    id: 'trivitron',
    name: 'Trivitron Healthcare',
    founded: 1997,
    headquarters: 'Chennai, Tamil Nadu',
    type: 'Private',
    revenue2025: 450,
    revenue2024: 380,
    revenue2023: 320,
    employees: 3000,
    segments: ['Diagnostics', 'Medical Imaging', 'Critical Care'],
    marketShare: 4.2,
    description:
      'One of India\'s largest medical device companies with a vertically integrated portfolio spanning in-vitro diagnostics, medical imaging, and critical care equipment. Operates across 180+ countries with manufacturing facilities in India, Finland, and China.',
    strengths: [
      'Vertically integrated manufacturing across IVD, imaging, and critical care',
      'Global distribution network spanning 180+ countries',
      'Strong R&D capabilities with multiple innovation centres'
    ],
    weaknesses: [
      'Limited presence in implantable medical devices segment',
      'Dependence on imported semiconductor and sensor components'
    ],
    keyProducts: [
      'Clinical Chemistry Analyzers',
      'Hematology Analyzer Systems',
      'Digital X-Ray Systems',
      'Ventilators & Patient Monitors'
    ],
    exportRevenue: 35,
    rdSpend: 8,
    listed: false,
    stockTicker: null,
    website: 'https://www.trivitron.com',
    recentNews: [
      { date: '2025-03', headline: 'Trivitron expands manufacturing facility in Sri City, Andhra Pradesh' },
      { date: '2025-01', headline: 'Launches AI-powered portable ultrasound device for rural diagnostics' }
    ]
  },

  // ─────────────────────────────────────────────
  // 2. Poly Medicure
  // ─────────────────────────────────────────────
  {
    id: 'polymed',
    name: 'Poly Medicure',
    founded: 1995,
    headquarters: 'Faridabad, Haryana',
    type: 'Public',
    revenue2025: 250,
    revenue2024: 215,
    revenue2023: 185,
    employees: 3500,
    segments: ['Disposable Medical Devices', 'Infusion Therapy', 'Blood Management'],
    marketShare: 2.8,
    description:
      'India\'s leading manufacturer of single-use medical devices with a focus on infusion therapy, blood management, and surgical disposables. Exports to 130+ countries and holds a dominant domestic market share in IV cannulae.',
    strengths: [
      'Dominant market share in IV cannulae and disposable medical devices in India',
      'Robust export portfolio spanning 130+ countries with regulatory approvals (CE, FDA)',
      'Consistent revenue growth with strong operating margins'
    ],
    weaknesses: [
      'High concentration risk in disposable/consumable segment',
      'Vulnerability to raw material (polymer) price fluctuations'
    ],
    keyProducts: [
      'IV Cannulae & Infusion Sets',
      'Blood Collection Bags & Transfusion Sets',
      'Surgical Suction & Drainage Systems',
      'Dialysis Catheters'
    ],
    exportRevenue: 55,
    rdSpend: 5,
    listed: true,
    stockTicker: 'POLYMED',
    website: 'https://www.polymedicure.com',
    recentNews: [
      { date: '2025-02', headline: 'Poly Medicure reports 18% YoY revenue growth in Q3 FY25; export revenues surge' },
      { date: '2024-09', headline: 'Opens new disposable device manufacturing plant in Jaipur, Rajasthan' }
    ]
  },

  // ─────────────────────────────────────────────
  // 3. Opto Circuits
  // ─────────────────────────────────────────────
  {
    id: 'optocircuits',
    name: 'Opto Circuits (India) Ltd',
    founded: 1992,
    headquarters: 'Bengaluru, Karnataka',
    type: 'Public',
    revenue2025: 180,
    revenue2024: 160,
    revenue2023: 145,
    employees: 1800,
    segments: ['Patient Monitoring', 'Cardiac Stents', 'Invasive Devices'],
    marketShare: 1.9,
    description:
      'A Bangalore-based medical electronics company specializing in patient monitoring systems and cardiac stents. Once among India\'s fastest-growing medtech firms, it faced significant financial restructuring after debt-related difficulties in the mid-2010s and is now in a recovery phase.',
    strengths: [
      'Deep expertise in pulse oximetry and patient monitoring technology',
      'Strong intellectual property portfolio in cardiac stent design',
      'Established global distribution through prior acquisitions (Criticare, Eurocor)'
    ],
    weaknesses: [
      'History of financial distress and debt restructuring has impacted credibility',
      'Reduced R&D investment during restructuring years has created a product gap'
    ],
    keyProducts: [
      'Pulse Oximeters',
      'Multi-Parameter Patient Monitors',
      'Drug-Eluting Coronary Stents',
      'SpO2 Sensors & Probes'
    ],
    exportRevenue: 45,
    rdSpend: 4,
    listed: true,
    stockTicker: 'OPTOCIRCUI',
    website: 'https://www.optocircuits.com',
    recentNews: [
      { date: '2025-01', headline: 'Opto Circuits completes debt restructuring; plans fresh capital raise for expansion' },
      { date: '2024-07', headline: 'Relaunches next-generation multi-parameter patient monitoring platform' }
    ]
  },

  // ─────────────────────────────────────────────
  // 4. Transasia Bio-Medicals
  // ─────────────────────────────────────────────
  {
    id: 'transasia',
    name: 'Transasia Bio-Medicals',
    founded: 1979,
    headquarters: 'Mumbai, Maharashtra',
    type: 'Private',
    revenue2025: 300,
    revenue2024: 260,
    revenue2023: 225,
    employees: 2800,
    segments: ['In-Vitro Diagnostics', 'Clinical Chemistry', 'Hematology', 'Molecular Diagnostics'],
    marketShare: 3.5,
    description:
      'One of India\'s oldest and largest in-vitro diagnostics companies, manufacturing a complete range of clinical chemistry analyzers, hematology systems, and reagents. Through its subsidiary Erba Mannheim, it has a significant European presence and global reach across 130 countries.',
    strengths: [
      'One of the longest-operating Indian IVD companies with 45+ years of domain expertise',
      'Ownership of Erba Mannheim provides strong European technology base and distribution',
      'Comprehensive IVD portfolio from analyzers to reagents enabling razor-and-blade model'
    ],
    weaknesses: [
      'Heavy reliance on IVD segment with limited diversification into treatment devices',
      'Competitive pressure from global IVD giants (Roche, Abbott) in premium hospital segment'
    ],
    keyProducts: [
      'Semi-Auto & Fully-Auto Clinical Chemistry Analyzers',
      '5-Part & 3-Part Hematology Analyzers',
      'Immunoassay Systems',
      'Diagnostic Reagent Kits'
    ],
    exportRevenue: 40,
    rdSpend: 7,
    listed: false,
    stockTicker: null,
    website: 'https://www.transasia.co.in',
    recentNews: [
      { date: '2025-04', headline: 'Transasia launches point-of-care molecular diagnostics platform for tier-2 hospitals' },
      { date: '2024-11', headline: 'Erba Mannheim subsidiary wins large EU public health tender for IVD systems' }
    ]
  },

  // ─────────────────────────────────────────────
  // 5. BPL Medical Technologies
  // ─────────────────────────────────────────────
  {
    id: 'bplmedical',
    name: 'BPL Medical Technologies',
    founded: 1963,
    headquarters: 'Bengaluru, Karnataka',
    type: 'Private',
    revenue2025: 120,
    revenue2024: 105,
    revenue2023: 92,
    employees: 1200,
    segments: ['Patient Monitoring', 'Cardiology', 'Critical Care', 'Home Healthcare'],
    marketShare: 1.5,
    description:
      'The medical technology arm of the BPL Group, one of India\'s pioneering electronics conglomerates. BPL Medical Technologies designs and manufactures ECG machines, patient monitors, defibrillators, and home healthcare devices. Known for affordable, India-designed products catering to public hospitals and clinics.',
    strengths: [
      'Legacy brand recognition and trust in Indian healthcare since 1963',
      'Strong penetration in government hospital and public health segments',
      'Cost-effective product portfolio well-suited for price-sensitive markets'
    ],
    weaknesses: [
      'Aging product design in some segments compared to newer competitors',
      'Limited international distribution and brand awareness outside India'
    ],
    keyProducts: [
      '12-Channel ECG Machines',
      'Multi-Parameter Patient Monitors',
      'Automated External Defibrillators (AEDs)',
      'Digital Blood Pressure Monitors'
    ],
    exportRevenue: 12,
    rdSpend: 5,
    listed: false,
    stockTicker: null,
    website: 'https://www.bplmedicaltechnologies.com',
    recentNews: [
      { date: '2025-02', headline: 'BPL Medical wins ₹150 Cr order from Ayushman Bharat hospitals for ECG and monitors' },
      { date: '2024-08', headline: 'Introduces connected patient monitoring system with cloud-based analytics' }
    ]
  },

  // ─────────────────────────────────────────────
  // 6. Meril Life Sciences
  // ─────────────────────────────────────────────
  {
    id: 'meril',
    name: 'Meril Life Sciences',
    founded: 2006,
    headquarters: 'Vapi, Gujarat',
    type: 'Private',
    revenue2025: 350,
    revenue2024: 290,
    revenue2023: 240,
    employees: 4500,
    segments: ['Cardiovascular Devices', 'Orthopedic Implants', 'Endosurgery', 'Diagnostics'],
    marketShare: 3.8,
    description:
      'One of India\'s fastest-growing medtech companies, Meril Life Sciences has built a diversified portfolio spanning cardiovascular stents, orthopedic implants, endosurgery instruments, and diagnostics. Known for heavy R&D investment and rapid product innovation, it has gained significant market share in the coronary stent market post price-cap regulation.',
    strengths: [
      'Rapid innovation engine with 400+ patents and a strong R&D pipeline',
      'Diversified across high-growth segments including cardiology and orthopedics',
      'Beneficiary of coronary stent price-cap regulation increasing domestic share'
    ],
    weaknesses: [
      'Relatively young brand compared to established global players in premium hospitals',
      'High capex burn rate driven by aggressive expansion and R&D investment'
    ],
    keyProducts: [
      'Drug-Eluting Coronary Stents (Mozec & BioMime series)',
      'Knee & Hip Replacement Implants',
      'Endoscopic Surgical Staplers',
      'Rapid Diagnostic Test Kits'
    ],
    exportRevenue: 28,
    rdSpend: 12,
    listed: false,
    stockTicker: null,
    website: 'https://www.merillife.com',
    recentNews: [
      { date: '2025-05', headline: 'Meril Life Sciences files DRHP for ₹3,000 Cr IPO on BSE/NSE' },
      { date: '2024-12', headline: 'Receives US FDA 510(k) clearance for next-gen bioresorbable coronary stent' }
    ]
  },

  // ─────────────────────────────────────────────
  // 7. Skanray Technologies
  // ─────────────────────────────────────────────
  {
    id: 'skanray',
    name: 'Skanray Technologies',
    founded: 2007,
    headquarters: 'Mysuru, Karnataka',
    type: 'Private',
    revenue2025: 80,
    revenue2024: 68,
    revenue2023: 55,
    employees: 800,
    segments: ['Medical Imaging', 'Critical Care', 'Radiology'],
    marketShare: 0.9,
    description:
      'A Mysuru-based medical imaging and critical care company focused on designing affordable X-ray systems, C-arms, and ventilators for underserved markets. Gained national prominence during the COVID-19 pandemic for rapidly scaling ventilator production under government initiatives.',
    strengths: [
      'Strong "Make in India" positioning with fully indigenised X-ray and ventilator manufacturing',
      'Proven ability to scale production rapidly demonstrated during COVID-19 ventilator surge',
      'Competitive pricing enabling penetration in tier-2/3 cities and rural healthcare'
    ],
    weaknesses: [
      'Limited brand recognition in premium/tertiary hospital segment',
      'Narrow product portfolio concentrated in imaging and respiratory care'
    ],
    keyProducts: [
      'Digital Radiography (DR) X-Ray Systems',
      'Mobile C-Arm Fluoroscopy Systems',
      'ICU Ventilators',
      'High-Frequency X-Ray Generators'
    ],
    exportRevenue: 20,
    rdSpend: 9,
    listed: false,
    stockTicker: null,
    website: 'https://www.skanray.com',
    recentNews: [
      { date: '2025-03', headline: 'Skanray unveils AI-assisted digital X-ray platform with automated pathology detection' },
      { date: '2024-10', headline: 'Exports first batch of C-arm systems to East African healthcare consortium' }
    ]
  },

  // ─────────────────────────────────────────────
  // 8. Healthium Medtech
  // ─────────────────────────────────────────────
  {
    id: 'healthium',
    name: 'Healthium Medtech',
    founded: 2016,
    headquarters: 'Bengaluru, Karnataka',
    type: 'Private',
    revenue2025: 200,
    revenue2024: 175,
    revenue2023: 150,
    employees: 2500,
    segments: ['Surgical Sutures', 'Wound Care', 'Endosurgery', 'Arthroscopy'],
    marketShare: 2.2,
    description:
      'Carved out from the legacy Hindustan Syringes group and backed by private equity (KKR/Apax), Healthium Medtech is India\'s largest surgical consumables company. It manufactures sutures, surgical staplers, wound care products, and endosurgery devices across multiple facilities.',
    strengths: [
      'Market leader in Indian surgical sutures with deep surgeon relationships',
      'PE-backed (KKR/Apax) with strong balance sheet for acquisitive growth',
      'Comprehensive surgical consumables portfolio from sutures to staplers'
    ],
    weaknesses: [
      'Relatively new standalone brand identity (post-2016 carve-out)',
      'Heavy reliance on Indian hospital market with limited direct export channels'
    ],
    keyProducts: [
      'Absorbable & Non-Absorbable Surgical Sutures',
      'Endo-Surgical Stapling Devices',
      'Advanced Wound Care Dressings',
      'Arthroscopy Implants & Instruments'
    ],
    exportRevenue: 18,
    rdSpend: 6,
    listed: false,
    stockTicker: null,
    website: 'https://www.healthiummedtech.com',
    recentNews: [
      { date: '2025-04', headline: 'Healthium Medtech acquires European wound care company to expand international footprint' },
      { date: '2024-06', headline: 'Launches India\'s first barbed knotless suture for minimally invasive surgery' }
    ]
  },

  // ─────────────────────────────────────────────
  // 9. Agappe Diagnostics
  // ─────────────────────────────────────────────
  {
    id: 'agappe',
    name: 'Agappe Diagnostics',
    founded: 2005,
    headquarters: 'Kochi, Kerala',
    type: 'Private',
    revenue2025: 60,
    revenue2024: 50,
    revenue2023: 42,
    employees: 600,
    segments: ['In-Vitro Diagnostics', 'Clinical Chemistry', 'Point-of-Care Testing'],
    marketShare: 0.7,
    description:
      'A Kerala-based in-vitro diagnostics company focused on affordable clinical chemistry analyzers, immunoassay systems, and rapid diagnostic kits. Agappe has built a strong presence in the small-to-mid-size pathology lab segment across India and Southeast Asia.',
    strengths: [
      'Affordable IVD solutions tailored for small and mid-size pathology labs',
      'Strong distribution network across India\'s tier-2 and tier-3 cities',
      'Integrated reagent manufacturing ensuring supply chain control'
    ],
    weaknesses: [
      'Limited presence in high-throughput hospital laboratory segment',
      'Smaller scale constrains ability to invest in advanced molecular diagnostics R&D'
    ],
    keyProducts: [
      'Mispa i3 Clinical Chemistry Analyzer',
      'Mispa CX4 Immunoassay System',
      'Rapid Diagnostic Test Kits (Dengue, Malaria, HbA1c)',
      'Mispa Count X Hematology Analyzer'
    ],
    exportRevenue: 25,
    rdSpend: 7,
    listed: false,
    stockTicker: null,
    website: 'https://www.agappe.com',
    recentNews: [
      { date: '2025-01', headline: 'Agappe Diagnostics launches HbA1c point-of-care testing device for diabetic screening' },
      { date: '2024-05', headline: 'Expands into African markets with distribution partnerships in Kenya and Nigeria' }
    ]
  },

  // ─────────────────────────────────────────────
  // 10. Recorders & Medicare Systems
  // ─────────────────────────────────────────────
  {
    id: 'rms',
    name: 'Recorders & Medicare Systems (RMS)',
    founded: 1985,
    headquarters: 'Chandigarh, Punjab',
    type: 'Private',
    revenue2025: 40,
    revenue2024: 35,
    revenue2023: 30,
    employees: 450,
    segments: ['Cardiology', 'Patient Monitoring', 'Telemedicine'],
    marketShare: 0.5,
    description:
      'One of India\'s early innovators in cardiac diagnostic equipment, RMS designs and manufactures ECG machines, patient monitors, and fetal monitors from its base in Chandigarh. The company has pioneered telemedicine-enabled ECG solutions for rural health outreach programs.',
    strengths: [
      'Pioneering expertise in ECG technology with 35+ years of cardiac diagnostics focus',
      'Telemedicine-enabled devices well-suited for India\'s National Health Mission programs',
      'Affordable pricing with strong government hospital tender track record'
    ],
    weaknesses: [
      'Small scale limits competitiveness against larger domestic and international players',
      'Narrow product focus primarily in cardiology and basic monitoring'
    ],
    keyProducts: [
      'Computerized 12-Lead ECG Systems',
      'Fetal Doppler Monitors',
      'Multi-Parameter Bedside Monitors',
      'Tele-ECG Solutions for Rural Clinics'
    ],
    exportRevenue: 10,
    rdSpend: 6,
    listed: false,
    stockTicker: null,
    website: 'https://www.recordersmedicare.com',
    recentNews: [
      { date: '2025-02', headline: 'RMS deploys 500 tele-ECG units across Uttar Pradesh under Ayushman Bharat mission' },
      { date: '2024-09', headline: 'Launches compact wireless 12-lead ECG with AI-based arrhythmia detection' }
    ]
  },

  // ─────────────────────────────────────────────
  // 11. Allied Medical
  // ─────────────────────────────────────────────
  {
    id: 'alliedmedical',
    name: 'Allied Medical Ltd',
    founded: 1978,
    headquarters: 'Mumbai, Maharashtra',
    type: 'Private',
    revenue2025: 35,
    revenue2024: 30,
    revenue2023: 27,
    employees: 400,
    segments: ['Hospital Furniture', 'Sterilization Equipment', 'Operation Theatre Solutions'],
    marketShare: 0.4,
    description:
      'A Mumbai-based manufacturer of hospital infrastructure equipment including ICU beds, OT tables, sterilizers, and hospital furniture. Allied Medical has been a steady supplier to government hospitals and mid-tier private facilities across India for over four decades.',
    strengths: [
      'Deep expertise in hospital infrastructure with a comprehensive product catalogue',
      'Established relationships with government hospital procurement agencies',
      'Cost-competitive manufacturing base in India'
    ],
    weaknesses: [
      'Operates in a low-margin, commoditised hospital furniture segment',
      'Limited technology differentiation compared to premium European brands'
    ],
    keyProducts: [
      'ICU Beds & Hospital Cots',
      'OT Tables & Surgical Lights',
      'Autoclave Steam Sterilizers',
      'Modular Operation Theatre Systems'
    ],
    exportRevenue: 8,
    rdSpend: 3,
    listed: false,
    stockTicker: null,
    website: 'https://www.alliedmedical.co.in',
    recentNews: [
      { date: '2025-01', headline: 'Allied Medical wins ₹80 Cr contract for modular OT installations in 12 state hospitals' },
      { date: '2024-04', headline: 'Introduces IoT-enabled smart ICU bed with patient vitals integration' }
    ]
  },

  // ─────────────────────────────────────────────
  // 12. Wipro GE Healthcare
  // ─────────────────────────────────────────────
  {
    id: 'wiproge',
    name: 'Wipro GE Healthcare',
    founded: 1990,
    headquarters: 'Bengaluru, Karnataka',
    type: 'Joint Venture',
    revenue2025: 800,
    revenue2024: 720,
    revenue2023: 650,
    employees: 6000,
    segments: ['Medical Imaging', 'Ultrasound', 'Patient Monitoring', 'Healthcare IT'],
    marketShare: 8.5,
    description:
      'A joint venture between Wipro Ltd and GE HealthCare, this is one of the largest medical technology entities operating in India. It manufactures CT scanners, MRI systems, ultrasound machines, and patient monitors, leveraging GE\'s global technology platform with Wipro\'s local manufacturing and distribution capabilities.',
    strengths: [
      'Access to GE HealthCare\'s world-class imaging technology and global IP',
      'Largest installed base of CT and MRI systems in Indian hospitals',
      'Strong local manufacturing in Bangalore with "Made in India" cost advantages'
    ],
    weaknesses: [
      'JV structure can limit independent strategic decision-making and agility',
      'Premium pricing positions it out of reach for many tier-2/3 healthcare facilities'
    ],
    keyProducts: [
      'CT Scanners (Revolution series)',
      'MRI Systems (SIGNA series)',
      'Ultrasound Machines (LOGIQ & Voluson series)',
      'CARESCAPE Patient Monitoring Systems'
    ],
    exportRevenue: 30,
    rdSpend: 10,
    listed: false,
    stockTicker: null,
    website: 'https://www.gehealthcare.in',
    recentNews: [
      { date: '2025-05', headline: 'Wipro GE Healthcare inaugurates expanded Bangalore manufacturing campus for CT systems' },
      { date: '2024-10', headline: 'Launches India-specific affordable 64-slice CT scanner for district hospitals' }
    ]
  },

  // ─────────────────────────────────────────────
  // 13. Sahajanand Medical Technologies (SMT)
  // ─────────────────────────────────────────────
  {
    id: 'smt',
    name: 'Sahajanand Medical Technologies (SMT)',
    founded: 2003,
    headquarters: 'Surat, Gujarat',
    type: 'Private',
    revenue2025: 100,
    revenue2024: 85,
    revenue2023: 72,
    employees: 900,
    segments: ['Cardiovascular Devices', 'Coronary Stents', 'Peripheral Vascular Devices'],
    marketShare: 1.2,
    description:
      'A Surat-based cardiovascular device company that is among India\'s leading manufacturers of coronary stents, balloon catheters, and guidewires. SMT has benefited significantly from the Indian government\'s stent price-cap policy, gaining market share from international incumbents.',
    strengths: [
      'Specialized focus on cardiovascular devices with deep domain expertise',
      'Significant beneficiary of Indian stent price-cap regulation',
      'Competitive cost structure from Gujarat-based manufacturing'
    ],
    weaknesses: [
      'Heavy concentration in coronary stent segment with limited diversification',
      'Brand perception challenges versus global leaders (Abbott, Medtronic) in premium segment'
    ],
    keyProducts: [
      'Supraflex Cruz Drug-Eluting Stents',
      'PTCA Balloon Dilatation Catheters',
      'Coronary Guidewires',
      'Peripheral Self-Expanding Stent Systems'
    ],
    exportRevenue: 22,
    rdSpend: 10,
    listed: false,
    stockTicker: null,
    website: 'https://www.smt.co.in',
    recentNews: [
      { date: '2025-04', headline: 'SMT receives CE Mark for next-generation ultra-thin strut drug-eluting stent' },
      { date: '2024-08', headline: 'Expands peripheral vascular product line with below-the-knee balloon catheter launch' }
    ]
  },

  // ─────────────────────────────────────────────
  // 14. Narayana Health (Device/Innovation Arm)
  // ─────────────────────────────────────────────
  {
    id: 'narayanahealth',
    name: 'Narayana Health',
    founded: 2000,
    headquarters: 'Bengaluru, Karnataka',
    type: 'Public',
    revenue2025: 50,
    revenue2024: 42,
    revenue2023: 35,
    employees: 500,
    segments: ['Low-Cost Cardiac Devices', 'Hospital Technology', 'Digital Health'],
    marketShare: 0.6,
    description:
      'The device innovation and technology arm of Narayana Health, one of India\'s largest hospital chains founded by Dr. Devi Shetty. Focused on developing ultra-low-cost cardiac devices, surgical instruments, and digital health platforms to make advanced healthcare affordable. Known for frugal innovation philosophy.',
    strengths: [
      'Pioneer in frugal medical innovation backed by world-class clinical insight',
      'Access to captive hospital network for rapid clinical validation and deployment',
      'Mission-driven brand identity resonating with India\'s affordable healthcare narrative'
    ],
    weaknesses: [
      'Small standalone device revenue compared to dedicated medtech companies',
      'Limited commercial distribution outside the Narayana Health hospital ecosystem'
    ],
    keyProducts: [
      'Low-Cost Cardiac Valve Prostheses',
      'Affordable Surgical Instrument Kits',
      'Connected Hospital Management Platform',
      'Remote Patient Monitoring Devices'
    ],
    exportRevenue: 5,
    rdSpend: 15,
    listed: true,
    stockTicker: 'NH',
    website: 'https://www.narayanahealth.org',
    recentNews: [
      { date: '2025-03', headline: 'Narayana Health unveils ₹50,000 cardiac valve prosthesis, one-tenth global price' },
      { date: '2024-11', headline: 'Digital health platform reaches 1 million remote patient monitoring sessions' }
    ]
  },

  // ─────────────────────────────────────────────
  // 15. HLL Lifecare
  // ─────────────────────────────────────────────
  {
    id: 'hlllifecare',
    name: 'HLL Lifecare Limited',
    founded: 1966,
    headquarters: 'Thiruvananthapuram, Kerala',
    type: 'Government (PSU)',
    revenue2025: 350,
    revenue2024: 310,
    revenue2023: 280,
    employees: 3200,
    segments: ['Contraceptives', 'Blood Bags', 'Surgical Sutures', 'Pharmaceuticals', 'Procurement Services'],
    marketShare: 3.6,
    description:
      'A Government of India enterprise (under Ministry of Health & Family Welfare), HLL Lifecare is one of the world\'s largest manufacturers of natural rubber latex contraceptives. It has diversified into blood bags, surgical sutures, pharmaceuticals, and serves as a central procurement agency for government health programs.',
    strengths: [
      'Government-backed enterprise with guaranteed public health program demand',
      'World\'s largest condom manufacturer with WHO pre-qualification',
      'Diversified portfolio spanning contraceptives, blood bags, sutures, and pharma'
    ],
    weaknesses: [
      'Bureaucratic decision-making typical of public sector undertakings',
      'Limited presence in high-margin advanced medical technology segments'
    ],
    keyProducts: [
      'Natural Rubber Latex Male Condoms (Moods brand)',
      'Blood Collection & Transfusion Bags',
      'Surgical Sutures & Needles',
      'Pregnancy & Ovulation Test Kits'
    ],
    exportRevenue: 15,
    rdSpend: 4,
    listed: false,
    stockTicker: null,
    website: 'https://www.lifecarehll.com',
    recentNews: [
      { date: '2025-02', headline: 'HLL Lifecare wins UNFPA global tender for 2 billion condom units for 2025-2027' },
      { date: '2024-07', headline: 'Inaugurates new surgical suture manufacturing facility in Manesar, Haryana' }
    ]
  },

  // ─────────────────────────────────────────────
  // 16. SuVitas
  // ─────────────────────────────────────────────
  {
    id: 'suvitas',
    name: 'SuVitas',
    founded: 2015,
    headquarters: 'Hyderabad, Telangana',
    type: 'Private',
    revenue2025: 20,
    revenue2024: 15,
    revenue2023: 10,
    employees: 250,
    segments: ['Transitional Care', 'Hospital Devices', 'Rehabilitation Technology'],
    marketShare: 0.2,
    description:
      'A Hyderabad-based transitional care provider that bridges the gap between acute hospital care and home recovery. SuVitas operates step-down care facilities equipped with medical devices for post-surgical recovery, chronic disease management, and rehabilitation, addressing a largely unorganised segment in Indian healthcare.',
    strengths: [
      'First-mover advantage in India\'s nascent transitional/step-down care segment',
      'Asset-light model combining medical devices with care services',
      'Addresses a critical unmet need — affordable post-acute care — in Indian healthcare'
    ],
    weaknesses: [
      'Very early-stage with small revenue base and limited geographic footprint',
      'Dependent on hospital discharge referral networks for patient pipeline'
    ],
    keyProducts: [
      'Transitional Care ICU-Step-Down Monitoring Kits',
      'Portable Rehabilitation Devices',
      'Remote Patient Monitoring Wearables',
      'Wound Care Management Systems'
    ],
    exportRevenue: 0,
    rdSpend: 10,
    listed: false,
    stockTicker: null,
    website: 'https://www.suvitas.com',
    recentNews: [
      { date: '2025-01', headline: 'SuVitas raises Series B funding to expand transitional care centres to 5 new cities' },
      { date: '2024-06', headline: 'Partners with Apollo Hospitals for post-surgical discharge care program' }
    ]
  }
];
