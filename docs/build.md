# Windows x64 构建与验证

使用 Windows x64、Node.js 24 和 [1.2.0 安装包](https://github.com/zhourongxuan8-a11y/flow-paste/releases/tag/v1.2.0) 中的 Electron 45 运行时。旧安装包 SHA-256 为 `58B82312F1FE5ABDD3B2451952FF5C1C0062396970F5EDF2A66000F7BD4A3E9B`。

### 可选搜索的运行组件

构建 1.11.0 时，在 source 目录先准备 CPU 运行库。运行以下命令后再打包。运行库随安装器提供，用户另行选择下载模型。构建脚本核对原生文件、JS 和许可文件的哈希，安装包内不包含模型、词表或用户数据。

```powershell
npm install --prefix work/semantic-tools --ignore-scripts --no-audit --no-fund onnxruntime-node@1.22.0 @agnai/sentencepiece-js@1.1.1 esbuild@0.25.10
curl.exe -fsSL https://raw.githubusercontent.com/microsoft/onnxruntime/v1.22.0/LICENSE -o work/semantic-tools/ort-license.txt
curl.exe -fsSL https://raw.githubusercontent.com/microsoft/onnxruntime/v1.22.0/ThirdPartyNotices.txt -o work/semantic-tools/ort-notices.txt
node scripts/semantic-runtime.cjs
```

### 应用运行环境

用 7-Zip 解出安装器中的 `app-64.7z`，再解到 `work/runtime`。若 7-Zip 已直接列出应用文件，直接解到该目录。确认能看到 `work/runtime/Flow Paste Local.exe` 和 `work/runtime/resources/app.asar`。也可使用 1.9.0 运行时，入口为 Flow Paste.exe。测试前另用 asar extract 解出 resources/app.asar，并将 NODE_PATH 指向解出目录中的 node_modules。

在仓库根目录运行 PowerShell。输出目录 `work/staged` 应为新目录。

```powershell
$env:NODE_PATH = (Resolve-Path 'work/runtime/resources/app.asar.unpacked/node_modules').Path
node scripts/test-backup.cjs
node scripts/test-edge.cjs
node scripts/test-motion.mjs
Remove-Item Env:NODE_PATH
node scripts/repack.cjs work/runtime work/staged
npm install --prefix work/tools --no-save rcedit@4.0.1 electron-builder@26.0.12
$version = (Get-Content package.json -Raw | ConvertFrom-Json).version
& 'work/tools/node_modules/rcedit/bin/rcedit-x64.exe' 'work/staged/Flow Paste.exe' --set-file-version $version --set-product-version $version --set-version-string ProductName 'Flow Paste' --set-version-string FileDescription 'Flow Paste' --set-version-string OriginalFilename 'Flow Paste.exe' --set-version-string InternalName 'Flow Paste'
$runtime = (Resolve-Path work/staged).Path
& 'work/tools/node_modules/.bin/electron-builder.cmd' --projectDir installer --win nsis --x64 --prepackaged $runtime --publish never
Get-FileHash release/*Setup.exe
```

发版时同步更新根目录和 installer 中的版本、安装包文件名与设置页版本。安装包使用相同的应用标识和卸载标识，以便原地升级。

## 验证

执行 `node scripts/test-library.cjs` 验证迁移、备份、标签和清理。再在测试环境设置 PASTE_TEST_OUTPUT 为新的截图目录。运行打包后的程序并传入 `--self-test --journey-only`，通过内存剪贴板验证快速回车、星标、标签、快捷搜索、资料卡和截图去重。这个模式使用临时数据，不向目标应用发送按键。再用 --self-test --groups-only，检查历史与常用切换、星标、快捷键、层级和交叉筛选。--self-test --views-only 检查三种视图，--self-test --sidebar-only 检查侧栏。--self-test --workspace-only 使用 138 条样本，检查快捷面板与工作区切换、跨页排序、复制与粘贴、多选、搜索、侧栏和主题。每次自测都使用独立的临时数据目录。

验证布局记忆时，为三次启动指定同一个全新的测试目录 `--data-dir=<绝对路径>`，每次等待进程退出。第一次用 `--self-test --layout-only` 切换到工作区，第二次追加 `--expect-workspace` 检查恢复并切回快捷面板，第三次使用第一次的参数检查快捷面板恢复。

备份测试在临时目录创建两套 SQLite 数据，涵盖图片、富文本、多分组、过期、去重、损坏和容量不足。使用测试账户验证底部与右侧切换、滚动、快捷键、登录启动和跨应用粘贴。解包后逐文件核对 SHA-256，发布时只上传安装器，排除个人数据、备份和构建日志。

修改缩写组件后，在 Windows x64 仓库根目录执行以下命令，再运行打包脚本。

```powershell
$fw='C:\Windows\Microsoft.NET\Framework64\v4.0.30319'
$refs=@('Windows.Foundation','Windows.Media','Windows.Globalization','Windows.Graphics','Windows.Storage') | ForEach-Object {"/r:C:\Windows\System32\WinMetadata\$_.winmd"}
& "$fw\csc.exe" /nologo /target:exe /platform:x64 /optimize+ /codepage:65001 "/r:$fw\System.Runtime.WindowsRuntime.dll" "/r:C:\Windows\Microsoft.NET\assembly\GAC_MSIL\System.Runtime\v4.0_4.0.0.0__b03f5f7f11d50a3a\System.Runtime.dll" $refs /out:resources\Expand.exe native\Expand.cs native\Desktop.cs
```

### 语义搜索自测

设置上文的 NODE_PATH 后执行 `node scripts/test-semantic.cjs`。要验证真实推理，请将固定版本 [E5 文件](https://huggingface.co/Xenova/multilingual-e5-small/tree/761b726dd34fb83930e26aab4e9ac3899aa1fa78) 中的 onnx/model_int8.onnx 和 sentencepiece.bpe.model 放到同一目录 work/e5，运行 `node scripts/test-e5.cjs`。打包后设置 PASTE_TEST_E5 为该目录的绝对路径，PASTE_TEST_OUTPUT 为新的截图目录。运行 `--self-test --semantic-only`，会检查实际搜索、语言筛选和空闲进程退出。追加 `--download-e5` 可单独验证设置页在线下载安装。

## 从 1.8.0 开始发布更新

执行 `node scripts/release-guard.cjs` 和 `node scripts/test-updates.cjs`。构建脚本会核对公开文件清单、二进制哈希、敏感路径和常见令牌。新增文件需人工确认后同步更新 scripts/public-files.json 和 .gitignore。发布前检查暂存区差异和拟推送的提交，示例和截图只用虚构数据。禁止把工作目录、用户目录、备份或日志打包。

保持 package.json 的 name、installer 的 appId、NSIS guid 及 userData 路径不变。用 v主.次.修订 格式创建 GitHub 正式 Release 并标为 Latest，只附加 Flow-Paste-主.次.修订-Windows-x64-Setup.exe。确认 GitHub API 返回该附件的 sha256 摘要。更新信任仓库发布权限，请保护维护者账号。仅推送代码不会触发更新。
