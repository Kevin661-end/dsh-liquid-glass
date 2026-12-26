window.__ModuleLoader__.load({
  id: 'dsh-liquid-glass-theme',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const useSyncExternalStore = React.useSyncExternalStore

    const PLUGIN_ID = 'dsh-liquid-glass-theme'
    const CONFIG_NAMESPACE = 'liquid-glass'
    const LEGACY_STORAGE_KEY = 'dsh.liquid-glass.settings.v2'
    const CSS = /*__GLASS_CSS__*/
    const DEFAULTS = Object.freeze({
      enabled: true,
      accent: '#4c9aff',
      opacity: 100,
      blur: 22,
      radius: 24,
      glow: 70,
      sidebarOpacity: 62,
      headerOpacity: 55,
      composerOpacity: 78,
      overlayOpacity: 86,
      motion: true,
    })
    const SWATCHES = Object.freeze([
      { value: '#4c9aff', zh: '冰蓝', en: 'Ice blue' },
      { value: '#36b9c8', zh: '青岚', en: 'Aqua' },
      { value: '#8c7bfa', zh: '暮紫', en: 'Violet dusk' },
      { value: '#e47fa4', zh: '玫瑰', en: 'Rose quartz' },
      { value: '#e3a15b', zh: '琥珀', en: 'Amber' },
      { value: '#48b784', zh: '松绿', en: 'Jade' },
    ])

    const TEXT = {
      zh: {
        title: '液态玻璃',
        quickLabel: '液态玻璃外观',
        subQuick: '拖动即预览 · 修改自动保存到 Harness 插件配置',
        subInline: '全局外观 · 修改即时生效并写入 Harness 插件配置',
        enabled: '启用液态玻璃',
        enabledHintOn: '原主题仍然保留，可随时关闭回到原主题',
        enabledHintOff: '当前显示 Harness 原主题',
        appearance: '外观氛围',
        mode: '浅色 / 深色',
        modeLight: '浅色 · 晨雾',
        modeDark: '深色 · 夜海',
        modeSystem: '跟随系统',
        accent: '主色',
        accentHint: '作用于高光、选中态和主要按钮',
        material: '玻璃质感',
        opacity: '整体浓度',
        blur: '背景模糊',
        radius: '圆角',
        glow: '环境光强度',
        regions: '分区域不透明度',
        regionsHint: '整体浓度会与分区域数值相乘；弹层保留 94% 的最低不透明度，其余区域可以调到完全透明。',
        sidebar: '侧边栏（左右）',
        header: '顶栏',
        composer: '输入框',
        overlay: '弹层',
        motion: '界面动效',
        motionHint: '悬停、按压和面板出现的轻微过渡',
        reset: '恢复默认外观',
        resetTitle: '恢复默认颜色、透明度、模糊、圆角和环境光；不改变启用状态',
        autoSave: '自动保存到 Harness 插件配置',
        notSaved: '未能写入插件配置，当前更改仅在本次会话生效',
        closed: '关闭',
        entryOn: '已启用',
        entryOff: '原主题',
        summaryOn: '已启用 · 夜海 / 晨雾随 Harness 外观切换',
        summaryOff: '已关闭 · 当前显示 Harness 原主题',
        customColor: '自定义',
        dialogLabel: '液态玻璃外观设置',
        presetColor: '主色',
      },
      en: {
        title: 'Liquid glass',
        quickLabel: 'Liquid glass appearance',
        subQuick: 'Drag for live preview · Changes save to Harness plugin config',
        subInline: 'Global appearance · Applies live and saves to Harness plugin config',
        enabled: 'Enable liquid glass',
        enabledHintOn: 'Your original themes stay available; switch off anytime',
        enabledHintOff: "Harness's original theme is currently showing",
        appearance: 'Mood & color',
        mode: 'Light / dark',
        modeLight: 'Light',
        modeDark: 'Dark',
        modeSystem: 'System',
        accent: 'Accent color',
        accentHint: 'Tints highlights, selected states, and primary buttons',
        material: 'Glass material',
        opacity: 'Overall opacity',
        blur: 'Background blur',
        radius: 'Corner radius',
        glow: 'Ambient light',
        regions: 'Per-region opacity',
        regionsHint: 'Overall opacity scales each region. Overlays keep a 94% minimum; the other regions can become fully transparent.',
        sidebar: 'Sidebars',
        header: 'Header',
        composer: 'Composer',
        overlay: 'Overlays',
        motion: 'Interface motion',
        motionHint: 'Subtle transitions for hover, press, and panel entry',
        reset: 'Reset appearance',
        resetTitle: 'Restore default color, opacity, blur, radius, and ambient light without changing whether glass is enabled',
        autoSave: 'Saved to Harness plugin config',
        notSaved: 'Not saved to plugin config — changes apply to this session only',
        closed: 'Close',
        entryOn: 'On',
        entryOff: 'Original',
        summaryOn: 'On · Night sea / Morning mist follows Harness appearance',
        summaryOff: "Off · Harness's original theme is showing",
        customColor: 'Custom',
        dialogLabel: 'Liquid glass appearance settings',
        presetColor: 'Accent color',
      },
    }

    let runtime = null

    // ---------- pure helpers ----------
    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value))
    }

    function intIn(value, min, max, fallback) {
      return typeof value === 'number' && Number.isFinite(value)
        ? Math.round(clamp(value, min, max))
        : fallback
    }

    function normalizeHex(value) {
      if (typeof value !== 'string') return null
      let hex = value.trim().toLowerCase()
      if (/^#[0-9a-f]{3}$/.test(hex)) hex = '#' + [...hex.slice(1)].map(c => c + c).join('')
      return /^#[0-9a-f]{6}$/.test(hex) ? hex : null
    }

    function normalizeSettings(input) {
      const src = input && typeof input === 'object' ? input : {}
      return {
        enabled: typeof src.enabled === 'boolean' ? src.enabled : DEFAULTS.enabled,
        accent: normalizeHex(src.accent) || DEFAULTS.accent,
        opacity: intIn(src.opacity, 20, 100, DEFAULTS.opacity),
        blur: intIn(src.blur, 4, 40, DEFAULTS.blur),
        radius: intIn(src.radius, 8, 36, DEFAULTS.radius),
        glow: intIn(src.glow, 0, 100, DEFAULTS.glow),
        sidebarOpacity: intIn(src.sidebarOpacity, 0, 100, DEFAULTS.sidebarOpacity),
        headerOpacity: intIn(src.headerOpacity, 0, 100, DEFAULTS.headerOpacity),
        composerOpacity: intIn(src.composerOpacity, 0, 100, DEFAULTS.composerOpacity),
        overlayOpacity: intIn(src.overlayOpacity, 0, 100, DEFAULTS.overlayOpacity),
        motion: typeof src.motion === 'boolean' ? src.motion : DEFAULTS.motion,
      }
    }

    function sameSettings(a, b) {
      return Object.keys(DEFAULTS).every(key => a[key] === b[key])
    }

    function readLegacySettings() {
      try {
        const raw = window.localStorage.getItem(LEGACY_STORAGE_KEY)
        if (raw) return normalizeSettings(JSON.parse(raw))
      } catch (_) { /* one-time migration source only */ }
      return null
    }

    function clearLegacySettings() {
      try {
        window.localStorage.removeItem(LEGACY_STORAGE_KEY)
        window.localStorage.removeItem('dsh.liquid-glass.settings.v1')
      } catch (_) {}
    }

    function pickLocale(raw) {
      return typeof raw === 'string' && raw.toLowerCase().startsWith('zh') ? 'zh' : 'en'
    }

    function t(locale, key) {
      return (TEXT[locale] && TEXT[locale][key]) || TEXT.en[key] || key
    }

    function hexToRgb(hex) {
      const clean = normalizeHex(hex) || DEFAULTS.accent
      return [1, 3, 5].map(i => parseInt(clean.slice(i, i + 2), 16))
    }

    function rgbToHex(rgb) {
      return '#' + rgb.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('')
    }

    function rgbToHsl(rgb) {
      const r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255
      const max = Math.max(r, g, b), min = Math.min(r, g, b)
      const l = (max + min) / 2
      if (max === min) return { h: 0, s: 0, l }
      const d = max - min
      const s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      let h
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6
      else if (max === g) h = ((b - r) / d + 2) / 6
      else h = ((r - g) / d + 4) / 6
      return { h: h * 360, s, l }
    }

    function hslToRgb(h, s, l) {
      const hue = ((h % 360) + 360) % 360 / 360
      if (s === 0) return [l * 255, l * 255, l * 255]
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s
      const p = 2 * l - q
      const channel = offset => {
        let v = hue + offset
        if (v < 0) v += 1
        if (v > 1) v -= 1
        if (v < 1 / 6) return p + (q - p) * 6 * v
        if (v < 1 / 2) return q
        if (v < 2 / 3) return p + (q - p) * (2 / 3 - v) * 6
        return p
      }
      return [channel(1 / 3) * 255, channel(0) * 255, channel(-1 / 3) * 255]
    }

    function relativeLuminance(rgb) {
      const linear = rgb.map(value => {
        const c = value / 255
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
      })
      return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
    }

    function contrastRatio(a, b) {
      const la = relativeLuminance(a), lb = relativeLuminance(b)
      return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
    }

    function accessibleButton(accent) {
      const original = hexToRgb(accent)
      const white = [255, 255, 255], ink = [12, 21, 34]
      let fill = original
      let text = '#ffffff'
      if (contrastRatio(original, white) < 4.5) {
        if (relativeLuminance(original) > 0.34 && contrastRatio(original, ink) >= 4.5) {
          text = '#0c1522'
        } else {
          const hsl = rgbToHsl(original)
          for (let l = hsl.l; l >= 0.05; l -= 0.01) {
            const candidate = hslToRgb(hsl.h, hsl.s, l)
            if (contrastRatio(candidate, white) >= 4.5) {
              fill = candidate
              break
            }
          }
        }
      }
      const hsl = rgbToHsl(fill)
      const hover = text === '#ffffff'
        ? hslToRgb(hsl.h, hsl.s, Math.max(0.02, hsl.l - 0.055))
        : hslToRgb(hsl.h, hsl.s, Math.min(0.92, hsl.l + 0.04))
      return {
        fill: rgbToHex(fill),
        hover: rgbToHex(hover),
        rgb: fill.map(v => Math.round(v)).join(' '),
        hoverRgb: hover.map(v => Math.round(v)).join(' '),
        text,
      }
    }

    function rgba(rgb, alpha) {
      const a = Math.round(clamp(alpha, 0, 1) * 1000) / 1000
      return `rgb(${Math.round(rgb[0])} ${Math.round(rgb[1])} ${Math.round(rgb[2])} / ${a})`
    }

    function schemeFill(dark) {
      return dark ? [19, 34, 56] : [248, 251, 255]
    }

    function areaAlpha(value, overall, minimum) {
      const strength = clamp((value / 100) * (overall / 100), 0, 1)
      return minimum > 0
        ? minimum + (0.97 - minimum) * strength
        : 0.97 * strength
    }

    // Menus and popovers sit directly over dense conversation text. Keep them
    // almost solid by default so nothing underneath reads as a second line.
    function overlayAlpha(value, overall) {
      return clamp(0.94 + 0.055 * (value / 100) * (overall / 100), 0.94, 0.995)
    }

    function ensureContrastOn(accent, background, target = 3.1) {
      if (contrastRatio(accent, background) >= target) return accent
      const hsl = rgbToHsl(accent)
      const lighter = relativeLuminance(accent) < relativeLuminance(background)
      if (lighter) {
        for (let l = hsl.l; l <= 0.98; l += 0.01) {
          const candidate = hslToRgb(hsl.h, hsl.s, l)
          if (contrastRatio(candidate, background) >= target) return candidate
        }
      } else {
        for (let l = hsl.l; l >= 0.02; l -= 0.01) {
          const candidate = hslToRgb(hsl.h, hsl.s, l)
          if (contrastRatio(candidate, background) >= target) return candidate
        }
      }
      return relativeLuminance(background) > 0.5 ? [12, 21, 34] : [255, 255, 255]
    }

    function buildVars(settings, scheme) {
      const dark = scheme === 'dark'
      const accent = settings.accent
      const accentRgb = hexToRgb(accent)
      const hsl = rgbToHsl(accentRgb)
      const sat = Math.max(0.46, hsl.s)
      const glow = settings.glow / 100
      const g = settings.opacity / 100
      const fill = schemeFill(dark)
      const button = accessibleButton(accent)
      const focus = ensureContrastOn(accentRgb, dark ? [8, 21, 37] : [247, 251, 255], 3.1)
      const glow1 = hslToRgb(hsl.h, clamp(sat + 0.06, 0, 1), dark ? 0.57 : 0.68)
      const glow2 = hslToRgb(hsl.h - 34, clamp(sat * 0.84, 0.38, 1), dark ? 0.56 : 0.69)
      const glow3 = hslToRgb(hsl.h + 24, clamp(sat * 0.92, 0.4, 1), dark ? 0.59 : 0.68)
      return {
        '--lg-blur': `${settings.blur}px`,
        '--lg-radius': `${settings.radius}px`,
        '--lg-fill-rgb': fill.join(' '),
        '--lg-border-rgb': '255 255 255',
        '--lg-border-alpha': dark ? '0.18' : '0.74',
        '--lg-highlight-alpha': dark ? '0.3' : '0.74',
        '--lg-shadow-alpha': dark ? '0.34' : '0.14',
        '--lg-sidebar-alpha': String(areaAlpha(settings.sidebarOpacity, settings.opacity, 0)),
        '--lg-header-alpha': String(areaAlpha(settings.headerOpacity, settings.opacity, 0)),
        '--lg-composer-alpha': String(areaAlpha(settings.composerOpacity, settings.opacity, 0)),
        '--lg-overlay-alpha': String(overlayAlpha(settings.overlayOpacity, settings.opacity)),
        '--lg-content-alpha': String(clamp((dark ? 0.82 : 0.88) * (0.9 + 0.1 * g), 0.6, 0.94)),
        '--lg-accent-rgb': accentRgb.join(' '),
        '--lg-button-rgb': button.rgb,
        '--lg-button-hover-rgb': button.hoverRgb,
        '--lg-on-accent': button.text,
        '--lg-focus-rgb': focus.map(v => Math.round(v)).join(' '),
        '--lg-glow-1': rgba(glow1, (dark ? 0.38 : 0.26) * glow),
        '--lg-glow-2': rgba(glow2, (dark ? 0.27 : 0.19) * glow),
        '--lg-glow-3': rgba(glow3, (dark ? 0.17 : 0.12) * glow),
        '--lg-bg-start': dark ? '#040b16' : '#e8f1fd',
        '--lg-bg-mid': dark ? '#081525' : '#f7fbff',
        '--lg-bg-end': dark ? '#06101b' : '#e1edfb',
        '--lg-motion': settings.motion ? '0.22s' : '0s',
      }
    }

    function buildTokenOverrides(settings) {
      const accentRgb = hexToRgb(settings.accent)
      const accentHex = rgbToHex(accentRgb)
      const button = accessibleButton(settings.accent)
      const focusLight = ensureContrastOn(accentRgb, [247, 251, 255], 3.1)
      const focusDark = ensureContrastOn(accentRgb, [8, 21, 37], 3.1)
      const modes = { light: {}, dark: {} }
      for (const scheme of ['light', 'dark']) {
        const dark = scheme === 'dark'
        const fill = schemeFill(dark)
        const overlayA = overlayAlpha(settings.overlayOpacity, settings.opacity)
        const inputA = clamp(overlayA * 0.95, 0.55, 0.96)
        modes[scheme] = {
          // Let page-level roots show the wall of glass behind them. Surfaces
          // that must stay solid (menus, sticky headers) get dedicated rules.
          '--dsw-alias-bg-base': 'transparent',
          // The Windows titlebar overlay samples this token for its native
          // caption-button background. Transparent keeps the glass canvas
          // visible behind minimize / maximize / close.
          '--dsw-specific-sidebar-fill': 'transparent',
          '--dsw-specific-menu': rgba(fill, overlayA),
          '--dsw-menu-surface-fill': rgba(fill, overlayA),
          '--dsw-alias-menu-group-header-fill': rgba(fill, Math.min(0.98, overlayA + 0.065)),
          '--dsw-specific-input-major': rgba(fill, inputA),
          '--dsw-specific-selector': rgba(accentRgb, dark ? 0.19 : 0.14),
          '--dsw-alias-button-info-fill': button.fill,
          '--dsw-alias-button-info-hover': button.hover,
          '--dsw-alias-state-business-primary': rgbToHex(dark ? focusDark : focusLight),
          '--dsw-alias-brand-primary-new-colorprimary-new-color': accentHex,
          '--dsw-specific-bubble': rgba(accentRgb, dark ? 0.2 : 0.15),
          '--dsw-specific-bubble-highlight': rgba(accentRgb, dark ? 0.34 : 0.25),
          '--dsw-specific-sidebar-nav-item-active': rgba(accentRgb, dark ? 0.17 : 0.1),
          '--dsw-specific-sidebar-nav-item-active-accent': rgba(accentRgb, dark ? 0.27 : 0.19),
        }
      }
      return Object.fromEntries(
        Object.keys(modes.light).map(name => [name, { light: modes.light[name], dark: modes.dark[name] }]),
      )
    }

    // ---------- tiny reactive store ----------
    function getSnapshot() {
      return runtime.snapshot
    }

    function subscribe(listener) {
      runtime.listeners.add(listener)
      return () => runtime.listeners.delete(listener)
    }

    function emit(patch) {
      runtime.snapshot = { ...runtime.snapshot, ...patch }
      for (const listener of [...runtime.listeners]) listener()
    }

    function useGlass() {
      return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
    }

    function formSnapshot() {
      return runtime.form ? runtime.form.getSnapshot() : null
    }

    function finishWrite(ok) {
      if (!ok) runtime.pendingFailed = true
      if (runtime.pendingWrites > 0) return
      const failed = runtime.pendingFailed
      runtime.pendingFailed = false
      const snap = formSnapshot()
      if (snap && snap.status === 'ready' && snap.value) {
        const canonical = normalizeSettings(snap.value)
        if (!sameSettings(canonical, runtime.settings)) {
          runtime.settings = canonical
          emit({ settings: canonical })
          applyVarsAndAttrs()
          syncTokens()
        }
      }
      emit({ persisted: !failed && snap?.status === 'ready' })
    }

    // Adopt accepted Host configuration, or migrate the old browser-local
    // values once when the profile still has the default appearance.
    function syncFromForm() {
      const snap = formSnapshot()
      if (!snap) return
      if (snap.status === 'unavailable') {
        if (runtime.snapshot.persisted) emit({ persisted: false })
        return
      }
      if (snap.status !== 'ready' || !snap.value) return
      if (!runtime.migrationChecked) {
        runtime.migrationChecked = true
        const current = normalizeSettings(snap.value)
        const legacy = readLegacySettings()
        if (legacy && sameSettings(current, DEFAULTS) && !sameSettings(legacy, DEFAULTS)) {
          runtime.settings = legacy
          emit({ settings: legacy })
          applyVarsAndAttrs()
          syncTokens()
          runtime.pendingWrites += 1
          runtime.pendingFailed = false
          runtime.form.mutate(Object.entries(legacy).map(([field, value]) => ({
            op: 'set', path: [field], value,
          }))).then(ok => {
            runtime.pendingWrites -= 1
            if (ok) clearLegacySettings()
            finishWrite(ok)
          }).catch(() => {
            runtime.pendingWrites -= 1
            finishWrite(false)
          })
        } else {
          clearLegacySettings()
          if (!sameSettings(current, runtime.settings)) {
            runtime.settings = current
            emit({ settings: current })
            applyVarsAndAttrs()
            syncTokens()
          }
        }
        return
      }
      if (runtime.pendingWrites > 0) return
      const next = normalizeSettings(snap.value)
      if (!sameSettings(next, runtime.settings)) {
        runtime.settings = next
        emit({ settings: next })
        applyVarsAndAttrs()
        syncTokens()
      }
    }

    function writeSettings(next, ops) {
      runtime.settings = next
      emit({ settings: next })
      applyVarsAndAttrs()
      syncTokens()
      const form = runtime.form
      const snap = formSnapshot()
      if (!form || !snap || snap.status !== 'ready' || ops.length === 0) {
        emit({ persisted: false })
        return
      }
      if (runtime.pendingWrites === 0) runtime.pendingFailed = false
      runtime.pendingWrites += 1
      form.mutate(ops).then(ok => {
        runtime.pendingWrites -= 1
        finishWrite(ok)
      }).catch(() => {
        runtime.pendingWrites -= 1
        finishWrite(false)
      })
    }

    function updateSettings(patch) {
      const next = normalizeSettings({ ...runtime.settings, ...patch })
      if (sameSettings(next, runtime.settings)) return
      const ops = []
      for (const field of Object.keys(DEFAULTS)) {
        if (!Object.prototype.hasOwnProperty.call(patch, field)) continue
        if (next[field] !== runtime.settings[field]) {
          ops.push({ op: 'set', path: [field], value: next[field] })
        }
      }
      writeSettings(next, ops)
    }

    function resetAppearance() {
      const next = normalizeSettings({ ...DEFAULTS, enabled: runtime.settings.enabled })
      const ops = Object.entries(next).map(([field, value]) => ({
        op: 'set', path: [field], value,
      }))
      writeSettings(next, ops)
    }

    function setPanelOpen(nextOpen) {
      const open = typeof nextOpen === 'boolean' ? nextOpen : !runtime.snapshot.open
      if (open === runtime.snapshot.open) return
      if (open) {
        const active = document.activeElement
        runtime.returnFocus = active instanceof HTMLElement && active !== document.body ? active : null
      }
      emit({ open })
      if (!open) {
        const target = runtime.returnFocus
        runtime.returnFocus = null
        window.requestAnimationFrame(() => {
          if (target && target.isConnected) {
            try { target.focus({ preventScroll: true }) } catch (_) {}
          }
        })
      }
    }

    function setHarnessTheme(id) {
      if (!runtime) return
      try {
        runtime.ctx.theme.setTheme(id)
      } catch (_) { /* a future Harness without this preference keeps the controls harmless */ }
    }

    function applyVarsAndAttrs() {
      if (!runtime) return
      const root = document.documentElement
      const body = document.body
      for (const name of runtime.appliedVars) root.style.removeProperty(name)
      runtime.appliedVars = []
      root.setAttribute('data-dsh-lg-motion', runtime.settings.motion ? 'on' : 'off')
      if (!runtime.settings.enabled) {
        root.removeAttribute('data-dsh-glass')
        body.removeAttribute('data-dsh-glass')
        // The studio still obeys the user's motion choice while the glass skin is off.
        root.style.setProperty('--lg-motion', runtime.settings.motion ? '0.22s' : '0s')
        runtime.appliedVars.push('--lg-motion')
        return
      }
      root.setAttribute('data-dsh-glass', '')
      body.setAttribute('data-dsh-glass', '')
      const vars = buildVars(runtime.settings, runtime.scheme)
      for (const [name, value] of Object.entries(vars)) {
        root.style.setProperty(name, value)
        runtime.appliedVars.push(name)
      }
    }

    function syncTokens() {
      if (!runtime) return
      if (runtime.tokenDisposer) {
        try { runtime.tokenDisposer() } catch (_) {}
        runtime.tokenDisposer = null
      }
      if (!runtime.settings.enabled) return
      runtime.tokenDisposer = runtime.ctx.theme.overrideTokens(
        PLUGIN_ID,
        buildTokenOverrides(runtime.settings),
      )
    }

    // ---------- artwork ----------
    function GlassGlyph({ size = 19 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        'aria-hidden': 'true', focusable: 'false',
      },
      h('path', {
        d: 'M12 2.6C10 6 6.1 9.6 6.1 14.1a5.9 5.9 0 0 0 11.8 0C17.9 9.6 14 6 12 2.6Z',
        fill: 'currentColor', fillOpacity: 0.93,
      }),
      h('path', {
        d: 'M9.35 14.25c.08 1.68.88 2.9 2.35 3.52',
        stroke: '#fff', strokeOpacity: 0.78, strokeWidth: 1.3, strokeLinecap: 'round',
      }),
      h('ellipse', {
        cx: 9.75, cy: 9.3, rx: 0.82, ry: 1.38,
        transform: 'rotate(-25 9.75 9.3)', fill: '#fff', fillOpacity: 0.55,
      }))
    }

    function CloseGlyph() {
      return h('svg', {
        width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': 'true',
      }, h('path', {
        d: 'M4.2 4.2 11.8 11.8M11.8 4.2 4.2 11.8',
        stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round',
      }))
    }

    // ---------- controls ----------
    function Switch({ checked, onChange, label }) {
      return h('button', {
        type: 'button', className: 'lg-switch', role: 'switch',
        'aria-checked': checked, 'aria-label': label,
        onClick: () => onChange(!checked),
      })
    }

    function SliderRow({ label, value, min, max, step = 1, unit, onChange }) {
      const id = React.useId()
      const percent = Math.round(((value - min) / (max - min)) * 1000) / 10
      return h('div', { className: 'lg-slider-row' },
        h('label', { className: 'lg-slider-label', htmlFor: id }, label),
        h('output', { className: 'lg-slider-value', htmlFor: id }, `${value}${unit}`),
        h('input', {
          id, className: 'lg-slider', type: 'range',
          min, max, step, value, 'aria-label': label,
          style: { '--lg-value': `${percent}%` },
          onChange: event => onChange(Number(event.currentTarget.value)),
        }))
    }

    function ColorControl({ value, locale, onChange, t: tr }) {
      const inputId = React.useId()
      const current = normalizeHex(value) || DEFAULTS.accent
      return h('div', { className: 'lg-colors' },
        SWATCHES.map(swatch => {
          const active = current === swatch.value
          return h('button', {
            key: swatch.value, type: 'button', className: 'lg-swatch',
            style: { '--lg-swatch': swatch.value },
            'aria-label': `${tr('presetColor')}: ${locale === 'zh' ? swatch.zh : swatch.en}`,
            title: locale === 'zh' ? swatch.zh : swatch.en,
            'aria-pressed': active,
            onClick: () => onChange(swatch.value),
          })
        }),
        h('label', { className: 'lg-color-custom', htmlFor: inputId },
          h('span', null, tr('customColor')),
          h('input', {
            id: inputId, type: 'color', value: current, 'aria-label': tr('accent'),
            onChange: event => onChange(event.currentTarget.value),
          }),
          h('span', { className: 'lg-hex' }, current.toUpperCase())))
    }

    // ---------- appearance studio ----------
    function GlassStudio({ floating }) {
      const glass = useGlass()
      const s = glass.settings
      const locale = glass.locale
      const tr = key => t(locale, key)
      const titleId = React.useId()
      const set = patch => updateSettings(patch)
      const modeButton = (id, label) => h('button', {
        key: id, type: 'button', className: 'lg-seg',
        'aria-pressed': glass.preference === id,
        onClick: () => setHarnessTheme(id),
      }, label)
      return h('section', {
        className: `lg-panel lg-studio ${floating ? 'lg-panel--quick' : 'lg-panel--inline'}`,
        role: floating ? 'dialog' : undefined,
        'aria-modal': floating ? 'true' : undefined,
        'aria-label': floating ? tr('dialogLabel') : undefined,
        'aria-labelledby': titleId,
      },
      h('header', { className: 'lg-head' },
        h('span', { className: 'lg-mark' }, h(GlassGlyph, { size: 21 })),
        h('div', { className: 'lg-heading' },
          h('h2', { className: 'lg-title', id: titleId }, tr('title')),
          h('p', { className: 'lg-subtitle' }, floating ? tr('subQuick') : tr('subInline'))),
        floating && h('button', {
          type: 'button', className: 'lg-close', 'aria-label': tr('closed'),
          title: tr('closed'), autoFocus: true,
          onClick: () => setPanelOpen(false),
        }, h(CloseGlyph))),

      h('div', { className: 'lg-switch-row' },
        h('div', { className: 'lg-switch-copy' },
          h('strong', null, tr('enabled')),
          h('span', null, s.enabled ? tr('enabledHintOn') : tr('enabledHintOff'))),
        h(Switch, {
          checked: s.enabled, label: tr('enabled'),
          onChange: enabled => set({ enabled }),
        })),

      h('div', { className: 'lg-section' },
        h('h3', { className: 'lg-section-title' }, tr('appearance')),
        h('div', { className: 'lg-segmented', role: 'group', 'aria-label': tr('mode') },
          modeButton('light', tr('modeLight')),
          modeButton('dark', tr('modeDark')),
          modeButton('system', tr('modeSystem'))),
        h(ColorControl, { value: s.accent, locale, onChange: accent => set({ accent }), t: tr })),

      h('div', { className: 'lg-section' },
        h('h3', { className: 'lg-section-title' }, tr('material')),
        h(SliderRow, { label: tr('opacity'), value: s.opacity, min: 20, max: 100, unit: '%', onChange: v => set({ opacity: v }) }),
        h(SliderRow, { label: tr('blur'), value: s.blur, min: 4, max: 40, unit: 'px', onChange: v => set({ blur: v }) }),
        h(SliderRow, { label: tr('radius'), value: s.radius, min: 8, max: 36, unit: 'px', onChange: v => set({ radius: v }) }),
        h(SliderRow, { label: tr('glow'), value: s.glow, min: 0, max: 100, unit: '%', onChange: v => set({ glow: v }) })),

      h('div', { className: 'lg-section' },
        h('h3', { className: 'lg-section-title' }, tr('regions')),
        h('p', { className: 'lg-section-note' }, tr('regionsHint')),
        h('div', { className: 'lg-regions' },
          h(SliderRow, { label: tr('sidebar'), value: s.sidebarOpacity, min: 0, max: 100, unit: '%', onChange: v => set({ sidebarOpacity: v }) }),
          h(SliderRow, { label: tr('header'), value: s.headerOpacity, min: 0, max: 100, unit: '%', onChange: v => set({ headerOpacity: v }) }),
          h(SliderRow, { label: tr('composer'), value: s.composerOpacity, min: 0, max: 100, unit: '%', onChange: v => set({ composerOpacity: v }) }),
          h(SliderRow, { label: tr('overlay'), value: s.overlayOpacity, min: 0, max: 100, unit: '%', onChange: v => set({ overlayOpacity: v }) }))),

      h('div', { className: 'lg-section' },
        h('div', { className: 'lg-motion-row' },
          h('div', { className: 'lg-motion-copy' },
            h('strong', null, tr('motion')),
            h('span', null, tr('motionHint'))),
          h(Switch, {
            checked: s.motion, label: tr('motion'),
            onChange: motion => set({ motion }),
          }))),

      h('footer', { className: 'lg-foot' },
        h('button', {
          type: 'button', className: 'lg-reset', title: tr('resetTitle'),
          onClick: resetAppearance,
        }, tr('reset')),
        h('span', {
          className: 'lg-foot-note',
          style: glass.persisted ? undefined : { color: 'var(--dsw-alias-state-error-primary, #c83737)' },
          role: glass.persisted ? undefined : 'status',
        }, glass.persisted ? tr('autoSave') : tr('notSaved'))))
    }

    // ---------- slots ----------
    function FooterButton(props) {
      const glass = useGlass()
      const tr = key => t(glass.locale, key)
      const wide = props.wide !== false
      return h('button', {
        type: 'button',
        className: `lg-entry${wide ? '' : ' lg-entry--rail'}`,
        title: tr('quickLabel'), 'aria-label': tr('quickLabel'),
        'aria-haspopup': 'dialog', 'aria-expanded': glass.open,
        onClick: () => setPanelOpen(),
      },
      h('span', { className: 'lg-entry__mark' }, h(GlassGlyph, { size: wide ? 19 : 20 })),
      wide && h('span', { className: 'lg-entry__label' }, tr('title')),
      wide && h('span', { className: 'lg-entry__state' }, glass.settings.enabled ? tr('entryOn') : tr('entryOff')))
    }

    function QuickOverlay() {
      const glass = useGlass()
      React.useEffect(() => {
        if (!glass.open) return
        const handleKey = event => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            setPanelOpen(false)
            return
          }
          if (event.key !== 'Tab') return
          const panel = document.querySelector('.lg-panel--quick')
          if (!panel) return
          const items = [...panel.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          )].filter(item => item.getClientRects().length > 0)
          if (items.length === 0) return
          const first = items[0]
          const last = items[items.length - 1]
          const active = document.activeElement
          if (!panel.contains(active)) {
            event.preventDefault()
            ;(event.shiftKey ? last : first).focus()
          } else if (event.shiftKey && active === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && active === last) {
            event.preventDefault()
            first.focus()
          }
        }
        window.addEventListener('keydown', handleKey, true)
        return () => window.removeEventListener('keydown', handleKey, true)
      }, [glass.open])
      if (!glass.open) return null
      return h('div', {
        className: 'lg-quick-root',
        onClick: event => { if (event.target === event.currentTarget) setPanelOpen(false) },
      },
        h(GlassStudio, { floating: true }))
    }

    function ConfigEntry(props) {
      const glass = useGlass()
      if (props && props.view === 'summary') {
        const tr = key => t(glass.locale, key)
        return h('span', { className: 'lg-inline-summary' },
          h('span', {
            className: 'lg-status-dot',
            style: { opacity: glass.settings.enabled ? 1 : 0.35, boxShadow: glass.settings.enabled ? undefined : 'none' },
          }),
          glass.settings.enabled ? tr('summaryOn') : tr('summaryOff'))
      }
      return h(GlassStudio, { floating: false })
    }

    function apply(ctx) {
      const initialTheme = ctx.theme.getTheme()
      const initialLocale = pickLocale(ctx.locale.getLocale().active)
      const settings = normalizeSettings(DEFAULTS)
      runtime = {
        ctx,
        settings,
        snapshot: null,
        listeners: new Set(),
        open: false,
        preference: initialTheme.preference,
        scheme: initialTheme.active.colorScheme,
        locale: initialLocale,
        appliedVars: [],
        tokenDisposer: null,
        returnFocus: null,
        form: null,
        pendingWrites: 0,
        pendingFailed: false,
        migrationChecked: false,
      }
      runtime.snapshot = {
        settings, open: false, preference: runtime.preference,
        scheme: runtime.scheme, locale: runtime.locale, persisted: true,
      }

      ctx.on('theme/change', () => {
        const next = ctx.theme.getTheme()
        if (next.preference === runtime.preference && next.active.colorScheme === runtime.scheme) return
        runtime.preference = next.preference
        runtime.scheme = next.active.colorScheme
        emit({ preference: runtime.preference, scheme: runtime.scheme })
        applyVarsAndAttrs()
      })

      ctx.on('locale/change', snapshot => {
        const next = pickLocale(snapshot.active)
        if (next === runtime.locale) return
        runtime.locale = next
        emit({ locale: next })
      })

      ctx.effect(() => {
        const style = document.createElement('style')
        style.setAttribute('data-dsh-liquid-glass', '')
        style.textContent = CSS
        document.head.append(style)
        applyVarsAndAttrs()
        syncTokens()
        return () => {
          if (runtime.tokenDisposer) {
            try { runtime.tokenDisposer() } catch (_) {}
            runtime.tokenDisposer = null
          }
          for (const name of runtime.appliedVars) document.documentElement.style.removeProperty(name)
          runtime.appliedVars = []
          document.documentElement.removeAttribute('data-dsh-glass')
          document.documentElement.removeAttribute('data-dsh-lg-motion')
          document.body.removeAttribute('data-dsh-glass')
          style.remove()
        }
      })

      ctx.effect(() => {
        // Harness keeps this volatile plugin Config in the active profile and
        // mirrors accepted values to every browser through configForms.
        const form = ctx.configForms.get(CONFIG_NAMESPACE)
        runtime.form = form
        const unsubscribe = form.subscribe(syncFromForm)
        syncFromForm()
        return () => {
          unsubscribe()
          runtime.form = null
        }
      })

      ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
        name: 'sidebar.footer.action', id: 'liquid-glass', order: 10,
        label: () => t(runtime.locale, 'quickLabel'),
      }, FooterButton))

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay', id: 'liquid-glass-studio', order: 60,
        label: () => t(runtime.locale, 'quickLabel'),
      }, QuickOverlay))

      ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
        name: 'plugins.bundle.config', key: PLUGIN_ID,
      }, ConfigEntry))
    }

    return { inject: ['slots', 'theme', 'locale', 'configForms'], apply }
  },
})
