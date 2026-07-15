# 🎯 India MedTech Commercial Due Diligence (CDD) Simulator

> A premium, interactive consulting toolkit and market intelligence simulator designed for strategy case work in the Indian Medical Technology (MedTech) sector. Tailored directly to the operational workflows of the **L.E.K. Capability Network (LCN) Analyst** role.

## 🔗 Live Demo & Features
This full-stack interactive client-side application simulates the quantitative and qualitative workflow of an LCN strategy team validating investment theses, mapping competitors, sourcing clinical advisors, and analyzing hospital purchase behavior.

### 🌟 Mapped to L.E.K. Consulting Analyst Responsibilities
Every module in this platform is built to demonstrate direct competency in core consulting analyst skill sets:

| LCN Analyst JD Responsibility | Platform Module / Implementation |
|:---|:---|
| **Market Sizing & Growth Projections** | **Market Sizing Engine**: Dual-method bottom-up & top-down interactive model calculators with slider-adjusted parameters and sensitivity tables. |
| **Industry Profiling & Benchmarking** | **Competitive Landscape**: Financial benchmarking of 15+ real Indian players (Trivitron, Poly Medicure, Meril, Healthium, etc.) with market share bubble maps and radar comparisons. |
| **Proving/Disproving Case Hypotheses** | **Hypothesis Testing Engine**: Validation framework audit trail linking public reports, official guidelines, and expert sentiment to claim confidence ratings. |
| **KOL Sourcing & Sourcing Campaigns** | **Expert Sourcing Module**: Sourcing pipeline manager with LinkedIn-style discovery, relevance scoring, and custom clinical expert solicitation generators. |
| **Coding & Analyzing Surveys** | **Survey Analyzer**: Statistical analytics panel digesting a 247-respondent hospital survey with **Chi-Square Tests of Independence** (real p-value calculations). |
| **Fact-Base Curation** | **Fact Base Central Repository**: Drag-and-drop research evidence repository organized by source credibility level and case theme. |
| **Executive Reports & Deliverables** | **Export Center**: Direct compilation into fully formatted multi-sheet Excel models (`.xlsx`) and executive-styled landscape PDF slide decks (`.pdf`). |

---

## 🛠️ Technical Stack & Frameworks
- **Frontend Core**: Vanilla HTML5, CSS3 Grid/Flexbox Layouts (Custom dark glassmorphism system).
- **Interactive Visualizations**: Chart.js (Dark-themed custom radial, radar, stacked, line, and bubble chart implementations).
- **Excel Compiler**: SheetJS (XLSX.js) for clean JSON-to-workbook generation.
- **PDF/Slide Renderer**: jsPDF & html2canvas for compiling landscape PDF summaries.
- **Statistical Computation**: Native Javascript Chi-Square Distribution CDF & Wilson-Hilferty transformation routines.

---

## 🚀 Getting Started & Local Run
Since the platform is built strictly client-side for rapid deployment and review, it runs directly in any browser with **zero dependencies or server setups required**.

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/<your-username>/india-medtech-cdd-platform.git
   cd india-medtech-cdd-platform
   ```
2. **Open index.html**:
   Double-click `index.html` to run in Google Chrome, Safari, or Microsoft Edge, or serve it locally:
   ```bash
   python3 -m http.server 8000
   ```
   *Then visit `http://localhost:8000` in your web browser.*

---

## 📋 Data Sources & Reference Materials
All pre-loaded figures represent realistic approximations gathered from public reports and official filings, including:
- **India Brand Equity Foundation (IBEF)**: Medical Devices Sector Profiles 2025.
- **Ministry of Health and Family Welfare (MoHFW)**: Production Linked Incentive (PLI) budget notifications.
- **World Health Organization (WHO)**: India healthcare infrastructure indicators.
- **BSE/NSE Public Company Filings**: Corporate revenues and R&D budgets (Poly Medicure, Trivitron Healthcare).
- **Association of Indian Medical Device Industry (AiMeD)**: Import dependency analyses.

---

## 📝 About the Author
Built by **Rahul R** — B.Sc. Computer Science & Mathematics candidate (CHRIST University). Designed to showcase analytical rigor, statistical hypothesis testing, and database-to-insight synthesis capabilities required in elite management consulting support networks.
