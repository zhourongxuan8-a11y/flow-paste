# 程序架构

| 层 | 位置 | 职责 |
| --- | --- | --- |
| 界面 | `out/renderer/` | 历史卡片、分组、搜索、预览及设置。卡片标题单独保存，链接标题默认显示域名。 |
| 预加载 | `out/preload/index.js` | 通过 Electron contextBridge 开放受限接口，界面经 IPC 请求内置操作。 |
| 主进程 | `out/main/index.js` | 管理托盘、窗口、全局快捷键和登录启动。校验 IPC 请求，协调剪贴板与存储。 |
| 数据线程 | `out/main/database.js` | 独立线程运行 SQLite，负责去重、查询、收藏、容量管理和历史清理。 |
| Windows 辅助程序 | `resources/PasteBridge.exe` | 独立进程，通过标准输入输出和主进程交换 JSON，处理剪贴板变化和回到目标窗口粘贴。 |
| 安装包 | `installer/package.json` | Electron Builder 与 NSIS 配置，生成当前用户安装包、快捷方式及卸载入口。 |

复制后，Windows 辅助程序通知主进程。主进程采集文本、富文本或图片，将记录交给数据线程。界面再通过 IPC 查询历史。粘贴时，主进程按记录类型写入剪贴板，辅助程序向目标窗口发送粘贴。

数据库 `history.sqlite` 与图片目录位于 Windows 用户的 `%APPDATA%\paste-desktop`。自启动使用 `--startup`，登录后运行于托盘；快捷键和托盘可打开面板。额外的自启动请求不会打开第二个实例或弹出面板。

1.2.0 将每页收藏归属改为一次批量查询，容量足够时跳过清理候选查询，并让辅助进程的启动失败进入重试流程。
