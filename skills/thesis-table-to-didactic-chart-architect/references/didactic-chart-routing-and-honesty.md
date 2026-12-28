# Didactic Chart Routing & Honesty Rubric

## 1. Match Chart Type to Thesis Claim

| Claim Structure | Primary Chart | Avoid |
| :--- | :--- | :--- |
| Continuous change over time | Annotated line + 95% CI | Dual-axis spaghetti |
| Before vs. After / Control vs. Treatment | Dumbbell gap or Slopegraph | Grouped bars hiding delta |
| Ranking categories vs. target | Sorted horizontal lollipop / bar | Pie charts (>4 slices) |
| Relationship between 2 continuous vars | Scatter + OLS line + R² | Binned bar averages |
| > 5 parallel series | Shared-scale small multiples | Rainbow multi-line plot |

## 2. Tufte Lie Factor & Honesty Kill-Switches

- **Bar / Column Zero-Baseline:** Bar length encodes magnitude — truncating y-axis above 0 triggers `MISLEADING_CHART_BLOCK`.
- **Dual Axes:** Separate into stacked shared-x panels or index both series to `100`.
- **Colorblind Safety:** Highlight 1–2 focus series with Okabe-Ito blue `#0072B2` or vermilion `#D55E00`; mute context series to slate gray `#CBD5E1`.

## 3. The 3-Second Action Title Rule

- Replace passive labels (*"Figure 1: Results by Group"*) with declarative findings (*"Adaptive tutoring boosts pass rates by +18.4 pp across under-resourced cohorts"*).
