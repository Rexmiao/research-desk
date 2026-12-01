# Lévy Quant Research Desk

**English** | [简体中文](README.zh-CN.md)

Qualitative research notes from [Lévy Quant](https://levyquant.ai/): company, sector and macro notes drafted by AI research agents, with every figure cited to its source. Site: <https://research.levyquant.ai/>

Lévy Quant 的定性研究笔记：由 AI 研究代理起草的公司、行业和宏观笔记，每个数字都带出处。

## How a note is made

1. A question is researched with the tools identified in that note, including [TradingAgents](https://github.com/TauricResearch/TradingAgents) and a Treasury/FRED rates-and-credit workflow.
2. The researcher or agent reads the relevant primary data, statements and news, then calculates the measures needed for that question.
3. A language model writes the answer, with a numbered source after each figure. Each note names the model.
4. The note is checked against its cited sources and published only after the author approves it. The end of each note lists what was checked, what rests on a single source, and what was changed from the model's draft.

## What this is not

- Not investment advice. Nothing here is a recommendation to buy or sell any security.
- Not a trading tool. The site is static: it cannot run a query, and nothing here connects to a broker or places an order.
- Not error-free. Models make mistakes; check the source before relying on a figure.

## Files

- `hf_space/`: the site. It is static, with no build step, and is hosted as a Hugging Face static Space ([Rexymiao/levyquant-research-desk](https://huggingface.co/spaces/Rexymiao/levyquant-research-desk)).
- `hf_space/data/reports.json` and `hf_space/data/reports/`: the published notes.

Market data and news come from third-party providers named in each note's sources.

## Related projects · 相关项目

- [Earnings and Sector Research](https://research.levyquant.ai/#equity) (财报与行业研究): longer reports from company filings, shown in this site's second section; source files in [Rexmiao/equity-research](https://github.com/Rexmiao/equity-research).
- [Investment Research on the Lévy Quant hub](https://levyquant.ai/#invest) (总站投研栏) and the [project page](https://rexy.levyquant.ai/projects/research-desk/) (个人网站项目页).
- [Alpha Trading Lab research index](https://github.com/Rexmiao/alpha-trading-lab/blob/main/docs/research/README.md) (Alpha Lab 研究目录) and the [Lévy Quant Daily Briefing](https://daily.levyquant.ai/) (日报).

## Licence

Code is under the MIT License (`LICENSE`). The author's written content is under CC BY-NC 4.0 (`LICENSE-CONTENT.md`); cited third-party data and news are not covered.

## Treasury and credit research

The bilingual macro note uses the existing `?note=us-rates-credit-2026-11-30` reader. The author approved this version for publication on November 30, 2026, after reviewing the current-template preview. The addition explains 2Y/10Y yields, curve changes, inversion, credit compensation and conditional equity implications. Its generic skill page is `hf_space/treasury-credit-analysis/index.html`; the ZIP contains only independently written instructions and references. It does not include ICE numerical snapshots/history or personal data.

Requirements: [English specification](RESEARCH_DESK_SPEC.md), [Chinese specification](RESEARCH_DESK_SPEC.zh-CN.md). Working-site sources and the publish manifest must stay synchronized with `hf_space/`; pushing GitHub alone does not deploy the HF static Space.

The site uses the approved two-column homepage template, with three entries in its unified skills card and four content-statistic tiles. The Chinese display name of stock-playbook is 股票十因子; its ten analysis modules and technical identifier are unchanged. See TC-009 and TC-010 in the paired specifications.

## AI credit risk methods (approved November 30, 2026)

The bilingual note opens directly at https://research.levyquant.ai/?note=ai-credit-risk-method-2026-11-30 . It separates Treasury yields, CDS quotes and contractual funding costs; tests financing price, availability and terms; and distinguishes modeled marks from observed bad debt. Each language contains the four approved figures and five displayed formulas with intuitive explanations. Historical CDS quotes retain their source dates. The source PDF and raw audit records remain private.

The reader supports allowlisted local research PNGs and display mathematics through a lazily loaded, self-hosted MathJax 3.2.0 SVG runtime. MathJax is Apache-2.0 licensed; see `hf_space/assets/vendor/MathJax-LICENSE.txt`. Existing notes, session-only language selection and the reviewed-only export remain unchanged. Website approval does not authorize sending an X post.

