# Loon Radar · Scripting 通用分享版

在 iPhone 或 iPad 的 Scripting 小组件里查看 Loon 隧道流量、节点延迟、出口 IP 和 12 个平台的检测结果。

**[一键导入最新版](https://www.scripting.fun/import_scripts/?urls=%5B%22https%3A%2F%2Fgithub.com%2Fzinhan666%2FLoonRadar%2Freleases%2Flatest%2Fdownload%2FLoonRadar-Share.scripting%22%5D)**　·　[直接下载最新版](https://github.com/zinhan666/LoonRadar/releases/latest/download/LoonRadar-Share.scripting)　·　[中文使用说明](USAGE.md)　·　[历史版本](https://github.com/zinhan666/LoonRadar/releases)

在 Safari 打开导入链接。运行 **Loon Radar Share 504**，验证自己的 Loon MCP Key，在「测速」页选择测速组。添加 Scripting 小组件时选同名脚本，参数留空。504 是实例名。手动测速会消耗流量，自动化维护默认关闭。

## v5.2.18 更新

- 设置页分为「概览」「测速」「诊断」「设置」。首次使用先验证 Key，之后直接打开概览。
- 在概览切换流量范围、刷新排行或展开完整节点名。在测速页可直接查看延迟毫秒数。
- 旧版组件连续两次未响应后，可在 20 分钟后追加一次恢复请求。六个 AI 平台都可在预算不足后优先补测，实际执行时间由系统调度。
- [定时维护](USAGE.md#可选定时维护)默认关闭。保留现有远程资源地址和脚本名称。

## 桌面实拍

以下为早期版本的实拍，展示四种布局。当前版本的按钮和时间显示略有不同。

| 小号 | 中号 |
| :---: | :---: |
| <img src="https://raw.githubusercontent.com/zinhan666/LoonRadar/2d541e2fa0ecc59fce0a85fe512a019e01bc3046/radar-small.jpg" alt="小号，测速组、延迟及分流地区" width="225"> | <img src="https://raw.githubusercontent.com/zinhan666/LoonRadar/2d541e2fa0ecc59fce0a85fe512a019e01bc3046/radar-medium.jpg" alt="中号，流量、内存和策略地区" width="490"> |

| 大号 | 竖屏超大号 |
| :---: | :---: |
| <img src="https://raw.githubusercontent.com/zinhan666/LoonRadar/2d541e2fa0ecc59fce0a85fe512a019e01bc3046/radar-large.jpg" alt="大号，出口、测速、流媒体和 AI 服务" width="410"> | <img src="./radar-portrait-v5.2.9.jpg" alt="竖屏超大号，节点下载、上传与占比" width="360"> |

## 参考与致谢

| 作者与作品 | Loon Radar 参考的内容 | 对应文件 |
| --- | --- | --- |
| lylywayr、ErrBin · Egern 网络诊断雷达 | 平台公开检测页面、IP 风险评分权重 | [检测](checks.ts) · [评分](exit.ts) |
| BiaoerD · NetSpeed 10s | 10 秒手动下载测速、分秒统计与结果展示思路 | [设置](index.tsx) · [测速](client.ts) |
| MaYIHEI · Paperclip | 按需追加诊断样本和多源核对思路 | [样本](probes.ts) · [设置](index.tsx) |
| number5meme · [Loon Probe](https://github.com/number5meme/Loon/tree/main/Plugin/LoonProbe) | 早期多线路监控、图例及对比布局的设计参考，当前桌面以节点流量展示为主 | [组件](widget.tsx) |

前三项按[脚本描述](script.json)、源码注释和设置页署名列出。感谢原作者分享。平台名称与图标用于识别对应服务。

## 安装与更新

- 收藏上面的固定导入链接。每次发布后重新打开，在 Scripting 中确认导入。升级前请备份个人修改，脚本不主动检查更新。Scripting 远程资源设置见 [使用说明](USAGE.md)。
- 固定入口跟随 GitHub 标记为 Latest 的正式版。若下载跳转受阻，可用 [main 分支备用包](https://raw.githubusercontent.com/zinhan666/LoonRadar/main/LoonRadar-Share.scripting)，导入前请核对版本。
- [v5.2.18 发布说明](https://github.com/zinhan666/LoonRadar/releases/tag/v5.2.18) · [导入指定版 v5.2.18](https://www.scripting.fun/import_scripts/?urls=%5B%22https%3A%2F%2Fgithub.com%2Fzinhan666%2FLoonRadar%2Freleases%2Fdownload%2Fv5.2.18%2FLoonRadar-Share.scripting%22%5D) · [下载 v5.2.18](https://github.com/zinhan666/LoonRadar/releases/download/v5.2.18/LoonRadar-Share.scripting)
- 请选择 .scripting 安装包。GitHub 自动生成的 Source code 和 Code → Download ZIP 是仓库源码。图标已打包在安装包内。

<details>
<summary>维护者发布约定</summary>

1. 校验通用版脚本版本、资源和文件清单，更新 main 中的 LoonRadar-Share.scripting 和相应说明。首页只保留最新正式版的更新摘要，旧版记录保留在 Releases。
2. 为对应提交创建独立版本标签。在每次正式 Release 附加同名文件 LoonRadar-Share.scripting，记录该版本 SHA-256。不要替换历史附件。
3. 将正式版设为 Latest。检查固定地址最终跳转的标签，并对比下载哈希。预发布版不接管此入口。

</details>

<details>
<summary>开发者指南与审查清单</summary>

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

1. 手动刷新与多个尺寸同时启动时，哪些路径会推迟或重复 5 分钟补测和 10 分钟常规刷新？
2. 20 分钟逾期恢复对重载失败、未提交、旧快照和并发写入的处理是否正确？
3. 12 个平台在策略变化后是否只使受影响的缓存失效？区分可达、待验证与实际可用。
4. 三种时间范围切换、跨日和隧道重连时，下载、上传及百分比能否对账？
5. 按版本检查快照间隔、中位数、最长断档和启动偏差。区分脚本启动、提交返回和桌面实际显示。

请用文件名、行号、复现条件、预期行为及最小修复建议说明问题。优先使用模拟时钟、模拟 MCP 响应和合成数据。仅凭源码无法确定真机后台唤醒频率。

</details>

## 数据说明

代码引用本机 Loon MCP 接口和外部网络服务。静态审查无需输入任何 Key。不要提交真实密钥、配置、请求记录、节点名称或个人截图。自动化维护入口默认关闭。来源说明见 script.json。

## 审查结果

[阅读刷新与缓存审查报告](REVIEW.md) · 包含修复说明、回归用例和验证边界。离线复现见 [analysis.mjs](analysis.mjs)，使用 Node.js 24。
