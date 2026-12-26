# Flow Paste 1.6 · 动效研究记录

## 1.12.0 更新

「历史」与「常用」共用一块选中底色，平移用时 215 ms。弹层进入 188 ms，采用 `cubic-bezier(.22,1,.36,1)`，退出 122 ms。关闭时等待当前透明度过渡结束，重新打开会取消上一次清理。模态窗口打开时背景不可操作，关闭后恢复焦点。系统启用减少动态效果时，保留原位淡入淡出与颜色变化。

收藏反馈只在保存后播放，滚动到已收藏的记录时不会重播。复制成功后的反馈作用于卡片内的标记，避免打断列表的位置补偿。可运行 `node scripts/test-motion.mjs` 验证中途重开和取消退出，用 `--self-test --journey-only` 验证设置与快捷搜索的焦点恢复。

以下为 1.6 版本的原始记录。

## 设计取舍

优先保住输入、焦点、浏览位置和粘贴目标。动画只提供移动方向和状态变化的线索。应用继续使用 Electron 45、React 19 和系统已有的 Windows 辅助进程。没有引入新运行依赖，也没有复制外部项目代码。

| 方案 | 优点 | 成本及选择 |
| --- | --- | --- |
| Chromium 合成、CSS、Web Animations | 直接复用当前窗口和虚拟列表，浏览器按屏幕刷新率采样 | 本次采用。优先用透明度、位移和缩放。是否进入独立合成层由运行时决定。 |
| WinUI 与 Windows Composition | 原生视觉树、表达式与关联过渡 | 适合原生窗口。当前卡片是 DOM 元素，无法直接当作 WinUI 元素。保留为后续独立原型。 |
| DirectComposition | 可以控制原生表面的合成与变换 | 需要处理宿主窗口、设备生命周期、命中测试和 DPI。当前没有增加第二套窗口系统。 |
| Motion、React Spring | 具备成熟的调度和物理动画实现 | 当前界面来自编译包，整库集成需调整构建和 React 依赖。仅借鉴调度、速度延续和收敛判定。 |

## 参考实现

