# Reading AI Credit Stress: Rates, Funding Bottlenecks and Evidence of Bad Debt

Research as of **November 30, 2026, Eastern Time**, prepared by OpenAI Codex. The author's four-page corrected PDF is the fixed reference for the case figures. This draft separately checks the original report, official rates and issuer filings. Report quotes, later quotes, model results and financial disclosures remain separate. Checking scope appears below.[1,2,3,4,5,6,7,8,9]

**The evidence establishes market credit repricing and modeled valuation pressure; it does not produce an observed bad-debt ratio for the entire AI sector.** Testing a funding bottleneck requires the price, quantity and terms of financing together.

## 1. Separate Treasury yields, CDS spreads and borrowing rates

| Measure | Available observation | What it helps answer |
| --- | --- | --- |
| Five-year Treasury par yield | 4.76%, November 30, 2026 | A matched-term reference, not a corporate funding rate |
| Ten-year Treasury par yield | 4.93%, November 30, 2026 | A longer-term discounting reference used in the campus model |
| Overnight SOFR | 3.98%, November 27, 2026 | A secured overnight reference, not necessarily contractual Term SOFR |
| Corporate five-year senior CDS | Oracle's report quote, for example, is 316 bp | Protection pricing; 316 bp=3.16% annual spread, not the loan coupon |

The Treasury XML and HTML agree on November 30. The November 27 five-year 4.74% and ten-year 4.94% observations also agree with FRED. SOFR comes from the New York Fed and has a different observation date. The fresh Treasury data have not been inserted into the old model or used to claim a fresh valuation of all 25 campuses.[3,4,5]

![Three distinct rate and funding-cost concepts](assets/research/ai-credit/rates-layers-en.png)

A floating-rate coupon can first be decomposed under its contract:

$$
r_{\mathrm{coupon}}(t)\simeq\max\{r_{\mathrm{ref}}(t),r_{\mathrm{floor}}\}+m.
$$

> Intuition: start with the contractual reference, add the margin and check any floor. Original-issue discount and fees change effective cost. Treasury yields, overnight SOFR and corporate CDS are not three items to add mechanically. Without the contractual benchmark, this draft does not calculate a particular loan's actual all-in rate.

## 2. CDS describes a risk price, not an observed bad-debt ratio

| Issuer | Report/reference quote | Later quote, not a live refresh |
| --- | --- | --- |
| Oracle | 316 bp; reported five-year implied probability about 23%; the year-earlier quote implied about 6% over the following five years | 356–377 bp on Nov 24–25; corrected reference records about 27% |
| CoreWeave | 1,145 bp; report records about 61% | 1,314 bp on Nov 25; about 66.5% |
| Nvidia | 129 bp | No updated observation; do not fill with zero or invent a new quote |
| Meta | 112 bp | No updated observation |
| SoftBank | 450 bp is an earlier reference/video-card figure, not a matched-window observation | 501 bp; precise single date not specified |

The original method uses November 17–19 closes for five-year senior CDS. SoftBank's reference is earlier. A separately sourced CoreWeave peak of 1,534 bp remains in the baseline ledger; it is not interchangeable with 1,314 bp or the report figure.[1,2]

With flat hazard, 40% recovery and a five-year horizon, a simplified approximation is:

$$
\lambda_Q\simeq\frac{s}{1-R_u},\qquad
PD_Q(0,T)\simeq 1-e^{-\lambda_QT},\qquad s=\mathrm{bp}\times 10^{-4}.
$$

> Intuition: a wider spread means more compensation for protection under the pricing model. The approximation gives 23.15% at 316 bp, 61.49% at 1,145 bp and 66.55% at 1,314 bp, explaining the corrected rounded figures. These are risk-neutral pricing outputs affected by recovery, risk/liquidity premia and hedging demand—not observed default frequencies. The physical probability is not guaranteed to be lower in every case.[6]

The four-to-seven-notch gap, averaging 5.3, is the report's sample-based rating mapping, not actual agency downgrades. Oracle's S&P downgrade to BBB- occurred on July 9. Moody's Baa2 and Fitch BBB are separate agency assessments; distance from speculative grade must identify the agency.[1,2]

![Quoted spreads, model estimates and observed bad-debt evidence kept separate](assets/research/ai-credit/cds-vs-bad-debt-en.png)

## 3. Moving from credit to campus value requires assumptions

Groundbreaker incorporates the long-term tenant's credit into capitalization rates. Its approach can be summarized as:[2]

$$
k_{\mathrm{model}}=y_{10}+\frac{s}{1-R_u}(1-R_p)+b-g,
\qquad V_{\mathrm{illustration}}\simeq\frac{NOI}{k_{\mathrm{model}}}.
$$

