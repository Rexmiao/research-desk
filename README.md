# Lévy Quant Research Desk

Qualitative research notes from [Lévy Quant](https://levyquant.ai/): company, sector and macro notes drafted by AI research agents, with every figure cited to its source. Site: <https://research.levyquant.ai/>

Lévy Quant 的定性研究笔记：由 AI 研究代理起草的公司、行业和宏观笔记，每个数字都带出处。

## How a note is made

1. A question is asked on our own computer with the open-source [TradingAgents](https://github.com/TauricResearch/TradingAgents) research tool.
2. The agent reads quotes, statements, estimates and news, and computes returns and risk from them.
3. A language model writes the answer, with a numbered source after each figure. Each note names the model.
4. The note is checked against independent sources and published only after the author approves it. The end of each note lists what was checked, what rests on a single source, and what was changed from the model's draft.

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
