# Loon Radar 使用说明

**[一键导入最新版](https://www.scripting.fun/import_scripts/?urls=%5B%22https%3A%2F%2Fgithub.com%2Fzinhan666%2FLoonRadar%2Freleases%2Flatest%2Fdownload%2FLoonRadar-Share.scripting%22%5D)**　·　[下载最新版 .scripting](https://github.com/zinhan666/LoonRadar/releases/latest/download/LoonRadar-Share.scripting)　·　[历史版本](https://github.com/zinhan666/LoonRadar/releases)

## 更新与回退

固定链接每次打开时获取 GitHub 最新正式版。更新前备份个人修改，重新打开一键导入链接，确认同名脚本更新后运行一次，核对设置页版本和测速组。若生成了副本，重新检查桌面组件绑定。系统不会因仓库更新而自动替换手机上的脚本。

需要回退时，在历史版本中选择对应标签，下载该版 Assets 下的 LoonRadar-Share.scripting。不同版本的附件名称相同，请根据标签及校验值辨别。回退前备份现有脚本及必要设置，旧版可能无法读取新版缓存。

[v5.1.9 发布页](https://github.com/zinhan666/LoonRadar/releases/tag/v5.1.9)　·　[仅导入 v5.1.9](https://www.scripting.fun/import_scripts/?urls=%5B%22https%3A%2F%2Fgithub.com%2Fzinhan666%2FLoonRadar%2Freleases%2Fdownload%2Fv5.1.9%2FLoonRadar-Share.scripting%22%5D)　·　[下载 v5.1.9](https://github.com/zinhan666/LoonRadar/releases/download/v5.1.9/LoonRadar-Share.scripting)

## 1　安装

先在同一台设备上安装 Scripting 和 Loon，启动 Loon 隧道。请使用自己的 Loon MCP 访问令牌。无需 GitHub 账号。

1. 在 iPhone 或 iPad 的 Safari 中打开上方「一键导入 Scripting」。
2. 确认打开 Scripting，核对导入来源和脚本名称后完成导入。若页面未跳转，尝试页面上的重试按钮。
3. 如果所在浏览器拦截跳转，点「下载最新版 .scripting」，在「文件」App 的下载目录中找到 LoonRadar-Share.scripting，轻点打开，或从分享菜单选择 Scripting。不要解压文件。
4. 在 Scripting 脚本列表运行 **Loon Radar Share 504**。核对设置页与所选发布版本是否一致。如果出现同名覆盖提示，请先备份自己修改过的脚本。

## 2　连接本机 Loon

1. 在 Loon 的 MCP 设置中开启本机服务，复制自己的访问令牌。脚本连接 127.0.0.1:9270，无需把服务开放到公网。
2. 在脚本「设置 MCP Key」粘贴令牌，点「验证并保存 Key」。验证成功后保存在设备钥匙串。请勿把令牌发到 GitHub 或截图分享。
3. 在「测速策略组」点「读取并选择测速组」，选你实际使用的组。选择只指定测速目标，不会切换 Loon 当前策略。
4. 点「手动刷新基础信息」。确认能看到流量和请求数据。如希望立即填充平台卡片，在 Wi-Fi 下点一次「完整联网检测」。这会访问外部服务。
5. 返回桌面，长按空白处进入编辑状态，添加 Scripting 小组件。长按组件选择「编辑小组件」，脚本选 **Loon Radar Share 504**，参数留空。每块组件分别绑定。

## 3　日常使用

| 想查看或更新的内容 | 操作 |
| --- | --- |
| 基础数据 | 点标题旁的刷新图标。时间表示基础快照时间，各分区可有独立采集时间。 |
| 节点流量 | 在带流量图的布局点统计范围，依次切换当前隧道、今日、近 24 小时。详细数字见「查看节点流量明细」。 |
| IP 和 DNS | 在设置页点「仅重查 IP」，或使用大尺寸底部的 IP 检测入口。纯净度为估算。 |
| 流媒体或 AI | 点对应分区标题旁的刷新图标。需要判断依据时点「查看 12 个平台的检测依据」。可达不代表已解锁，≈ 表示地区推断。 |
| 节点延迟与下载 | 在带测速卡片的布局点左侧测延迟，右侧做 4 MiB 轻测。设置页可手动发起约 10 秒深测，默认 64 MiB，可选 32、64、128 MiB。 |

**范围与单位**　今日从设备本地午夜开始，近 24 小时为滚动范围。当前隧道统计可能随重连重置。节点占比分母为该范围的下载与上传合计，条形长度按相对流量比较。明细受 Loon 可查询记录限制，部分或待复核结果只作参考。

**网络与隐私**　测速需要相应的 Loon MCP 脚本执行权限，下载达到预算即停止，协议开销另计。平台、出口与测速服务可以看到请求的来源 IP。指定 IP 核对会额外发送查询地址，请阅读设置页提示再决定是否启用。日常刷新无需开启自动化维护，脚本不会自行注册 Cron。

## 4　刷新与排查

基础刷新目标约 15 分钟，有待补平台时可缩短到约 5 分钟，遇到失败会退避。实际执行由系统调度。20 分钟逾期恢复需要脚本获得执行机会，无法保证桌面在固定时刻重绘。

| 现象 | 建议按顺序检查 |
| --- | --- |
| 导入链接打不开 | 用 Safari 打开，确认已安装 Scripting。若 Release 跳转受阻，改用 [GitHub 文件页](https://github.com/zinhan666/LoonRadar/blob/main/LoonRadar-Share.scripting) 的下载按钮。 |
| 授权失败或无数据 | 核对 Loon 隧道、本机 MCP 地址、令牌和读取权限，重新验证。不要在其他设备上使用这台设备的本机地址。 |
| 测速组空白 | 检查策略组读取权限，重新选择有效策略组。只有使用相关功能时才按需授权。 |
| 仍显示旧版或旧快照 | 核对绑定名称和空参数。点「核对桌面绑定 · 显示四位编号」，再点「重读各尺寸提交记录」。比较桌面编号、提交版本和快照时间。必要时点「强制重读基础数据并请求刷新」。 |
| 部分平台长期待更新 | 先点对应分区刷新，再查「查看最新刷新记录」。基础读取耗时过长可能跳过平台检测。 |
| 时间间隔不规律 | 展开「各尺寸常规快照间隔」。提交返回只说明脚本提交调用已完成，不能证明桌面已经重绘。 |

## 5　版本与校验

- v5.1.9 安装包 SHA-256 为 `cb26809b9c513fbf9adb57b0e1d8044f5bff001618d946873a168e6da07a2bb3`。
- [查看本版已知问题和离线测试](REVIEW.md)　·　[返回仓库首页](README.md)