Here y₁₀ is the ten-year Treasury yield, s the annualized CDS spread, Rᵤ and Rₚ the assumed bond and property recoveries, b a building-risk premium, g assumed rent growth, and NOI net operating income. The model capitalization rate k is not the contractual borrowing rate.

> Intuition: holding other inputs fixed, a higher benchmark or credit premium reduces the discounted value of the same net operating income. This is the author's valuation framework. Bond and property recovery, a building premium, rent growth, contracts and development stage require assumptions. Corporate CDS cannot automatically be treated as a campus's loan spread or observed transaction cap rate.

| Reference scenario | Result | What it does not establish |
| --- | --- | --- |
| Change CDS alone | Modeled asset value about −16% | Realized loan losses of 16% |
| CDS plus Treasury-yield changes | Modeled asset value about −24% | A fall caused by CDS alone |
| Aggregate equity revaluation under the combined CDS/Treasury scenario | About −40% | An actual bad-debt ratio of 40% |

The roughly $207 billion is campus cost, not a common starting valuation denominator. Oracle-group −72% and CoreWeave-group −91% are retained in the corrected ledger; their exact scenario needs appendix reconciliation, so this draft does not plot them as belonging to one particular scenario.[1,2]

A separate hypothetical example explains why equity can move more than the asset:

$$
E=V-D,\qquad\frac{\Delta E}{E_0}=\frac{\Delta V}{V_0-D_0}\quad(D\text{ fixed}).
$$

> Intuition: with asset value 100 and debt 85, equity is 15. If the asset falls to 95 while debt stays fixed, equity becomes 10: an asset decline of 5% produces an equity decline of 33.3%. This is not the 25-campus result. The report's 12 projects at 85% or more of cost use LTC; LTV uses a value denominator instead.[7]

![Model scenarios and a separate hypothetical leverage example](assets/research/ai-credit/valuation-and-equity-en.png)

## 4. Test three gates before calling funding the AI bottleneck

| Gate | What to inspect | Stronger evidence |
| --- | --- | --- |
| Price | Benchmark, spread, discount, fees and hedging | Persistently higher comparable new-financing costs |
| Availability | Usable cash, operating cash, capex, maturities and binding undrawn facilities | An identified funding gap, withdrawn financing, failed rollover or project delay |
| Terms | Collateral, draw conditions, completion/acceptance, guarantee caps and cash-flow priority | Lower advances, extra collateral, restricted draws or tighter borrower covenants |

Repayment analysis ultimately returns to cash flow. One common check is:

$$
DSCR=\frac{CFADS}{\text{interest due}+\text{scheduled principal}}.
$$

> Intuition: compare cash available for debt service under the contract's definition with the payment obligation. EBITDA is not automatically CFADS. Construction-stage funding may rely on reserves and future draws, requiring a separate liquidity bridge. Definitions and requirements differ by contract; this note sets no universal safe threshold.

Funding can constrain expansion before payment default occurs. Existing payments do not prove that the next campus can raise enough money. Conversely, a marketed facility is not cash already received or proof that sector funding problems have disappeared.[7,8,9,10]

### Case monitoring: news below the five-independent-source standard

Each of the two news items below currently has one independent media source. Syndicated copies do not count as additional sources. They remain explicitly attributed cases and monitoring leads.

- **Jupiter:** the correction records an $18 billion facility, about 20 banks, and HSBC's roughly $300 million piece sold near 85 cents. Bloomberg's Nov 16 report supports the direction of a small discounted-loan sale. It is a loan-piece transaction, not a campus sale.[1,11]
- **855/339/516 bp:** the corrected PDF attributes 339 of the estimated 855 bp to Oracle credit and the 516 bp residual to completion/other risk. The subtraction is valid; it does not uniquely identify pure construction risk. Maturity, liquidity, collateral and price-conversion assumptions still matter.[1]
- **CoreWeave $4.3 billion:** Nov 30 reporting describes launching syndication of a six-year secured loan tied to chips supporting a Meta contract, not completed funding. The corrected reference's roughly 18% unsecured yield also needs a specific bond, date and structure before a like-for-like comparison.[1,12]

Meta's official Hyperion residual-value guarantee is conditional and capped, not unconditional principal protection. The 20%/80% ownership split is not a debt ratio. The corrected record is preserved; this draft does not use the approximately 90% figure to calculate losses before its denominator is reconciled.[10]

![Three financing gates and the Jupiter loan case](assets/research/ai-credit/funding-bottleneck-en.png)

## 5. The material does not quantify actual AI-sector bad debt

