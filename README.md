# Liquid Glass Theme for DeepSeek Harness

[中文说明](#中文说明) · [MIT License](LICENSE)

An optional liquid-glass appearance plugin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness). It turns the navigation and control layers into frosted, light-catching glass while keeping your conversation content readable. Your built-in Harness themes stay untouched and can be used at any time.

## Features

- **Night sea / Morning mist** — dark mode becomes a graphite-blue night sea; light mode becomes a pale morning mist.
- **Accent color** — six ready-made swatches plus a custom color picker, with contrast-aware primary buttons and focus rings.
- **Glass material controls** — overall opacity, backdrop blur, corner radius and ambient light strength.
- **Per-region opacity** — both sidebars, header, composer and overlays can be tuned independently.
- **Quick studio** — open **Liquid glass** at the bottom of the sidebar to adjust everything with a live preview. The same controls are available on the plugin's configuration area.
- **Plugin-level persistence** — appearance values are volatile plugin config stored in the active Harness profile, not in browser `localStorage`. Browsers using the same profile share them. A one-time migration moves old browser-local values into the plugin config.
- **Accessibility** — keyboard focus stays inside the quick dialog and returns to its trigger; reduced-motion preferences and the in-plugin motion switch are honored; focus and button contrast are derived from the selected accent.
- **No install scripts and no runtime dependencies.**

## Compatibility

- DeepSeek Harness **0.3.0-rc.5** (the exact version this release was built and tested against), Windows desktop.
- The plugin uses the current Harness UI structure to acquire its glass surfaces. Major Harness UI updates may require a plugin update; the manifest intentionally pins the tested Harness version for now.
- Tested visual scope: both sidebars (left navigation and the right-side panel for context, task manager and similar tabs), workspace header, main conversation panel, conversation header, composer, menus, and the appearance studio. The Windows titlebar controls sit on the glass canvas. Empty-session hero and plugin-specific inner pages mostly follow Harness theme tokens.
- This is a CSS material (blur, saturation, edge highlights, soft shadows, ambient color). It does not use WebGL refraction.

## Install

Use the prebuilt release tarball (recommended):

```sh
dsh plugin --profile desktop add https://github.com/Kevin661-end/dsh-liquid-glass/releases/download/v1.1.3/dsh-liquid-glass-theme.tgz
```

Or install from the GitHub repository source:

```sh
dsh plugin --profile desktop add github:Kevin661-end/dsh-liquid-glass
```

You can also add the repository or tarball URL from Harness's **Plugins → Add plugin** UI. The profile name may differ; `desktop` is the name used by the Windows desktop app.

After installing, enable **Liquid glass** in the Plugins page if needed. Open **Liquid glass** at the bottom of the sidebar for the quick studio.

## Turn it off

Open the Liquid glass studio and switch **Enable liquid glass** off. Harness immediately returns to the built-in theme. The built-in **Settings → Appearance** still controls light, dark or system mode.

## Options

| Option | Range | Default |
| --- | --- | --- |
| Accent color | 6 presets or custom `#rrggbb` | `#4c9aff` (Ice blue) |
| Overall opacity | 20–100% | 100% |
| Background blur | 4–40 px | 22 px |
| Corner radius | 8–36 px | 24 px |
| Ambient light | 0–100% | 70% |
| Sidebar / header / composer opacity | 0–100% (scaled by overall opacity) | 62 / 55 / 78% |
| Overlay opacity | minimum 94% for legibility | 86% |
| Motion | on / off | on |

**Reset appearance** restores the visual defaults above without changing the on/off state. If Harness rejects a config write, the studio shows that the change is only active for this session instead of pretending it was saved.

## Development

```sh
node build.cjs      # regenerate client.js from src/client.template.js + src/glass.css
```

The plugin is plain ESM with a prebuilt `client.js`; no install-time build is needed. The `index.js` host half declares the volatile config schema and `client.js` owns the rendering and live settings sync.

Issues and suggestions are welcome in [GitHub Issues](https://github.com/Kevin661-end/dsh-liquid-glass/issues).

---

## 中文说明

一个可选的 DeepSeek Harness 液态玻璃外观插件。它把导航和控制层做成带模糊、高光和环境光反射感的磨砂玻璃，同时保持对话正文清晰可读；不会替换 Harness 内置主题，可以随时关闭。

### 主要特性

- **夜海 / 晨雾**：深色模式是石墨蓝的夜海，浅色模式是雾白的晨雾。
- **主色选择**：六种预设色加自定义颜色；主按钮和焦点轮廓会按所选颜色自动调整对比度。
- **材质调节**：整体浓度、背景模糊、圆角、环境光强度。
- **分区域不透明度**：侧边栏、顶栏、输入框、弹层分别调节；弹层保留最低 94% 的不透明度保证文字可读。
- **快捷外观面板**：侧边栏底部「液态玻璃」打开，即可边看边调；插件配置区也有同一套设置。
- **真正的插件配置持久化**：外观值保存为当前 Harness profile 的 volatile 插件配置，不使用浏览器 localStorage；同 profile 下的浏览器共享设置，旧浏览器设置会一次性迁移进去。
- **可访问性**：快捷面板支持 Tab 焦点循环、Esc 关闭、焦点归还；系统「减少动态效果」和面板动效开关都会生效。
- **无安装脚本、无运行时依赖。**

### 兼容性

本版本针对 **DeepSeek Harness 0.3.0-rc.5**（Windows 桌面）制作并测试。玻璃外观依赖当前版本的界面结构；Harness 大幅更新界面后可能需要更新插件，因此当前 manifest 精确锁定测试过的版本。主要玻璃化范围是左右两侧栏（左侧导航与右侧的上下文、任务管理等面板）、工作区顶栏、主对话面板、会话顶栏、输入框、菜单及外观面板；Windows 标题栏窗口按钮也直接浮在玻璃画布上。新会话首页和部分插件内页主要沿用 Harness 的原主题样式。

### 安装

推荐使用预构建的 GitHub Release 包：

```sh
dsh plugin --profile desktop add https://github.com/Kevin661-end/dsh-liquid-glass/releases/download/v1.1.3/dsh-liquid-glass-theme.tgz
```

或者直接从源码仓库安装：

```sh
dsh plugin --profile desktop add github:Kevin661-end/dsh-liquid-glass
```

也可以在 Harness 的 **插件 → 添加插件** 中填写仓库或 tarball 地址。`desktop` 是 Windows 桌面版 profile 名称，其他环境请换成自己的 profile。

安装后在插件页确认「液态玻璃」已启用；侧边栏底部的「液态玻璃」是快捷外观入口。

### 关闭与卸载

在液态玻璃面板里关闭「启用液态玻璃」即可立刻回到原主题。完全移除可在 Harness 插件页禁用或卸载。

### 许可证

[MIT](LICENSE) © 2026 Kevin661-end
