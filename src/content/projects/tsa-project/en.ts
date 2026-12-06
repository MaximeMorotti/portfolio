import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'Forecasting Google searches for “Cadeau”',
  summary:
    'An end-to-end time-series analysis: clean, decompose and forecast 12 months of Google searches, then compare the classical method and Prophet honestly.',
  context:
    'Time-series analysis course project at EPF (October to December 2026). The series: worldwide interest in the French word “Cadeau” (gift) on Google Trends, every month from 2004 to 2026 (273 months), with a peak every December, a trend that rises in waves, and a few accidents such as the March 2020 lockdown. The goal: process it end to end with the methods seen in class, forecast the next 12 months, then compare with an automatic model.',
  role: 'In pair with Léopold Stiffel, main contributor. We did the analysis “by hand”: cleaning, additive or multiplicative model test, ANOVA, outlier correction, decomposition with a moving average and seasonal coefficients, forecast and backtest on the last year kept hidden. Then a 15-step Prophet modelling, from simple baselines to time-based cross-validation.',
  result:
    'On the last year, hidden from the models, Prophet has the lowest average error (MAPE of 5.1%), against 7.4% for the manual decomposition. But it barely beats the simplest method, “same as last year” (5.4%): the series is mostly seasonal and its level has not moved since 2021. We presented this result as it is rather than tuning the models until they won.',
  imageAlts: {
    series:
      'Line chart of monthly interest in “Cadeau” on Google from 2004 to 2026, on a 0 to 100 scale: a peak every December, higher and higher over the years.',
    forecast:
      'Two stacked charts: the observed series, the trend times season model that follows it closely, and the forecast from October 2026 to September 2027, peaking at about 104 in December 2026. The second chart zooms in on the period since 2021.',
  },
}

export default text
