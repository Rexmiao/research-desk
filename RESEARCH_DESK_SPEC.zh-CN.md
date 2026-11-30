# Research Desk：美债与信用研究增补规格

[English](RESEARCH_DESK_SPEC.md) | **简体中文**

批准日期：2026-11-30，作者已查看新版模板预览并明确同意公开。实际发布另行对照线上核验。

| ID | 要求 |
| --- | --- |
| TC-001 | 使用既有 Research Desk 宏观笔记与阅读器 `?note=us-rates-credit-2026-11-30`，中英文正文对应。作者读过并确认具体版本前，新增条目保持 checked；保留仅 reviewed 可部署的原过滤。 |
| TC-002 | 保留观测及读取时间、单位、同日收益率比较、确切交易观测日偏移、来源批次和读取失败。区分财政部原始观测与 FRED／API 是否已更新。 |
| TC-003 | 区分收益率与票息、曲线形状与变化、债券牛熊与股市状态；说明两端反向扭转、倒挂的不确定性及纽约联储 10Y−3M 模型区别。 |
| TC-004 | HY OAS 不设置统一安全／危险分段，不机械预测股票。公开内容链接数据方，不包含 ICE 数值快照或历史序列；私人数据与账户资料不进入公开导出。 |
| TC-005 | 沿用既有样式、图标、英文默认、本标签页中文选择及双语滑块。HF 静态子页面链接显式写到 index.html。 |
| TC-006 | 新增 treasury-credit-analysis/index.html、只含独立编写 SKILL.md 与引用的通用 ZIP、上游出处。不打包已安装上游实现、凭证、抓取数据或私人笔记。 |
| TC-007 | 保留包括 SNDK 在内的七篇研究简报、Equity Research 集成及两个既有技能页；同批维护 site 工作源、publish 清单、reviewed 源文档与公开导出，不修改 PCR 或其运行中的 Space。 |
| TC-008 | 核对双语正文、计算、阅读器链接、手机布局、ZIP 成员／校验和和公开文件清单。确认后由主代理使用既有 Research Desk HF 静态 Space 与选定 GitHub 源发布；源码提交不等于线上部署证据。 |

## 来源与发布映射

本机工作源为 site/、publish.json、reports/reviewed/；GitHub 公开源为 Rexmiao/research-desk 的 main 分支 hf_space/；托管静态 Space 为 Rexymiao/levyquant-research-desk，入口 https://research.levyquant.ai/。发布步骤遵循项目当前 README 与复核清单。

个人主页 News 仅放研究任务的简短入口，不迁移正文，不新建重复站点。新技能的数据访问取决于使用者配置；静态页面不执行模型、不获取实时行情。

## TC-009 — 已批准的当前模板

采用 GitHub `287366dec138d120408952ce7f22cf2ada0f7116` 的已批准模板：首屏两栏、右侧统一技能卡片、导航一个 Skills 入口、四格内容统计及底部四步说明。新技能加入此结构，不恢复旧横幅或技能数量统计。作者已于 2026-11-30 同意正文和技能公开。构建仅包含 reviewed 的导出，并同步工作源、公开导出及双语文档。

## TC-010 — 股票十因子中文名称

首页与技能页将 stock-playbook 中文展示名称统一为“股票十因子”。技术标识、下载包及实际十个分析模块保持不变，本项仅修正展示名称。
