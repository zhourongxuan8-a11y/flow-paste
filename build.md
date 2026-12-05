# Windows 构建与验证

当前版本从 1.2.0 的发布代码恢复，重新打包使用现有的 Electron 45 x64 运行时和原生依赖。日常维护主进程、存储或界面时，可编辑仓库中的对应文件。

1. 用 7-Zip 从 Release 安装包解出 `$PLUGINSDIR/app-64.7z`，再解到 `work/runtime`。确认其中有 `Paste Local.exe` 和 `resources/app.asar`。
2. 在仓库根目录运行 `node scripts/repack.cjs work/runtime work/staged`。`work/staged` 需要是新目录。
3. 在 Windows PowerShell 中运行以下命令，安装包生成在 `release/`。

```powershell
$runtime = (Resolve-Path work/staged).Path
npx --yes electron-builder@26.0.12 --projectDir installer --win nsis --x64 --prepackaged $runtime --publish never
```

如果改了版本号，同步更新两处 `package.json`、设置页显示版本和 EXE 的 Windows 版本资源。原生辅助程序和 Electron 随 1.2.0 安装包保存。

验收时建议用独立 Windows 测试账户。安装后打开 PASTE，在应用设置里开启开机启动，注销并重新登录。确认托盘图标出现，再用快捷键打开历史，测试复制、重命名、收藏和粘贴；最后关闭开机启动并检查下次登录。
