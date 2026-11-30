---
name: treasury-credit-analysis
description: Fetch and interpret dated U.S. 2-year and 10-year Treasury yields, the 10Y-minus-2Y curve spread, and high-yield credit spreads. Use for yield-curve, inversion, credit-stress, and rates-and-credit research with conditional equity implications.
---

# Treasury and Credit Analysis

Produce an evidence-based rates-and-credit explanation in the user's language. Separate observed data, calculated changes, economic interpretations, and scenarios. This skill combines the data discipline of `us-macro-data` with the curve and financial-conditions workflows listed in [sources](references/sources.md).

## Obtain and align observations

- Core FRED identifiers: `DGS2`, `DGS10`, `T10Y2Y`, `BAMLH0A0HYM2`. Optional corroboration when relevant: `T10Y3M`, `DFII10`, `T10YIE`, `BAMLC0A0CM`, `NFCI`, `VIXCLS`, and employment releases.
- Prefer the installed sibling `us-macro-data/fetch_fred.py` with an already configured `FRED_API_KEY`. Resolve its path from the skills directory; do not assume `python3` exists on Windows. Never print or embed credentials in commands, reports, or website files.
- When no API key is available, use official public FRED downloads or the source's public releases. Identify that fallback. A blocked API or a cached page is not proof that the observation is the latest. Preserve the response's dates and source URL; never invent newer values.
- Report query time in America/New_York, each series' observation date, units, and provider. State whether the latest observations are end-of-day. Distinguish observation date, publication/update time, and query time.
- Show per-series latest values and a separate same-date comparison when they differ. Calculate `DGS10 - DGS2` only on their shared observation dates. Do not combine two different dates into a curve. Reconcile the independently published `T10Y2Y` using the same date and explain discrepancies.
- Retain missing observations as missing; do not forward-fill holidays into fabricated trading sessions. Specify whether a change uses valid observations, common trading dates, or calendar days. A five-observation change need not equal a five-session change.
- Define an N-observation change as `x[t] - x[t-N]`, requiring N+1 valid observations. For a common-date window, first intersect the series' observation dates, then count backward on that intersection.
- Keep a provider's actual published holiday observation, including a repeated value, and disclose it. It does not establish that a normal trading session occurred or that risk has stabilized.
- Yields are percentages; subtracting two values gives percentage points. Multiply a percentage-point change by 100 for basis points. `0.25` percentage point is `25 bp`.
- For historical percentiles, report the exact date window, valid sample size, index, and calculation. Do not infer a long-run percentile from a recent subset. Check the currently available history and provider restrictions.

## Explain Treasury levels and the curve

- A Treasury market yield is not its coupon rate or the federal funds target. For fixed promised cash flows, price and yield move in opposite directions.
- The 2-year yield is relatively sensitive to the expected policy-rate path over the next few years. The 10-year yield incorporates a longer expected short-rate path and a term premium. Growth, inflation, supply, and risk preferences can affect these components; do not identify a single cause from the yield alone.
- `10Y - 2Y > 0` is an upward-sloping two-point segment; below zero is inversion. Shape is a current state; steepening/flattening describes a change. A spread moving from `-50 bp` to `-20 bp` steepens while remaining inverted.
- For the usual same-direction moves: bull steepening = both yields fall, 2Y falls more; bull flattening = both fall, 10Y falls more; bear steepening = both rise, 10Y rises more; bear flattening = both rise, 2Y rises more. If the ends move in opposite directions, describe the twist rather than force a label. Here bull/bear refers to bond prices, not stocks.
- Inversion is a statistical recession-risk signal, not a guaranteed event or countdown. Distinguish `10Y-2Y` from `10Y-3M`; the New York Fed's published recession model uses the latter. Do not call an unrelated model output an official probability. Un-inversion alone does not establish that risk has passed.

## Explain credit and equity implications

- HY OAS is a spread over a Treasury reference curve after adjustment for embedded options. It reflects credit, liquidity, and other required risk compensation. It is not the HY total yield, a default probability, an equity risk premium, or a spread that can simply be added to any 10-year yield.
- Read spread level together with change speed, persistence, available historical context, and sector/rating breadth. Do not label universal safe/danger zones or turn uncalibrated round-number bands into trading triggers.
- Lower risk-free rates can support equity present values while weaker expected cash flows or higher equity risk compensation can dominate that support. A Treasury rally and equity selloff can share a flight-to-safety driver. Yield changes do not measure equity fund flows.
- A falling Treasury yield with narrowing credit spreads is more consistent with easing risk conditions; falling yields with widening spreads merits checking growth and credit concerns. Rising yields with widening spreads can increase both benchmark and risk-compensation pressures. Treat these as conditional interpretations, not causal proof or equity forecasts.
- Add macro or market corroboration only where it resolves an uncertainty: employment, earnings revisions, inflation/reals, IG versus HY, funding conditions, breadth, or volatility. Missing corroboration stays explicitly missing.

## Deliver and publish

Lead with the supported assessment, followed by a dated observation table, changes on stated windows, curve classification, credit interpretation, and what would strengthen or weaken the assessment. Cite the primary series/releases and distinguish facts from hypotheses. Do not infer precise portfolio coverage or prescribe trades from these four indicators alone.

For a requested public research note, follow that site's existing task/article structure and language conventions. Preserve data dates and source links. Check provider-specific redistribution terms before including raw or licensed index observations; use source links and permitted qualitative analysis when redistribution rights are unavailable. Keep personal positions, credentials, private screenshots, and raw account files out of public output. A research request alone does not authorize publication; an explicitly requested publication does.
