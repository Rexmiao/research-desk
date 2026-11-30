# Sources and integrated workflows

This independently written skill integrates the following installed third-party skills. It does not bundle their implementations or require their prose to be copied into reports.

- **us-macro-data — MunirJalil**: [SKILL.md](https://github.com/MunirJalil/repo-us-macro-data/blob/master/SKILL.md). FRED identifiers, timestamp/unit discipline, and a Python standard-library API client. The upstream client requires a FRED API key; official public-source fallback is separate.
- **analyzing-yield-curves — CaseMark**: [SKILL.md](https://github.com/CaseMark/skills/blob/main/skills/finance/analyzing-yield-curves/SKILL.md). Curve shape, historical comparisons, policy expectations and term premium, and consistent quote conventions.
- **analyzing-financial-conditions — CaseMark**: [SKILL.md](https://github.com/CaseMark/skills/blob/main/skills/finance/analyzing-financial-conditions/SKILL.md). Cross-check credit, equity, funding, and volatility components rather than equating rates with total financial conditions.

## Primary data and interpretation

- [FRED 2Y Treasury DGS2](https://fred.stlouisfed.org/series/DGS2)
- [FRED 10Y Treasury DGS10](https://fred.stlouisfed.org/series/DGS10)
- [FRED 10Y minus 2Y T10Y2Y](https://fred.stlouisfed.org/series/T10Y2Y)
- [ICE BofA US High Yield OAS via FRED](https://fred.stlouisfed.org/series/BAMLH0A0HYM2): inspect current series notes for definition, available history, and data-use conditions.
- [Federal Reserve H.15](https://www.federalreserve.gov/releases/h15/)
- [U.S. Treasury daily rates](https://home.treasury.gov/resource-center-data-chart-center/interest-rates)
- [San Francisco Fed yield decomposition](https://www.frbsf.org/research-and-insights/data-and-indicators/treasury-yield-premiums/)
- [New York Fed yield-curve recession model](https://www.newyorkfed.org/research/capital_markets/ycfaq): published model uses 10Y minus 3M.

Economic explanations are conditional interpretations. Recheck current source/model vintages rather than inheriting a historical example, fixed lead time, or uncalibrated stress threshold from a third-party skill.
