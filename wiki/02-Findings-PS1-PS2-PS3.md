# Findings: PS1, PS2 & PS3

## PS1 · Seasonal Sales & Customer Concentration
- **Monthly Net Sales:** Mean ₹1,84,604 · Median ₹1,84,429 · SD ₹41,355 · Range ₹94,422 (May 2025) to ₹2,49,334 (Mar 2025).
- **Seasonal Quantity Uplift (Mar / Oct / Nov):**
  - FY 2024–25: 10,508 mean units vs. 8,469 in other months (**+24.08%**)
  - FY 2025–26: 9,488 mean units vs. 7,308 in other months (**+29.83%**)
- **Top Customers (64.28% in Top 3 — anonymized):**
  1. Customer AP (Haridwar) — ₹16,21,285 (**38.18%**, 50 invoices)
  2. Customer SS (Pune) — ₹6,03,669 (**14.22%**, 28 invoices)
  3. Customer SE — ₹5,04,450 (**11.88%**, 21 invoices)
- **Top Cities:** Haridwar (38.18%), Pune (26.48%), Mumbai (11.19%), Chennai (10.62%).

## PS2 · Workforce Attendance & Overtime
- **Attendance:** 1,300.5 worker-days (**10,404 attendance-implied hours**) plus 17 additional worker-days (136 hrs) beyond the 6-day workweek.
- **Overtime Distribution (159.72 numeric hours):** Concentrated among Worker PR (47.78 hrs, 29.9%), Worker MM (42.23 hrs, 26.4%), and Worker SS (40.27 hrs, 25.2%) — **81.5% across 3 workers**.
- **Peak Months:** November 2025 (24.35 hrs), October 2025 (19.28 hrs), February 2026 (17.38 hrs).
- **Sales–Overtime Association (11 months):** Pearson `r = +0.488`, `R² = 0.239`, descriptive slope `₹3,693/hr` (moderate positive association; not causal or a wage rate).

## PS3 · Forecasting Validation & FY 2026–27 Scenarios
| Model | Holdout MAE (₹) | Holdout RMSE (₹) | Holdout MAPE | Mean Bias (₹) | FY 2026–27 Total |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Simple Exponential Smoothing (α = 0.10) | 35,102 | 38,826 | 20.84% | +3,802 | ₹21,92,312 |
| Four-Month Moving Average | 35,081 | 42,156 | 20.80% | +2,781 | ₹23,05,587 |
| Linear Trend Projection | 36,419 | 40,792 | 21.56% | +4,530 | ₹21,79,447 |
