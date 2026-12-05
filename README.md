# PASTE Local

Windows 本地剪贴板管理器。使用默认快捷键 `Ctrl + Alt + V` 打开历史，右键记录并选择「预览与编辑」即可分别修改卡片标题和原始内容。

## 安装

在 [v1.2.0 Release](../../releases/tag/v1.2.0) 下载 `Paste-Local-1.2.0-Windows-x64-Setup.exe`。安装包适用于 Windows x64，内含运行时。

- SHA-256：`58B82312F1FE5ABDD3B2451952FF5C1C0062396970F5EDF2A66000F7BD4A3E9B`
- 安装包未签名。安装器内容与构建产物逐文件比对通过。开机启动与剪贴业务通过模拟 Windows 接口的集成测试，实际登录和跨应用粘贴仍待 Windows 桌面验收。

## 代码与构建

[下载完整归档](Paste-Local-1.2.0-Code-and-Architecture.zip)，解压后可以查看目录结构并按构建说明重新打包。

`out/` 是从已发布的 1.2.0 Windows 程序包恢复的 JavaScript、HTML 和 CSS。其中主进程、数据库和预加载代码可直接阅读，界面代码为编译后的 React bundle。原始 TypeScript/React 工程和原生辅助程序源码目前未找到。`resources/` 保存现有辅助程序和图标。

- [程序架构](architecture.md)
- [Windows 构建与验证](build.md)

