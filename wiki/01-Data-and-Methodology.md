# Data Collection, Cleaning & Methodology

## Primary Datasets
1. **Sales Invoices (FY 2024–25 & FY 2025–26):** Supplied in person by the business owner of M/s Euphonic Electronics. Covers 208 cleaned invoices across 23 observed months (111 in FY 24–25; 97 in FY 25–26).
2. **Assembly Attendance Register:** 53 weekly records covering 9 workers (31 March 2025 – 5 April 2026) compiled from the handwritten register and discussions with the assembly manager.
3. **Overtime Estimates:** Compiled from worker interviews, assembly manager inputs, and incentive records (159.72 numeric overtime hours).

## Data Corrections Log
| Issue Type | FY | Invoice / Period | Raw Issue | Resolution |
| :--- | :--- | :--- | :--- | :--- |
| Date correction | FY 2024–25 | Invoice 029 | Recorded as `22.07.23` | Corrected to `22.07.24` |
| Date correction | FY 2024–25 | Invoice 051 | Recorded as `26.06.24` | Corrected to `26.09.24` |
| Exact duplicate | FY 2025–26 | Invoices 007–012 | 6 identical rows appeared twice | Removed 6 duplicate rows |
| Missing period | FY 2025–26 | April 2025 | No invoices supplied (first date `12.05.25`) | Left blank (treated as missing, not zero) |

## Analytical Methods
- **PS1 (Seasonality & Concentration):** Monthly net sales & aggregate quantity analysis; March/October/November uplift vs. other months; Pareto customer and city concentration.
- **PS2 (Workforce & Overtime):** Attendance days × 8 hrs; calendar-day overlap allocation of weekly overtime into monthly buckets; Pearson correlation (`r`), `R²`, and linear slope across 11 synchronized months (May 2025 – Mar 2026).
- **PS3 (Sales Forecasting):** Simple Exponential Smoothing (`α = 0.10`), Four-Month Moving Average, and Linear Trend Projection validated on a 6-month chronological holdout (Oct 2025 – Mar 2026) using MAE, RMSE, MAPE, and Mean Forecast Bias.
