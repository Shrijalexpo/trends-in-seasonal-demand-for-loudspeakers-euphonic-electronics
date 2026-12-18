# Trends in Seasonal Demand for Loudspeakers and Their Impact on Production Planning: A Case Study of Euphonic Electronics

> **IIT Madras Online BS in Data Science and Applications — Business Data Management (BDM) Capstone Project**  
> **Author:** Shrijal Gupta (`23f2002752`) · **Partner Organisation:** M/s Euphonic Electronics (LUXCO Brand)

---

## Executive Summary

This capstone study investigates seasonal demand patterns, workforce and overtime dynamics, and short-term sales forecasting for **M/s Euphonic Electronics**, an Indian OEM manufacturer of loudspeakers and audio components operating under the **LUXCO** brand (established 1958).

Using **208 cleaned B2B sales invoices** spanning FY 2024–25 and FY 2025–26 (23 observed months; April 2025 missing) and **53 weekly assembly-floor workforce records** (March 2025 – April 2026), the study quantifies demand concentration, labor allocation pressure, and forecast uncertainty to establish a practical production-planning baseline.

| Key Metric | Value | Scope / Note |
| :--- | :--- | :--- |
| **Total Net Sales (ex-GST)** | **₹42,45,893** (₹42.46 L) | 208 cleaned invoices across 23 observed months |
| **Aggregate Recorded Volume** | **194,668 units** | 111 invoices (FY 24–25) · 97 invoices (FY 25–26) |
| **Mean Monthly Net Sales** | **₹1,84,604** (SD ₹41,355) | Median ₹1,84,429 · Range ₹94,422 – ₹2,49,334 |
| **Selected-Month Quantity Uplift** | **+24.08%** (FY 24–25) · **+29.83%** (FY 25–26) | March, October & November vs. other months |
| **Top-3 Customer Concentration** | **64.28%** of net sales | Customer AP (38.18%), Customer SS (14.22%), Customer SE (11.88%) |
| **Assembly Workforce & Overtime** | **10,404 hrs** attendance · **159.72 hrs** overtime | 53 weeks · 9 workers · Peak Nov 2025 (24.35 hrs) |
| **Sales vs. Overtime Association** | **r = +0.488** (R² = 0.239) | 11 synchronized months (May 2025 – Mar 2026) |
| **FY 2026–27 Forecast Range** | **₹21.79 L – ₹23.06 L** | Linear Trend (₹21.79 L), SES (₹21.92 L), 4-Mo MA (₹23.06 L) |

---

## Analytical Pipeline

```mermaid
flowchart LR
    A[Primary Data Collection<br/>Invoices · Attendance · Interviews] --> B[Data Cleaning & Audit<br/>208 Invoices · 6 Dupes Removed<br/>2 Date Fixes · Apr-25 Flagged]
    B --> C[PS1: Seasonality &<br/>Customer Concentration]
    B --> D[PS2: Attendance &<br/>Overtime Allocation]
    B --> E[PS3: Sales Forecasting<br/>SES · 4-Mo MA · Linear Trend]
    C --> F[Strategic Production &<br/>Data Governance Roadmap]
    D --> F
    E --> F

    classDef primary fill:#dbeafe,stroke:#1e40af,stroke-width:2px,color:#1e3a8a
    classDef process fill:#dcfce7,stroke:#15803d,stroke-width:2px,color:#14532d
    classDef output fill:#fef3c7,stroke:#b45309,stroke-width:2px,color:#78350f
    class A,B primary
    class C,D,E process
    class F output
```

---

## Repository Structure

