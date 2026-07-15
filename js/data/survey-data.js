/**
 * Survey Data for India MedTech CDD Platform
 * Hospital MedTech Procurement Decision-Making Survey
 * 247 responses generated deterministically via seeded PRNG
 */

window.AppData = window.AppData || {};

window.AppData.surveyData = {

  // ─── METADATA ────────────────────────────────────────────────────────
  metadata: {
    title: 'Hospital MedTech Procurement Decision-Making Survey',
    totalResponses: 247,
    dateRange: 'Q1 2025 - Q2 2025',
    methodology: 'Online survey distributed to hospital procurement heads and biomedical engineers across India',
    segments: ['Tier-1 Hospitals', 'Tier-2 Hospitals', 'Government Hospitals', 'Private Chains']
  },

  // ─── QUESTIONS ───────────────────────────────────────────────────────
  questions: [
    {
      id: 'Q1',
      text: 'What is the primary factor influencing your medical device procurement decisions?',
      type: 'single-choice',
      options: ['Price/Cost', 'Quality/Reliability', 'Brand Reputation', 'After-Sales Service', 'Regulatory Compliance', 'Innovative Features']
    },
    {
      id: 'Q2',
      text: 'What is your hospital\'s annual medical device procurement budget (USD)?',
      type: 'single-choice',
      options: ['< $100,000', '$100,000 - $500,000', '$500,000 - $1,000,000', '$1,000,000 - $5,000,000', '> $5,000,000']
    },
    {
      id: 'Q3',
      text: 'What percentage of your medical devices are domestically manufactured?',
      type: 'single-choice',
      options: ['< 10%', '10-25%', '25-50%', '50-75%', '> 75%']
    },
    {
      id: 'Q4',
      text: 'How willing are you to switch from imported to domestically manufactured devices?',
      type: 'single-choice',
      options: ['Very Willing', 'Somewhat Willing', 'Neutral', 'Somewhat Unwilling', 'Very Unwilling']
    },
    {
      id: 'Q5',
      text: 'Which medical device categories do you plan to increase investment in over the next 2 years?',
      type: 'multi-choice',
      options: ['Diagnostics & Imaging', 'Patient Monitoring', 'Surgical Instruments', 'Orthopedic Implants', 'Digital Health/Telemedicine', 'Consumables']
    },
    {
      id: 'Q6',
      text: 'What is the biggest barrier to adopting domestically manufactured medical devices?',
      type: 'single-choice',
      options: ['Quality Concerns', 'Limited Product Range', 'Lack of Clinical Evidence', 'Poor After-Sales Support', 'Physician Preference for Imported', 'Regulatory Uncertainty']
    },
    {
      id: 'Q7',
      text: 'Are you aware of the government\'s PLI (Production Linked Incentive) scheme for medical devices?',
      type: 'single-choice',
      options: ['Yes, very aware', 'Somewhat aware', 'Heard of it but don\'t know details', 'Not aware']
    },
    {
      id: 'Q8',
      text: 'Rate your satisfaction with current domestic medical device suppliers (1-5)',
      type: 'rating',
      options: ['1 - Very Dissatisfied', '2 - Dissatisfied', '3 - Neutral', '4 - Satisfied', '5 - Very Satisfied']
    },
    {
      id: 'Q9',
      text: 'How has your digital health technology adoption changed post-COVID?',
      type: 'single-choice',
      options: ['Significantly Increased', 'Moderately Increased', 'No Change', 'Decreased']
    },
    {
      id: 'Q10',
      text: 'What is your primary procurement channel for medical devices?',
      type: 'single-choice',
      options: ['Direct from Manufacturer', 'National Distributors', 'GeM Portal (Government)', 'Hospital Group Central Procurement', 'Online B2B Platforms']
    },
    {
      id: 'Q11',
      text: 'What is the average replacement cycle for major medical equipment at your facility?',
      type: 'single-choice',
      options: ['3-5 years', '5-7 years', '7-10 years', '10-15 years', '> 15 years']
    },
    {
      id: 'Q12',
      text: 'Which factors would most encourage you to purchase more domestically manufactured devices?',
      type: 'multi-choice',
      options: ['Lower Pricing', 'Better Quality Certifications', 'Government Mandates', 'Improved After-Sales Service', 'Clinical Evidence/Studies', 'Peer Hospital Recommendations']
    }
  ],

  // ─── RESPONSES (generated deterministically) ─────────────────────────
  responses: (function() {
    'use strict';

    // ── Seeded PRNG: Mulberry32 ──────────────────────────────────────
    function mulberry32(a) {
      return function() {
        var t = a += 0x6D2B79F5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }
    var rand = mulberry32(42);

    // ── Helpers ──────────────────────────────────────────────────────
    function weightedChoice(options, weights) {
      var total = weights.reduce(function(a, b) { return a + b; }, 0);
      var r = rand() * total;
      for (var i = 0; i < options.length; i++) {
        r -= weights[i];
        if (r <= 0) return options[i];
      }
      return options[options.length - 1];
    }

    function randomInt(min, max) {
      return Math.floor(rand() * (max - min + 1)) + min;
    }

    function pickMultiple(options, minPick, maxPick, weights) {
      var count = randomInt(minPick, maxPick);
      var available = options.slice();
      var availWeights = weights.slice();
      var chosen = [];
      for (var c = 0; c < count && available.length > 0; c++) {
        var idx = weightedChoiceIndex(availWeights);
        chosen.push(available[idx]);
        available.splice(idx, 1);
        availWeights.splice(idx, 1);
      }
      return chosen;
    }

    function weightedChoiceIndex(weights) {
      var total = weights.reduce(function(a, b) { return a + b; }, 0);
      var r = rand() * total;
      for (var i = 0; i < weights.length; i++) {
        r -= weights[i];
        if (r <= 0) return i;
      }
      return weights.length - 1;
    }

    // ── City / Region Data ───────────────────────────────────────────
    var regionCities = {
      'North': ['Delhi', 'Chandigarh', 'Lucknow', 'Jaipur', 'Dehradun'],
      'South': ['Chennai', 'Bangalore', 'Hyderabad', 'Kochi', 'Coimbatore'],
      'West':  ['Mumbai', 'Pune', 'Ahmedabad', 'Surat', 'Nagpur'],
      'East':  ['Kolkata', 'Bhubaneswar', 'Patna', 'Guwahati', 'Ranchi']
    };
    var regions = ['North', 'South', 'West', 'East'];

    // Tier-1 cities (first 2-3 in each region)
    var tier1Cities = [
      'Delhi', 'Chandigarh',
      'Chennai', 'Bangalore', 'Hyderabad',
      'Mumbai', 'Pune', 'Ahmedabad',
      'Kolkata'
    ];

    // ── Generate 247 Responses ───────────────────────────────────────
    var responses = [];

    for (var i = 1; i <= 247; i++) {

      // ── Respondent Profile ────────────────────────────────────────
      var hospitalType = weightedChoice(
        ['Private Chain', 'Government', 'Trust/NGO', 'Standalone Private'],
        [35, 30, 15, 20]
      );

      var region = weightedChoice(regions, [28, 30, 25, 17]);
      var citiesInRegion = regionCities[region];

      // Tier-1 cities get higher weight for first entries
      var cityWeights;
      if (citiesInRegion.length === 5) {
        cityWeights = [35, 25, 20, 12, 8];
      } else {
        cityWeights = [30, 25, 20, 15, 10];
      }
      var city = weightedChoice(citiesInRegion, cityWeights);
      var isTier1 = tier1Cities.indexOf(city) !== -1;
      var tier = isTier1 ? 'Tier-1' : 'Tier-2';

      // ── Bed Count (realistic per segment) ─────────────────────────
      var bedCount;
      if (isTier1 && hospitalType === 'Private Chain') {
        bedCount = randomInt(300, 1000);
      } else if (isTier1 && hospitalType === 'Government') {
        bedCount = randomInt(500, 2000);
      } else if (hospitalType === 'Standalone Private') {
        bedCount = randomInt(20, 150);
      } else if (!isTier1) {
        bedCount = randomInt(50, 300);
      } else if (hospitalType === 'Trust/NGO') {
        bedCount = randomInt(75, 400);
      } else {
        bedCount = randomInt(100, 500);
      }

      // ── Annual Device Budget (USD, realistic) ─────────────────────
      var budget;
      if (isTier1 && hospitalType === 'Private Chain') {
        budget = randomInt(1000000, 8000000);
      } else if (isTier1 && hospitalType === 'Government') {
        budget = randomInt(500000, 3000000);
      } else if (hospitalType === 'Standalone Private') {
        budget = randomInt(50000, 300000);
      } else if (!isTier1) {
        budget = randomInt(100000, 800000);
      } else if (hospitalType === 'Trust/NGO') {
        budget = randomInt(150000, 600000);
      } else {
        budget = randomInt(200000, 1200000);
      }
      // Round to nearest 10K
      budget = Math.round(budget / 10000) * 10000;

      // ── Answer Generation (pattern-encoded) ───────────────────────
      var answers = {};
      var isGovt = hospitalType === 'Government';
      var isPrivateChain = hospitalType === 'Private Chain';
      var isTrustNGO = hospitalType === 'Trust/NGO';
      var isStandalone = hospitalType === 'Standalone Private';

      // ── Q1: Primary procurement factor ────────────────────────────
      // Pattern: Govt → Price/Cost (60%), Private Chain → Quality (55%)
      if (isGovt) {
        answers.Q1 = weightedChoice(
          ['Price/Cost', 'Quality/Reliability', 'Brand Reputation', 'After-Sales Service', 'Regulatory Compliance', 'Innovative Features'],
          [60, 15, 5, 8, 10, 2]
        );
      } else if (isPrivateChain) {
        answers.Q1 = weightedChoice(
          ['Price/Cost', 'Quality/Reliability', 'Brand Reputation', 'After-Sales Service', 'Regulatory Compliance', 'Innovative Features'],
          [10, 55, 12, 10, 5, 8]
        );
      } else if (isTrustNGO) {
        answers.Q1 = weightedChoice(
          ['Price/Cost', 'Quality/Reliability', 'Brand Reputation', 'After-Sales Service', 'Regulatory Compliance', 'Innovative Features'],
          [45, 25, 5, 12, 8, 5]
        );
      } else {
        answers.Q1 = weightedChoice(
          ['Price/Cost', 'Quality/Reliability', 'Brand Reputation', 'After-Sales Service', 'Regulatory Compliance', 'Innovative Features'],
          [25, 35, 15, 12, 8, 5]
        );
      }

      // ── Q2: Annual budget range ───────────────────────────────────
      // Pattern: Tier-1 → higher budgets
      if (isTier1 && isPrivateChain) {
        answers.Q2 = weightedChoice(
          ['< $100,000', '$100,000 - $500,000', '$500,000 - $1,000,000', '$1,000,000 - $5,000,000', '> $5,000,000'],
          [2, 8, 15, 45, 30]
        );
      } else if (isTier1 && isGovt) {
        answers.Q2 = weightedChoice(
          ['< $100,000', '$100,000 - $500,000', '$500,000 - $1,000,000', '$1,000,000 - $5,000,000', '> $5,000,000'],
          [5, 15, 35, 35, 10]
        );
      } else if (!isTier1) {
        answers.Q2 = weightedChoice(
          ['< $100,000', '$100,000 - $500,000', '$500,000 - $1,000,000', '$1,000,000 - $5,000,000', '> $5,000,000'],
          [25, 40, 20, 12, 3]
        );
      } else {
        answers.Q2 = weightedChoice(
          ['< $100,000', '$100,000 - $500,000', '$500,000 - $1,000,000', '$1,000,000 - $5,000,000', '> $5,000,000'],
          [10, 30, 30, 22, 8]
        );
      }

      // ── Q3: Percentage domestically manufactured ──────────────────
      // Pattern: Govt hospitals higher domestic %, private chains lower
      if (isGovt) {
        answers.Q3 = weightedChoice(
          ['< 10%', '10-25%', '25-50%', '50-75%', '> 75%'],
          [5, 10, 25, 40, 20]
        );
      } else if (isPrivateChain) {
        answers.Q3 = weightedChoice(
          ['< 10%', '10-25%', '25-50%', '50-75%', '> 75%'],
          [20, 35, 28, 12, 5]
        );
      } else if (isTrustNGO) {
        answers.Q3 = weightedChoice(
          ['< 10%', '10-25%', '25-50%', '50-75%', '> 75%'],
          [8, 15, 30, 32, 15]
        );
      } else {
        answers.Q3 = weightedChoice(
          ['< 10%', '10-25%', '25-50%', '50-75%', '> 75%'],
          [15, 28, 30, 18, 9]
        );
      }

      // ── Q4: Willingness to switch to domestic ─────────────────────
      // Pattern: Govt → more willing, Private chains → less willing
      if (isGovt) {
        answers.Q4 = weightedChoice(
          ['Very Willing', 'Somewhat Willing', 'Neutral', 'Somewhat Unwilling', 'Very Unwilling'],
          [40, 30, 15, 10, 5]
        );
      } else if (isPrivateChain) {
        answers.Q4 = weightedChoice(
          ['Very Willing', 'Somewhat Willing', 'Neutral', 'Somewhat Unwilling', 'Very Unwilling'],
          [8, 18, 25, 30, 19]
        );
      } else if (isTrustNGO) {
        answers.Q4 = weightedChoice(
          ['Very Willing', 'Somewhat Willing', 'Neutral', 'Somewhat Unwilling', 'Very Unwilling'],
          [30, 35, 20, 10, 5]
        );
      } else {
        answers.Q4 = weightedChoice(
          ['Very Willing', 'Somewhat Willing', 'Neutral', 'Somewhat Unwilling', 'Very Unwilling'],
          [15, 25, 30, 20, 10]
        );
      }

      // ── Q5: Investment categories (multi-choice, 2-4 picks) ───────
      // Pattern: Private chains → Digital Health heavy; Govt → Consumables, Diagnostics
      var q5Weights;
      if (isPrivateChain) {
        q5Weights = [25, 18, 15, 12, 40, 10]; // Digital Health/Telemedicine weighted high
      } else if (isGovt) {
        q5Weights = [35, 20, 15, 10, 12, 30]; // Diagnostics & Consumables weighted high
      } else if (isTrustNGO) {
        q5Weights = [28, 22, 12, 8, 18, 25];
      } else {
        q5Weights = [25, 20, 18, 15, 22, 15];
      }
      answers.Q5 = pickMultiple(
        ['Diagnostics & Imaging', 'Patient Monitoring', 'Surgical Instruments', 'Orthopedic Implants', 'Digital Health/Telemedicine', 'Consumables'],
        2, 4, q5Weights
      );

      // ── Q6: Biggest barrier to domestic adoption ──────────────────
      if (isPrivateChain) {
        answers.Q6 = weightedChoice(
          ['Quality Concerns', 'Limited Product Range', 'Lack of Clinical Evidence', 'Poor After-Sales Support', 'Physician Preference for Imported', 'Regulatory Uncertainty'],
          [30, 15, 18, 8, 22, 7]
        );
      } else if (isGovt) {
        answers.Q6 = weightedChoice(
          ['Quality Concerns', 'Limited Product Range', 'Lack of Clinical Evidence', 'Poor After-Sales Support', 'Physician Preference for Imported', 'Regulatory Uncertainty'],
          [18, 22, 12, 25, 8, 15]
        );
      } else if (isTrustNGO) {
        answers.Q6 = weightedChoice(
          ['Quality Concerns', 'Limited Product Range', 'Lack of Clinical Evidence', 'Poor After-Sales Support', 'Physician Preference for Imported', 'Regulatory Uncertainty'],
          [22, 20, 15, 20, 10, 13]
        );
      } else {
        answers.Q6 = weightedChoice(
          ['Quality Concerns', 'Limited Product Range', 'Lack of Clinical Evidence', 'Poor After-Sales Support', 'Physician Preference for Imported', 'Regulatory Uncertainty'],
          [25, 18, 16, 15, 14, 12]
        );
      }

      // ── Q7: PLI scheme awareness ──────────────────────────────────
      // Pattern: Govt hospitals → higher awareness
      if (isGovt) {
        answers.Q7 = weightedChoice(
          ['Yes, very aware', 'Somewhat aware', 'Heard of it but don\'t know details', 'Not aware'],
          [45, 30, 18, 7]
        );
      } else if (isPrivateChain) {
        answers.Q7 = weightedChoice(
          ['Yes, very aware', 'Somewhat aware', 'Heard of it but don\'t know details', 'Not aware'],
          [20, 30, 30, 20]
        );
      } else if (isTrustNGO) {
        answers.Q7 = weightedChoice(
          ['Yes, very aware', 'Somewhat aware', 'Heard of it but don\'t know details', 'Not aware'],
          [25, 35, 25, 15]
        );
      } else {
        answers.Q7 = weightedChoice(
          ['Yes, very aware', 'Somewhat aware', 'Heard of it but don\'t know details', 'Not aware'],
          [12, 25, 35, 28]
        );
      }

      // ── Q8: Supplier satisfaction rating ──────────────────────────
      if (isGovt) {
        answers.Q8 = weightedChoice(
          ['1 - Very Dissatisfied', '2 - Dissatisfied', '3 - Neutral', '4 - Satisfied', '5 - Very Satisfied'],
          [8, 15, 35, 30, 12]
        );
      } else if (isPrivateChain) {
        answers.Q8 = weightedChoice(
          ['1 - Very Dissatisfied', '2 - Dissatisfied', '3 - Neutral', '4 - Satisfied', '5 - Very Satisfied'],
          [12, 22, 30, 25, 11]
        );
      } else if (isTrustNGO) {
        answers.Q8 = weightedChoice(
          ['1 - Very Dissatisfied', '2 - Dissatisfied', '3 - Neutral', '4 - Satisfied', '5 - Very Satisfied'],
          [5, 12, 28, 38, 17]
        );
      } else {
        answers.Q8 = weightedChoice(
          ['1 - Very Dissatisfied', '2 - Dissatisfied', '3 - Neutral', '4 - Satisfied', '5 - Very Satisfied'],
          [10, 18, 32, 28, 12]
        );
      }

      // ── Q9: Post-COVID digital health adoption ────────────────────
      // Pattern: Tier-1 private → Significantly Increased
      if (isTier1 && isPrivateChain) {
        answers.Q9 = weightedChoice(
          ['Significantly Increased', 'Moderately Increased', 'No Change', 'Decreased'],
          [55, 30, 12, 3]
        );
      } else if (isTier1 && isGovt) {
        answers.Q9 = weightedChoice(
          ['Significantly Increased', 'Moderately Increased', 'No Change', 'Decreased'],
          [30, 40, 22, 8]
        );
      } else if (!isTier1) {
        answers.Q9 = weightedChoice(
          ['Significantly Increased', 'Moderately Increased', 'No Change', 'Decreased'],
          [15, 35, 38, 12]
        );
      } else {
        answers.Q9 = weightedChoice(
          ['Significantly Increased', 'Moderately Increased', 'No Change', 'Decreased'],
          [25, 38, 28, 9]
        );
      }

      // ── Q10: Primary procurement channel ──────────────────────────
      // Pattern: Govt → GeM Portal, Private → Direct/Distributors
      if (isGovt) {
        answers.Q10 = weightedChoice(
          ['Direct from Manufacturer', 'National Distributors', 'GeM Portal (Government)', 'Hospital Group Central Procurement', 'Online B2B Platforms'],
          [10, 12, 55, 5, 18]
        );
      } else if (isPrivateChain) {
        answers.Q10 = weightedChoice(
          ['Direct from Manufacturer', 'National Distributors', 'GeM Portal (Government)', 'Hospital Group Central Procurement', 'Online B2B Platforms'],
          [30, 25, 3, 35, 7]
        );
      } else if (isTrustNGO) {
        answers.Q10 = weightedChoice(
          ['Direct from Manufacturer', 'National Distributors', 'GeM Portal (Government)', 'Hospital Group Central Procurement', 'Online B2B Platforms'],
          [20, 35, 15, 10, 20]
        );
      } else {
        answers.Q10 = weightedChoice(
          ['Direct from Manufacturer', 'National Distributors', 'GeM Portal (Government)', 'Hospital Group Central Procurement', 'Online B2B Platforms'],
          [28, 38, 5, 8, 21]
        );
      }

      // ── Q11: Replacement cycle ────────────────────────────────────
      // Pattern: Govt → longer cycles (10-15, >15); Private → shorter (5-7)
      if (isGovt) {
        answers.Q11 = weightedChoice(
          ['3-5 years', '5-7 years', '7-10 years', '10-15 years', '> 15 years'],
          [3, 10, 22, 40, 25]
        );
      } else if (isPrivateChain) {
        answers.Q11 = weightedChoice(
          ['3-5 years', '5-7 years', '7-10 years', '10-15 years', '> 15 years'],
          [15, 40, 30, 12, 3]
        );
      } else if (isTrustNGO) {
        answers.Q11 = weightedChoice(
          ['3-5 years', '5-7 years', '7-10 years', '10-15 years', '> 15 years'],
          [5, 18, 35, 30, 12]
        );
      } else {
        answers.Q11 = weightedChoice(
          ['3-5 years', '5-7 years', '7-10 years', '10-15 years', '> 15 years'],
          [10, 30, 32, 20, 8]
        );
      }

      // ── Q12: Encouragement factors (multi-choice, 2-4 picks) ──────
      var q12Weights;
      if (isGovt) {
        q12Weights = [35, 20, 30, 15, 12, 8]; // Lower Pricing + Govt Mandates
      } else if (isPrivateChain) {
        q12Weights = [15, 35, 8, 20, 30, 18]; // Better Quality Certs + Clinical Evidence
      } else if (isTrustNGO) {
        q12Weights = [30, 22, 18, 18, 15, 12];
      } else {
        q12Weights = [25, 25, 12, 20, 18, 15];
      }
      answers.Q12 = pickMultiple(
        ['Lower Pricing', 'Better Quality Certifications', 'Government Mandates', 'Improved After-Sales Service', 'Clinical Evidence/Studies', 'Peer Hospital Recommendations'],
        2, 4, q12Weights
      );

      // ── Assemble Response ─────────────────────────────────────────
      responses.push({
        id: i,
        hospitalType: hospitalType,
        tier: tier,
        city: city,
        region: region,
        bedCount: bedCount,
        annualDeviceBudget: budget,
        answers: answers
      });
    }

    return responses;
  })()

};