本次从 GitHub 获取各项目默认分支的目录和下列固定提交源码，查看项目级许可、存档标志和最近推送日期。检查时均未归档，最近推送代表仓库活动，不能代替稳定版发布与维护承诺。CommunityToolkit 的接口许可字段为 NOASSERTION，已复核 [License.md](https://github.com/CommunityToolkit/Windows/blob/main/License.md) 中的 MIT 条款。各项目的依赖和资源可能另有许可。

| 项目与代码 | 项目许可 | 最近推送 | 源码要点与适用性 |
| --- | --- | --- | --- |
| [microsoft/PowerToys · Transition.cs](https://github.com/microsoft/PowerToys/blob/59825077695e391d915700143c288b145f6bf811/src/common/Common.UI.Controls/Controls/TransientSurface/Transition.cs) | MIT | 2026-12-18 | PowerToys 的临时表面按来源边缘选择进入和退出方向，作为面板方向规则。 |
| [microsoft/WinUI-Gallery · ConnectedAnimationPage.xaml.cs](https://github.com/microsoft/WinUI-Gallery/blob/4b8855ba14c7c971feefae91abd5d2c86dfd9b5e/WinUIGallery/Samples/ConnectedAnimation/ConnectedAnimationPage.xaml.cs) | MIT | 2026-12-18 | WinUI Gallery 在导航前准备关联动画，用于理解卡片到详情的空间关系。 |
| [Flow-Launcher/Flow.Launcher · MainWindow.xaml.cs](https://github.com/Flow-Launcher/Flow.Launcher/blob/411d957f72243d40369bc9dd89c4df559f24f9eb/Flow.Launcher/MainWindow.xaml.cs) | MIT | 2026-12-18 | Flow Launcher 把文本框焦点和窗口激活分开处理。按键路径优先恢复焦点。 |
| [lepoco/wpfui · TransitionAnimationProvider.cs](https://github.com/lepoco/wpfui/blob/35eae0e6975625ac3ff4b3426e89dcae66c8da06/src/Wpf.Ui/Animations/TransitionAnimationProvider.cs) | MIT | 2026-11-17 | WPF UI 提供受限的过渡类型、时长和降级入口，适合参考接口设计。 |
| [AvaloniaUI/Avalonia · PageSlide.cs](https://github.com/AvaloniaUI/Avalonia/blob/42413f0d2651663679d924f5c0a9601c214bd08f/src/Avalonia.Base/Animation/PageSlide.cs) | MIT | 2026-12-18 | Avalonia 的页面切换在完成前检查取消信号，避免旧任务隐藏新页面。 |
| [motiondivision/motion · batcher.ts](https://github.com/motiondivision/motion/blob/95c12c662dafdc03a923567d930a132b33e585f4/packages/motion-dom/src/frameloop/batcher.ts) | MIT | 2026-12-15 | Motion 将读取、更新、渲染分阶段执行，没有工作时停止调度。 |
| [pmndrs/react-spring · SpringValue.ts](https://github.com/pmndrs/react-spring/blob/40c3ce882117b05f8f597e00026ba385d218bc04/packages/core/src/SpringValue.ts) | MIT | 2026-12-18 | React Spring 保留运动过程中的速度，用于重新定向。 |
| [CommunityToolkit/Windows · AnimationBuilder.cs](https://github.com/CommunityToolkit/Windows/blob/4df8700d6503951ef2325caad6fc9dc950d27713/components/Animations/src/Builders/AnimationBuilder.cs) | MIT | 2026-12-16 | CommunityToolkit 将开始动画与取消令牌关联，适合参考资源释放。 |
| [motiondivision/motion · spring.ts](https://github.com/motiondivision/motion/blob/95c12c662dafdc03a923567d930a132b33e585f4/packages/motion-dom/src/animation/generators/spring.ts) | MIT | 2026-12-15 | Motion 区分弹簧静止位移与静止速度，并按阻尼情况求解。 |
| [microsoft/PowerToys · MainWindow.xaml.cs](https://github.com/microsoft/PowerToys/blob/59825077695e391d915700143c288b145f6bf811/src/modules/cmdpal/Microsoft.CmdPal.UI/MainWindow.xaml.cs) | MIT | 2026-12-18 | PowerToys Command Palette 将原生窗口创建与显示分开，原生遮蔽策略需另测焦点和辅助功能。 |

## 平台与产品依据

- [Fluent 时间与曲线](https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing) 说明进入和退出可用不同的时间与曲线。高频列表采用短反馈，退出比进入更快。
- [Windows Composition](https://learn.microsoft.com/en-us/windows/uwp/graphics/composition-animation) 与 [DirectComposition 架构](https://learn.microsoft.com/en-us/windows/win32/directcomp/architecture-and-components) 解释视觉对象、合成树和 DWM 的职责。Electron 的 DOM 仍交给 Chromium。
- [Apple WWDC · Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/) 展示重定向时的速度延续。用于方向键连续越界和布局重排。横向对比 iOS 和 macOS 时只取公开设计思路。
- [Raycast 导航手册](https://manual.raycast.com/navigation) 用于研究键盘优先操作。未假定产品内部动画引擎或精确参数。
- [Electron 窗口选项](https://www.electronjs.org/docs/latest/api/structures/browser-window-options)、[WebContents](https://www.electronjs.org/docs/latest/api/web-contents/)、[渲染性能](https://web.dev/articles/animations-and-performance/)、[Element.animate](https://developer.mozilla.org/en-US/docs/Web/API/Element/animate) 用于核对可见性、重绘和浏览器动效边界。

## 设计系统

公共配置在 [motion.js](../out/renderer/motion.js)，样式在 [motion.css](../out/renderer/motion.css)。按压 76 ms、快速反馈 108 ms、弹层进入 168 ms、退出 122 ms、页面变化 182 ms。CSS 从当前插值反向，退出层设为 inert，避免截获下一次点击。常用语编辑器、设置、筛选、菜单和提示共享节奏。系统启用减少动态效果后停用运动与平滑滚动，保留选择和状态。

弹簧使用质量 1、刚度 980、阻尼 55，输入单位为 CSS 像素和秒。解析计算位移与速度，按每秒 120 个采样点生成短关键帧。播放由 Web Animations 接管。位移小于 0.35 px 且速度小于 6 px/s 时收敛，另设时长上界。每个运动目标独立管理，重新定向时读取旧动画当前时间，保留位移和速度，限制位移幅度。没有常驻的动画循环。

常规唤起只移动 7 至 10 px，贴边滑出 22 px。点击关闭有可取消的退出反馈，Esc、失焦、全局热键关闭和粘贴直接释放窗口。高精度滚动优先保留设备自身惯性，较大的整数滚轮增量使用短缓动。滚动与方向键冲突时键盘优先。方向键只在越界时移动视口。

## 后续验证

优先保留真实按键到屏幕呈现、混合 DPI、多显示器和图片压力测试。页面绘制回调只表示调度机会。版本间比较时应控制显示模式、系统负载、输入方式和隐藏间隔，记录分位数与最长等待。
## 1.5.1 与 1.6.0 实测

单屏，系统报告 165 Hz、200% 缩放。每个测试实例使用独立数据目录和 10,000 条虚拟文本。两版都在本次测试期间重新运行，统一从应用内部显示流程计时到渲染端连续两次绘制回调后回报，排除每轮初次显示。数据没有包含系统热键分发、屏幕实际呈现和完整动画时长。

| 场景 | 1.5.1 | 1.6.0 |
| --- | --- | --- |
| 70 ms 后重开 52 次，中位数 / 最慢 | 24.25 / 41.9 ms | 24.3 / 41.5 ms |
| 650 ms 后重开 11 次，中位数 / 最慢 | 24.4 / 27.2 ms | 24.8 / 25.5 ms |
| 主面板非空搜索 9 次，中位数 | 61 ms | 39 ms |
| 横向滚动 180 帧，第 95 百分位间隔 | 6.1 ms | 6.1 ms |
| 纵向滚动 180 帧，第 95 百分位间隔 | 6.2 ms | 6.2 ms |
| 选中记录 72，保存备注后 | 回到记录 0，滚动归零 | 保留记录 72 和 13,500 px 位置 |
| 从第一条连续下移 8 次 | 焦点落在页面主体 | 焦点与选中项同为记录 8 |

搜索从输入事件开始，到绘制回调观察到结果提交。旧版检测列表替换，新版检测查询序号变化。测试包括相同的输入与回删序列。滚动每帧移动 75 个逻辑像素。较早的一轮 1.5.1 测试有 5 次超过 200 ms 的回调，本轮新旧版本都未复现。该现象仍需追踪。单次对照无法证明提升了所有硬件上的帧率。

### 复测

运行 `node scripts/test-motion.mjs` 和 `node scripts/test-edge.cjs`。需要桌面回放时，将 [回放入口](../scripts/motion-replay.cjs) 复制到**独立构建副本**的 `out/main/chunks/selftest-BcnHpp9S.js`，按构建说明重新打包。用 `--self-test` 和 `--data-dir=全新测试目录` 启动该副本。回放结果写入测试目录，正常安装包不包含此入口。
