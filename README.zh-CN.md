# Lévy Quant Research Desk

[English](README.md) | **简体中文**

Lévy Quant 研究台，入口 https://research.levyquant.ai/。这是既有的双语静态研究站，不运行模型、不连接券商、不下单。每篇说明写作工具、数据出处及核对范围，研究用途，不构成投资建议。

## 一篇笔记如何产生

1. 用各篇注明的工具研究问题，包括 TradingAgents 与美债／FRED 研究流程。
2. 读取对应原始数据、财报与新闻，重算需要的指标。
3. 列明模型、数字出处与数据日期。
4. 对照来源核对，作者读过并确认具体版本后，才能标记 reviewed 并公开。checked 草稿仅供审阅。

## 文件与托管

- hf_space/：Hugging Face 静态 Space Rexymiao/levyquant-research-desk 的公开站点，无构建后端。
- hf_space/data/reports.json 与 data/reports/：公开笔记索引及双语正文。
- 本机工作源是 site/、publish.json、reports/reviewed/，不应只改生成后的公开导出。
- GitHub 源码提交不等于 HF 已更新，发布后须核对线上页面。

## 美债与信用研究增补

新宏观研究沿用 `?note=us-rates-credit-2026-11-30` 阅读器。作者在查看新版模板预览后，于 2026-11-30 明确同意此版本公开。内容解释 2Y／10Y、曲线变化、倒挂、信用补偿及有条件的股市影响。`hf_space/treasury-credit-analysis/index.html` 为技能说明页；通用 ZIP 仅含独立编写的说明与引用，不含 ICE 数值快照／历史、个人持仓或凭证。

规格：[English](RESEARCH_DESK_SPEC.md)／[中文](RESEARCH_DESK_SPEC.zh-CN.md)。

## 相关项目

- [财报与行业研究](https://research.levyquant.ai/#equity)，来源 [Rexmiao/equity-research](https://github.com/Rexmiao/equity-research)。
- [总站投研入口](https://levyquant.ai/#invest) 与 [个人网站项目页](https://rexy.levyquant.ai/projects/research-desk/)。
- [Lévy Quant 日报](https://daily.levyquant.ai/)。

## 许可与限制

代码采用 MIT，作者文字采用 CC BY-NC 4.0，引用的第三方数据与新闻不在授权范围内。模型可能出错，应核对原始来源；本站不提供买卖建议。

站点沿用已批准的两栏首页模板，统一技能卡片包含三个技能，统计区保留四格内容统计。stock-playbook 的中文展示名称为“股票十因子”，十个分析模块与技术标识不变。对应要求见双语规格 TC-009、TC-010。

## AI 信用风险方法研究（2026-11-30 获准发布）

双语正文直达：https://research.levyquant.ai/?note=ai-credit-risk-method-2026-11-30 。文章区分美债收益率、CDS 报价与合同融资成本，用价格、资金数量和条款检验融资瓶颈，明确模型重估不能当成实际坏账。每种语言保留四张批准图和五个附直观解释的显示公式，历史报价日期分开记录。原 PDF 和审计资料保持私有。

阅读器只支持白名单内本地研究 PNG；显示公式使用按需加载的自托管 MathJax 3.2.0 SVG 组件，其 Apache-2.0 许可见 `hf_space/assets/vendor/MathJax-LICENSE.txt`。旧笔记、当前标签页语言选择与 reviewed-only 导出规则保持。网站批准不等于 X 发送批准。

