# Loon Radar · v5.1.9 通用分享版

在 iPhone 或 iPad 的 Scripting 小组件里查看 Loon 隧道流量、节点延迟、出口 IP 和 12 个平台的检测结果。

**[一键导入 Scripting](https://www.scripting.fun/import_scripts/?urls=%5B%22https%3A%2F%2Fraw.githubusercontent.com%2Fzinhan666%2FLoonRadar%2Fmain%2FLoonRadar-Share-5.1.9.scripting%22%5D)**　·　[直接下载安装包](https://raw.githubusercontent.com/zinhan666/LoonRadar/main/LoonRadar-Share-5.1.9.scripting)　·　[中文使用说明](USAGE.md)　·　[代码审查](REVIEW.md)

用装有 Scripting 和 Loon 的设备打开导入链接。导入后运行 **Loon Radar Share 504**，验证自己的 Loon MCP Key，选择测速组。添加 Scripting 小组件时选择同名脚本，参数留空。504 是实例名，版本号为 5.1.9。

> 请使用上方 .scripting 安装包。GitHub 的 Code → Download ZIP 包含整个开发仓库，不能直接作为脚本安装。安装包内含界面图标，仓库根目录另列源码供审查。手动下载测速会消耗流量，自动化维护默认关闭。

## 建议阅读顺序

| 文件 | 重点 |
| --- | --- |
| widget.tsx | 各尺寸入口、共享快照读取、提交与重载 |
| checks.ts | 调度、过期恢复、分区补测、流量归属及分版本统计 |
| radar.tsx | 大号和超大号布局、平台状态显示 |
| client.ts | 本机 Loon MCP 调用、策略选择与手动测速 |
| probes.ts、exit.ts | 平台检测证据、出口及 IP 数据来源 |
| app_intents.tsx、intent.tsx | 交互按钮、可选维护入口 |
| index.tsx、script.json | 设置、诊断及脚本元数据 |

## 审查问题

1. 手动刷新与多个尺寸同时启动时，哪些路径会推迟或重复 5 分钟补测和 15 分钟常规刷新？
2. 20 分钟逾期恢复对重载失败、未提交、旧快照和并发写入的处理是否正确？
3. 12 个平台在策略变化后是否只使受影响的缓存失效？区分可达、待验证与实际可用。
4. 三种时间范围切换、跨日和隧道重连时，下载、上传及百分比能否对账？
5. 按版本检查快照间隔、中位数、最长断档和启动偏差。区分脚本启动、提交返回和桌面实际显示。

请用文件名、行号、复现条件、预期行为及最小修复建议说明问题。优先使用模拟时钟、模拟 MCP 响应和合成数据。仅凭源码无法确定真机后台唤醒频率。

## 数据说明

代码引用本机 Loon MCP 接口和外部网络服务。静态审查无需输入任何 Key。不要提交真实密钥、配置、请求记录、节点名称或个人截图。自动化维护入口默认关闭。来源说明见 script.json。

## 审查结果

[阅读刷新与缓存审查报告](REVIEW.md) · 包含五项发现、复现步骤和改进建议。离线复现见 [analysis.mjs](analysis.mjs)，使用 Node.js 24。