| Available evidence | Supported scope | Unsupported conclusion |
| --- | --- | --- |
| CDS and loan discounts | Repricing and quoted/traded terms | The same percentage of loans has become bad debt |
| Campus valuation model | Assumption-dependent asset/equity marks | Banks have already charged off those amounts |
| CoreWeave's Sept 30 10-Q | Reported covenant compliance; its senior-securities-default item is None | All issuers/SPVs had no default through Nov 30 |
| Oracle's Aug 31 10-Q | Company repayment and liquidity disclosures | An NPL ratio for all AI-campus loans |

These filings cover different periods and borrowers, not one lender portfolio. “No default found” must not be entered as zero.[8,9]

An actual bad-debt assessment needs **the same portfolio and date** for past-due, nonaccrual, default/restructuring, charge-off and recovery amounts, together with the exposure denominator. Allowances, market discounts and realized charge-offs differ. Amount-weighted and borrower-count statistics also differ.[13]

## 6. My research approach

The useful method is to replace a broad AI-risk label with testable steps: align quote dates and contracts, inspect funding prices, cash flows and constraints, then look for actual loss evidence.

The better-supported conclusion is that **some AI-related credit and collateral valuations are under pressure and financing terms differ across structures. Whether finance is a binding sector-wide bottleneck, and how much bad debt ultimately results, still requires funding-quantity and performance evidence.** The conclusion should update as that evidence changes.

## Checking scope

- **Checked and recalculated:** all four pages/figure captions in the corrected PDF; original date, quote window and model definitions; Treasury XML/HTML and comparable FRED dates, New York Fed SOFR; the simplified probabilities, fixed-debt equity example and 855−339; the periods and scope of the two issuer filings.
- **Single-source or incomplete:** later CDS figures remain the author's corrected reference, not newly obtained independent dealer ticks; Jupiter decomposition is not independently reproduced; group scenarios, selected project denominators and loan reporting remain open; no uniform AI-sector portfolio dataset supports an actual bad-debt ratio.
- **Changes from the source summary:** separated benchmark/CDS/contract rates, preserved observation windows, replaced “physical probability must be lower” with a separate-estimation requirement, distinguished marks from bad debt, redrew the figures, and did not plot missing losses as zero or promote unverified figures into conclusions.

Sources:
[1] Author-provided AI Credit Data (Corrected), four pages, reference version November 30, 2026. Original PDF and transcription retained privately, not included as public attachments. Case figures follow that vintage, with interpretation and cross-check limits stated separately.
[2] Groundbreaker, Mark to Swap, November 20, 2026; model and methodology notes: https://www.groundbrkr.com/p/mark-to-swap-how-the-market-is-mispricing
[3] U.S. Treasury, Daily Treasury Par Yield Curve Rates, 2026; XML and HTML read for this note: https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value=2026
[4] FRED, DGS5 and DGS10; Federal Reserve H.15 constant-maturity observations: https://fred.stlouisfed.org/series/DGS5 https://fred.stlouisfed.org/series/DGS10
[5] Federal Reserve Bank of New York, SOFR definition and daily data: https://www.newyorkfed.org/markets/reference-rates/sofr
[6] Federal Reserve, IFDP 1083; risk-neutral probabilities, risk premia and physical probabilities: https://www.federalreserve.gov/pubs/ifdp/2013/1083/ifdp1083.htm
[7] OCC, Commercial Real Estate Lending handbook; project valuation and lending ratios: https://occ.treas.gov/publications-and-resources/publications/comptrollers-handbook/files/commercial-real-estate-lending/pub-ch-commercial-real-estate.pdf
[8] CoreWeave, September 30, 2026 Form 10-Q, Note 10 and Part II Item 3: https://www.sec.gov/Archives/edgar/data/1769628/000176962826000465/crwv-20260930.htm
[9] Oracle, August 31, 2026 Form 10-Q, liquidity and capital resources: https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm
[10] Meta, Hyperion/Blue Owl joint-venture announcement, residual-value guarantee conditions: https://investor.atmeta.com/investor-news/press-release-details/2025/Meta-Announces-Joint-Venture-with-Funds-Managed-by-Blue-Owl-Capital-to-Develop-Hyperion-Data-Center/default.aspx
[11] Bloomberg, November 16, 2026, HSBC Sold $300 Million Troubled Data Center Loan at Discount: https://www.bloomberg.com/news/articles/2026-11-16/hsbc-sold-300-million-troubled-data-center-loan-at-discount
[12] Official Bloomberg programme, November 30, 2026, CoreWeave Kicks Off Sale of $4.3 Billion Loan Tied to Meta: https://www.youtube.com/watch?v=YCO3DdmEK_o
[13] FDIC, Quarterly Banking Profile; noncurrent-loan and charge-off definitions: https://www.fdic.gov/system/files/2024-09/fdic-v18n3-2q2024.pdf