```text
.
├── README.md                                  # Project overview & quick navigation
├── docs/                                      # Wiki-style GitHub Pages site (publish from /docs)
│   ├── index.html                             # Interactive wiki portal with charts, Mermaid & video
│   ├── styles.css                             # Light/dark wiki styling
│   ├── app.js                                 # Search, navigation, interactive charts & Mermaid
│   ├── files/                                 # Served PDFs & Excel workbooks for Pages
│   ├── media/                                 # VN-edited field interaction video (720p MP4, 59 MB)
│   │   └── euphonic-electronics-owner-interaction.mp4
│   └── .nojekyll                              # Direct static serving on GitHub Pages
├── reports/                                   # Official IIT Madras BDM capstone submissions
│   ├── 01-proposal-report.pdf                 # Proposal Report (7 pages)
│   ├── 02-mid-term-report.pdf                 # Mid-Term Report (13 pages)
│   ├── 03-end-term-report.pdf                 # End-Term Final Report (22 pages)
│   └── 04-final-presentation.pdf              # Final Presentation Deck (10 slides)
├── data/                                      # Anonymized Excel analysis workbooks (raw/cleaned invoices removed)
│   ├── bdm-analysis-workbook.xlsx             # Anonymized seasonality, customer & forecast analysis (12 sheets)
│   └── bdm-end-term-analysis.xlsx             # Anonymized workforce, overtime & forecast validation (15 sheets)
└── wiki/                                      # Standalone Markdown pages (ready for GitHub Wiki tab)
    ├── Home.md
    ├── 01-Data-and-Methodology.md
    ├── 02-Findings-PS1-PS2-PS3.md
    └── 03-Recommendations.md
```

---

## Key Deliverables

- **Wiki-Style Project Portal (GitHub Pages):** [`docs/index.html`](./docs/index.html)
- **Proposal Report:** [`reports/01-proposal-report.pdf`](./reports/01-proposal-report.pdf)
- **Mid-Term Report:** [`reports/02-mid-term-report.pdf`](./reports/02-mid-term-report.pdf)
- **End-Term Final Report:** [`reports/03-end-term-report.pdf`](./reports/03-end-term-report.pdf)
- **Final Presentation:** [`reports/04-final-presentation.pdf`](./reports/04-final-presentation.pdf)
- **Excel Analysis Workbooks:** [`data/bdm-analysis-workbook.xlsx`](./data/bdm-analysis-workbook.xlsx) · [`data/bdm-end-term-analysis.xlsx`](./data/bdm-end-term-analysis.xlsx)
- **Business Owner Interaction Video (VN-Edited):** [`docs/media/euphonic-electronics-owner-interaction.mp4`](./docs/media/euphonic-electronics-owner-interaction.mp4)

---

## Forecast Validation Summary (Oct 2025 – Mar 2026 Holdout)

| Model | MAE (₹) | RMSE (₹) | MAPE | Mean Bias (₹) | FY 2026–27 Forecast |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Simple Exponential Smoothing (α = 0.10)** | 35,102 | **38,826** | 20.84% | +3,802 | ₹21,92,312 |
| **Four-Month Moving Average** | **35,081** | 42,156 | **20.80%** | +2,781 | ₹23,05,587 |
| **Linear Trend Projection** | 36,419 | 40,792 | 21.56% | +4,530 | ₹21,79,447 |

---

## Data Privacy & Anonymization

To protect the commercial confidentiality of B2B clients and the privacy of assembly-floor employees—and to prevent individual customer accounts from being indexed by search engines—the public repository has been sanitized as follows:

- **Morphed Entity Names:** All B2B customer names (e.g., `Customer AP`, `Customer SS`, `Customer SE`, etc.) and assembly worker names (`Worker PR`, `Worker MM`, `Worker SS`, etc.) have been replaced with consistent anonymized initials codes across the `README.md`, `wiki/` pages, GitHub Pages site (`docs/`), and both Excel workbooks.
- **Invoice-Level Data Removed:** Raw and cleaned invoice-level sheets (`Dataset fy 24-25`, `Dataset fy 25-26`, `Cleaned Data`, and `Cleaned Invoices`) have been completely deleted from the published Excel workbooks; only aggregated analysis, seasonality, workforce, and forecasting sheets are retained.
- **Official Academic PDFs:** Original IIT Madras capstone PDF reports and slides in `reports/` are preserved as submitted for academic record.

## Academic Integrity

This repository documents original primary field research conducted for the **IIT Madras Online BS Degree Program (Business Data Management Capstone)** with the cooperation of M/s Euphonic Electronics.

---

## License & Copyright

**Copyright © 2026 Shrijal Gupta. All Rights Reserved.**

This repository is made public strictly for portfolio showcase and academic review. No part of this repository—including reports, slides, Excel workbooks, code, wiki pages, GitHub Pages content, charts, or the field interaction video—may be copied, reproduced, modified, redistributed, submitted as academic coursework, scraped, or used for AI/ML training without prior written permission from the author. See [`LICENSE`](./LICENSE) for full terms.
