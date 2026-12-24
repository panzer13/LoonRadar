# Loon Radar · Scripting 通用分享版

在 iPhone 或 iPad 的 Scripting 小组件里查看 Loon 隧道流量、节点延迟、出口 IP 和 12 个平台的检测结果。

**[一键导入最新版](https://www.scripting.fun/import_scripts/?urls=%5B%22https%3A%2F%2Fgithub.com%2Fzinhan666%2FLoonRadar%2Freleases%2Flatest%2Fdownload%2FLoonRadar-Share.scripting%22%5D)**　·　[直接下载最新版](https://github.com/zinhan666/LoonRadar/releases/latest/download/LoonRadar-Share.scripting)　·　[中文使用说明](USAGE.md)　·　[历史版本](https://github.com/zinhan666/LoonRadar/releases)

在 Safari 打开导入链接。运行 **Loon Radar Share 504**，验证自己的 Loon MCP Key，选择测速组。添加 Scripting 小组件时选同名脚本，参数留空。504 是实例名。手动测速会消耗流量，自动化维护默认关闭。

## 安装与更新

- 收藏上面的固定导入链接。每次发布后重新打开，在 Scripting 中确认导入。升级前请备份个人修改，已安装的脚本不会自动更新。
- 固定入口跟随 GitHub 标记为 Latest 的正式版。若下载跳转受阻，可用 [main 分支备用包](https://raw.githubusercontent.com/zinhan666/LoonRadar/main/LoonRadar-Share.scripting)，导入前请核对版本。
- [v5.2.0 发布说明](https://github.com/zinhan666/LoonRadar/releases/tag/v5.2.0) · [导入指定版 v5.2.0](https://www.scripting.fun/import_scripts/?urls=%5B%22https%3A%2F%2Fgithub.com%2Fzinhan666%2FLoonRadar%2Freleases%2Fdownload%2Fv5.2.0%2FLoonRadar-Share.scripting%22%5D) · [下载 v5.2.0](https://github.com/zinhan666/LoonRadar/releases/download/v5.2.0/LoonRadar-Share.scripting)
- 请选择 .scripting 安装包。GitHub 自动生成的 Source code 和 Code → Download ZIP 是仓库源码。图标已打包在安装包内。

<details>
<summary>维护者发布约定</summary>

1. 校验通用版脚本版本、资源和文件清单，更新 main 中的 LoonRadar-Share.scripting 和相应说明。保留已有版本直链。
2. 为对应提交创建独立版本标签。在每次正式 Release 附加同名文件 LoonRadar-Share.scripting，记录该版本 SHA-256。不要替换历史附件。
3. 将正式版设为 Latest。检查固定地址最终跳转的标签，并对比下载哈希。预发布版不接管此入口。

</details>

## v5.2.0 更新

- 同一目标尺寸一直没有启动时，跨尺寸恢复最多主动请求两次。新增启动偏差 P95、未确认次数和提交率。
- 预算紧张时先测一个平台，连续跳过后尝试复用近期基础数据。设置页区分检测记录、有效证据与失败退避。
- 下载、上传分别复核。流量变化期间标记「变化中」，在明细里解释未归属原因。
- [v5.1.9 历史版本](https://github.com/zinhan666/LoonRadar/releases/tag/v5.1.9) · [自动回归测试](https://github.com/zinhan666/LoonRadar/actions)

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

[阅读刷新与缓存审查报告](REVIEW.md) · 包含5.2.0 修复说明、回归用例和验证边界。离线复现见 [analysis.mjs](analysis.mjs)，使用 Node.js 24。
