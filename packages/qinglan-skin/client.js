/**
 * 青岚 · Mistveil — a pine-ink and rice-paper skin for DeepSeek Harness.
 *
 * Everything is visual: the theme tokens restyle every semantic surface for both
 * light and dark appearance, while a small namespaced stylesheet adds the paper
 * wash, forest sidebar, serif display accents, jade message bubbles and the
 * softly lit composer. Disabling the plugin removes both layers completely.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-qinglan-skin',
  factory() {
    const SOURCE = '@local/dsh-qinglan-skin';
    const SKIN = 'qinglan';

    // Pairs are [light, dark]. Public and private alias tokens are both part of
    // the ui-theme palette contract; the public ones are the colour authority.
    const TOKEN_PAIRS = {
      // Grounds and raised surfaces
      '--dsw-alias-bg-base': ['#F5F1E7', '#0E1918'],
      '--dsw-alias-bg-layer-1': ['#FFFCF5', '#152423'],
      '--dsw-alias-bg-layer-2': ['#FFFDF8', '#1A2D2A'],
      '--dsw-alias-bg-layer-3': ['#F0EADC', '#203A36'],
      '--dsw-alias-bg-overlay': ['#E7E1D2', '#223B37'],
      '--dsw-alias-bg-module-platform': ['#EDE8DC', '#1A2D2A'],
      '--dsw-alias-bg-multi-select': ['#E3EBE1', '#182D29'],
      '--dsw-alias-bg-skeleton': ['rgba(21, 64, 56, 0.06)', 'rgba(223, 240, 230, 0.07)'],
      '--dsw-alias-bg-document-preview': ['#ECE7DB', '#101D1C'],
      '--dsw-alias-bg-document-selection': ['rgba(20, 124, 111, 0.30)', 'rgba(103, 204, 180, 0.28)'],
      '--dsw-alias-label-document-preview': ['#5E736C', '#B7CEC4'],
      '--dsw-alias-bg-mask-1': ['rgba(9, 31, 28, 0.30)', 'rgba(3, 10, 9, 0.55)'],
      '--dsw-alias-bg-mask-2': ['rgba(9, 31, 28, 0.14)', 'rgba(3, 10, 9, 0.24)'],
      '--dsw-alias-bg-mask-3': ['rgba(9, 31, 28, 0.50)', 'rgba(3, 10, 9, 0.58)'],
      '--dsw-alias-appearance-selected-fill': ['#DCECE2', '#21433B'],
      '--dsw-alias-appearance-selected-border': ['#2B786C', '#79CFBB'],

      // Borders
      '--dsw-alias-border-l1': ['rgba(18, 61, 54, 0.06)', 'rgba(218, 239, 225, 0.07)'],
      '--dsw-alias-border-l2-darkmode-thin': ['rgba(18, 61, 54, 0.11)', 'rgba(218, 239, 225, 0.10)'],
      '--dsw-alias-border-l2': ['rgba(18, 61, 54, 0.13)', 'rgba(218, 239, 225, 0.14)'],
      '--dsw-alias-border-l3': ['rgba(18, 61, 54, 0.18)', 'rgba(218, 239, 225, 0.19)'],
      '--dsw-alias-border-l4': ['rgba(18, 61, 54, 0.24)', 'rgba(218, 239, 225, 0.25)'],
      '--dsw-alias-border-selected': ['#2C8A7C', '#8DDDCA'],

      // Brand, buttons and interactive states
      '--dsw-alias-brand-primary-invert': ['#143D36', '#DDF2E9'],
      '--dsw-alias-brand-primary-new-colorprimary-new-color': ['#117A6D', '#6DD4C0'],
      '--dsw-alias-brand-primary': ['#15433C', '#DDF1E8'],
      '--dsw-alias-brand-text': ['#15433C', '#E0F3EA'],
      '--dsw-alias-button-contrast-fill': ['#1D4E46', '#DCEFE5'],
      '--dsw-alias-button-elevated-fill': ['#FFFDF8', '#1A2F2C'],
      '--dsw-alias-button-floating-fill': ['#FFFDF8', '#1B312E'],
      '--dsw-alias-button-floating-hover': ['#F0EDE0', '#264440'],
      '--dsw-alias-button-ghost-active-border': ['#7A9E94', '#659E92'],
      '--dsw-alias-button-ghost-active-fill': ['#E2ECE4', '#23413B'],
      '--dsw-alias-button-ghost-active-hover': ['#D8E7DE', '#2A4B44'],
      '--dsw-alias-button-info-fill': ['#0E766A', '#13786C'],
      '--dsw-alias-button-info-hover': ['#0B665D', '#0F655B'],
      '--dsw-alias-button-primary-dimmed': ['#D9E6DD', '#243D38'],
      '--dsw-alias-button-primary-fill': ['#17483F', '#DCEFE5'],
      '--dsw-alias-button-primary-hover': ['#1F5E53', '#C4E4D8'],
      '--dsw-alias-interactive-bg-hover': ['rgba(14, 87, 74, 0.07)', 'rgba(199, 238, 224, 0.08)'],
      '--dsw-alias-interactive-bg-hover-solid': ['#E5ECE3', '#28433E'],
      '--dsw-alias-interactive-bg-active': ['rgba(14, 87, 74, 0.12)', 'rgba(199, 238, 224, 0.14)'],
      '--dsw-alias-interactive-bg-hover-accent': ['rgba(14, 87, 74, 0.16)', 'rgba(199, 238, 224, 0.22)'],
      '--dsw-alias-interactive-bg-hover-danger': ['rgba(184, 72, 58, 0.08)', 'rgba(245, 124, 110, 0.14)'],
      '--dsw-focus-ring-color': ['#178A7A', '#6BD2BC'],

      // Ink
      '--dsw-alias-label-primary': ['#172B28', '#EAF2EB'],
      '--dsw-alias-label-primary-dimmed': ['#10221F', '#F4F8F2'],
      '--dsw-alias-label-primary-bluish': ['#163E39', '#E4F1EB'],
      '--dsw-alias-label-primary-foreground': ['#FFFDF7', '#0E2722'],
      '--dsw-alias-label-primary-inverted': ['#FFFDF7', '#112B25'],
      '--dsw-alias-label-secondary': ['#3F564F', '#BBCDC5'],
      '--dsw-alias-label-tertiary': ['#4C625B', '#9CB8AD'],
      '--dsw-alias-label-caption': ['#566B63', '#7F9D92'],
      '--dsw-alias-label-dimmed': ['#D6DED5', '#334D47'],
      '--dsw-alias-label-on-color': ['#FFFDF7', '#FFFDF7'],
      '--dsw-alias-label-shimmer': ['rgba(23, 43, 40, 0.28)', 'rgba(223, 240, 230, 0.34)'],
      '--dsw-alias-label-deep-diving': ['#1A7166', '#83C9BB'],
      '--dsw-alias-label-deep-diving-shimmer': ['#45AE9B', '#A8E6D8'],
      '--dsw-alias-menu-icon': ['#245A50', '#D8EFE6'],
      '--dsw-alias-link': ['#0E766B', '#7AD8C4'],

      // Cards, glass and special surfaces
      '--dsw-alias-card-fill': ['#FAF6EC', '#162725'],
      '--dsw-alias-card-fill-hover': ['#EFE9DA', '#1C3330'],
      '--dsw-alias-card-tile-fill': ['rgba(255, 253, 247, 0.56)', 'rgba(255, 255, 255, 0.05)'],
      '--dsw-alias-hovercard-bg': ['#16332F', '#193731'],
      '--dsw-alias-hovercard-label-primary': ['#F5F7EA', '#F5F7EA'],
      '--dsw-alias-hovercard-label-secondary': ['#CCDED5', '#CCDED5'],
      '--dsw-alias-hovercard-label-tertiary': ['#9CB7AC', '#9CB7AC'],
      '--dsw-alias-hovercard-state-done': ['#BFA2FF', '#BFA2FF'],
      '--dsw-alias-hovercard-state-error': ['#FF9D8F', '#FF9D8F'],
      '--dsw-alias-illustration-background': ['#F0EBDD', '#142624'],
      '--dsw-alias-illustration-backing': ['#C6D1C1', '#29433E'],
      '--dsw-alias-illustration-detail': ['#94A99E', '#73968A'],
      '--dsw-alias-illustration-surface': ['#E2E9DC', '#203C37'],
      '--dsw-alias-toast-bg': ['#173C36', '#173C36'],
      '--dsw-alias-toast-label': ['#FFFDF5', '#FFFDF5'],
      '--dsw-alias-toast-action': ['#8EE0CC', '#8EE0CC'],
      '--dsw-alias-tooltip-bg': ['#1B3833', '#1C3B35'],
      '--dsw-alias-tooltip-label': ['#FFFDF5', '#FFFDF5'],
      '--dsw-alias-trajectory-accent': ['#C88B4A', '#E2B46F'],
      '--dsw-alias-turn-trigger-bg': ['#F0EBDE', '#1B332E'],
      '--dsw-alias-turn-trigger-bg-hover': ['rgba(14, 87, 74, 0.08)', 'rgba(199, 238, 224, 0.10)'],
      '--dsw-specific-bubble': ['#176E64', '#1C7469'],
      '--dsw-specific-bubble-highlight': ['#CBE7DC', '#29584F'],
      '--dsw-specific-file-upload-track': ['rgba(13, 80, 68, 0.10)', 'rgba(162, 226, 208, 0.10)'],
      '--dsw-specific-guide-hero': ['#DCE5D8', '#22443D'],
      '--dsw-specific-sidebar-right-flash': ['#5AB7A2', '#8DDDCA'],
      '--dsw-specific-input-major': ['#FFFDF8', '#172B28'],
      '--dsw-specific-login-input': ['#FAF6EA', '#142522'],
      '--dsw-menu-surface-fill': ['rgba(254, 251, 242, 0.84)', 'rgba(21, 38, 36, 0.86)'],
      '--dsw-alias-menu-group-header-fill': ['rgba(250, 247, 236, 0.96)', 'rgba(24, 43, 40, 0.96)'],
      '--dsw-specific-menu': ['rgba(254, 251, 242, 0.84)', 'rgba(21, 38, 36, 0.86)'],
      '--dsw-specific-selector': ['#EDF1E7', '#203A35'],
      // Unscoped sidebar tokens stay paper-coloured so the Windows caption strip
      // harmonises with the canvas. The sidebar itself is scoped dark in CSS.
      '--dsw-specific-sidebar-fill': ['#F5F1E7', '#0E1918'],
      '--dsw-specific-sidebar-nav-item-active': ['#E8EEE3', '#1B3530'],
      '--dsw-specific-sidebar-nav-item-active-accent': ['#D8ECE1', '#203E38'],
      '--dsw-specific-tip': ['#F0EDDC', '#1D3832'],

      // Markdown, code and scrollbars
      '--dsw-alias-markdown-citation': ['#DCE7E0', '#1C3531'],
      '--dsw-alias-markdown-code-block-banner': ['#ECE6D6', '#182B29'],
      '--dsw-alias-markdown-code-block': ['#F5F1E6', '#101F1E'],
      '--dsw-alias-markdown-code-segment-selected': ['#FFFDF7', '#223D37'],
      '--dsw-alias-markdown-code-segment-unselected': ['#EBE5D8', '#0D1A19'],
      '--dsw-alias-markdown-inline-code': ['#EBE6D9', '#1A2D2B'],
      '--dsw-alias-markdown-placeholder': ['#EAE4D7', '#1B2F2C'],
      '--dsw-alias-markdown-tag': ['#E4EBDF', '#1D3834'],
      '--dsw-alias-scrollbar-bg-l1': ['#738C82', '#638A7E'],
      '--dsw-alias-scrollbar-bg-l2': ['#688178', '#6C9689'],
      '--dsw-alias-scrollbar-hover-l1': ['#5D776D', '#799F92'],
      '--dsw-alias-scrollbar-hover-l2': ['#587268', '#86ADA0'],

      // Semantic status colours
      '--dsw-alias-state-business-primary': ['#0F766E', '#6BD2BC'],
      '--dsw-alias-state-business-tertiary': ['#DCEBE4', '#183E38'],
      '--dsw-alias-state-success-primary': ['#2A8E67', '#5FCB99'],
      '--dsw-alias-state-success-secondary': ['#54B88A', '#81DCAC'],
      '--dsw-alias-state-success-tertiary': ['#DBEFE1', '#193E34'],
      '--dsw-alias-state-warn-label': ['#99541E', '#EDB56C'],
      '--dsw-alias-state-warn-primary': ['#BC772B', '#E9B763'],
      '--dsw-alias-state-warn-secondary': ['#E2A44D', '#F2CA85'],
      '--dsw-alias-state-warn-tertiary': ['#F7E9D2', '#443520'],
      '--dsw-alias-state-error-primary': ['#A94336', '#FF9588'],
      '--dsw-alias-state-error-secondary': ['#DE796B', '#F6877A'],
      '--dsw-alias-state-idle-primary': ['#B6C7BD', '#527268'],
      '--dsw-alias-state-done-primary': ['#7862BD', '#C2AEFF'],
      '--dsw-alias-switch-thumb': ['#FFFDF7', '#AED4C8'],
      '--dsw-alias-code-diff-added': ['rgba(43, 145, 105, 0.10)', 'rgba(87, 197, 150, 0.12)'],
      '--dsw-alias-code-diff-deleted': ['rgba(190, 76, 63, 0.09)', 'rgba(240, 111, 97, 0.13)'],
      '--dsw-alias-file-diff-added-bg': ['#E7F2E7', '#1F382E'],
      '--dsw-alias-file-diff-added-gutter': ['#DCEEDD', '#1A3026'],
      '--dsw-alias-file-diff-added-marker': ['#20885E', '#68D69D'],
      '--dsw-alias-file-diff-deleted-bg': ['#FAE8E1', '#3C2A24'],
      '--dsw-alias-file-diff-deleted-gutter': ['#F6DDD6', '#33231E'],
      '--dsw-alias-file-diff-deleted-marker': ['#BE5143', '#F69582'],

      // Charts and JSON tree
      '--dsw-alias-chart-messages': ['#2C8F82', '#62C6B4'],
      '--dsw-alias-chart-system': ['#9AA9A1', '#7E9B91'],
      '--dsw-alias-chart-tools': ['#8973C8', '#B9A3F0'],
      '--dsw-alias-json-tree-hover': ['rgba(19, 77, 67, 0.04)', 'rgba(221, 239, 230, 0.05)'],
      '--dsw-alias-json-tree-icon': ['#6C817B', '#93AEA3'],
      '--dsw-alias-json-tree-keyword': ['#236C83', '#89CFE0'],
      '--dsw-alias-json-tree-number': ['#9B5A17', '#F0BD7A'],
      '--dsw-alias-json-tree-property': ['#1E6E60', '#7BD3BD'],
      '--dsw-alias-json-tree-punctuation': ['#223330', '#DCEBE5'],
      '--dsw-alias-json-tree-string': ['#A24A3A', '#F3A48F'],
    };

    const TOKENS = {};
    for (const [name, [light, dark]] of Object.entries(TOKEN_PAIRS)) {
      TOKENS[name] = { light, dark };
    }

    const CSS = `
/* 青岚 · Mistveil — all selectors are namespaced by the body skin marker. */
body[data-dsh-skin="${SKIN}"] {
  --ql-font-display: "Noto Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif;
  --dsh-font-family-text-default: "Segoe UI", "Noto Sans SC", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif;
  --dsh-font-family-code-default: "Cascadia Mono", "Cascadia Code", "JetBrains Mono", Consolas, "Noto Sans SC", "Courier New", monospace;
  --dsw-font-family-brand: var(--ql-font-display);

  /* Light · morning mist over rice paper */
  --ql-side-top: #102C29;
  --ql-side-mid: #153A35;
  --ql-side-end: #1F5148;
  --ql-side-glow: rgba(99, 190, 164, 0.25);
  --ql-side-warm: rgba(224, 176, 114, 0.14);
  --ql-canvas-warm: rgba(222, 170, 102, 0.22);
  --ql-canvas-cool: rgba(55, 153, 133, 0.13);
  --ql-hairline: rgba(19, 74, 64, 0.15);
  --ql-glass: rgba(255, 252, 244, 0.76);
  --ql-glass-edge: rgba(21, 83, 72, 0.13);
  --ql-glass-shadow: inset 0 0 0 0.5px var(--ql-glass-edge), 0 16px 36px -24px rgba(20, 75, 63, 0.34);
  --ql-card-top: #FFFEF9;
  --ql-card-bottom: #FEF9EE;
  --ql-card-border: rgba(21, 86, 74, 0.17);
  --ql-card-focus: rgba(13, 126, 110, 0.55);
  --ql-focus-halo: rgba(16, 125, 109, 0.13);
  --ql-card-shadow: 0 16px 34px -24px rgba(24, 78, 67, 0.24), 0 3px 10px -8px rgba(24, 78, 67, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.96);
  --ql-add-bg: #ECF0E5;
  --ql-add-ink: #175E53;
  --ql-add-edge: rgba(26, 91, 78, 0.11);
  --ql-add-hover: #DFEBDF;
  --ql-primary-bg: linear-gradient(135deg, #0E6D62 0%, #117F72 100%);
  --ql-primary-hover: linear-gradient(135deg, #0C6158 0%, #0E7568 100%);
  --ql-primary-ink: #FFFDF7;
  --ql-primary-shadow: 0 8px 18px -8px rgba(12, 105, 91, 0.64), inset 0 1px 0 rgba(255, 255, 255, 0.24);
  --ql-bubble-bg: linear-gradient(135deg, #17564F 0%, #126B60 54%, #0D796C 100%);
  --ql-bubble-shadow: 0 12px 26px -14px rgba(13, 94, 82, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.16);
  --ql-selection: rgba(38, 146, 127, 0.22);

  /* Deeper, softer paper shadows */
  --dsw-shadow-lv1: 0 2px 6px rgba(17, 53, 46, 0.07);
  --dsw-shadow-lv1-blur: 0 6px 16px rgba(17, 53, 46, 0.05);
  --dsw-shadow-lv2: 0 6px 18px rgba(17, 53, 46, 0.06), 0 2px 8px rgba(17, 53, 46, 0.05);
  --dsw-shadow-lv3: 0 0 1px rgba(17, 53, 46, 0.14), 0 0 5px rgba(17, 53, 46, 0.03), 0 18px 42px rgba(17, 53, 46, 0.12);
  --dsw-linear-gradient-think: linear-gradient(180deg, rgba(255, 252, 243, 0.97) 20%, rgba(255, 252, 243, 0) 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #F0ECDF 20%, rgba(240, 236, 223, 0) 100%);
  --dsw-menu-backdrop-filter: blur(26px) saturate(135%);
}

body[data-dsh-skin="${SKIN}"][data-ds-dark-theme] {
  /* Dark · night mist in a pine forest */
  --ql-side-top: #081514;
  --ql-side-mid: #0E2421;
  --ql-side-end: #173B35;
  --ql-side-glow: rgba(89, 181, 159, 0.18);
  --ql-side-warm: rgba(215, 165, 104, 0.08);
  --ql-canvas-warm: rgba(209, 156, 92, 0.11);
  --ql-canvas-cool: rgba(52, 153, 133, 0.16);
  --ql-hairline: rgba(163, 214, 196, 0.14);
  --ql-glass: rgba(20, 38, 35, 0.76);
  --ql-glass-edge: rgba(145, 212, 193, 0.18);
  --ql-glass-shadow: inset 0 0 0 0.5px var(--ql-glass-edge), 0 20px 44px -26px rgba(0, 0, 0, 0.74);
  --ql-card-top: #1C312E;
  --ql-card-bottom: #162925;
  --ql-card-border: rgba(139, 209, 188, 0.21);
  --ql-card-focus: rgba(106, 212, 186, 0.64);
  --ql-focus-halo: rgba(91, 205, 176, 0.12);
  --ql-card-shadow: 0 28px 58px -26px rgba(0, 0, 0, 0.76), 0 4px 14px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(225, 245, 236, 0.07);
  --ql-add-bg: #27413A;
  --ql-add-ink: #A5E2D0;
  --ql-add-edge: rgba(185, 235, 218, 0.13);
  --ql-add-hover: #31544B;
  --ql-primary-bg: linear-gradient(135deg, #3BB7A2 0%, #6BD4C0 100%);
  --ql-primary-hover: linear-gradient(135deg, #4AC4AF 0%, #80E0CD 100%);
  --ql-primary-ink: #0A2821;
  --ql-primary-shadow: 0 10px 22px -8px rgba(42, 171, 147, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.28);
  --ql-bubble-bg: linear-gradient(135deg, #1D6259 0%, #1A776B 56%, #158172 100%);
  --ql-bubble-shadow: 0 16px 32px -16px rgba(0, 0, 0, 0.64), inset 0 0 0 1px rgba(180, 236, 221, 0.19), inset 0 1px 0 rgba(255, 255, 255, 0.13);
  --ql-selection: rgba(110, 210, 186, 0.24);

  --dsw-shadow-lv1: 0 2px 8px rgba(0, 0, 0, 0.25);
  --dsw-shadow-lv1-blur: 0 6px 18px rgba(0, 0, 0, 0.22);
  --dsw-shadow-lv2: 0 8px 20px rgba(0, 0, 0, 0.25), 0 2px 8px rgba(0, 0, 0, 0.20);
  --dsw-shadow-lv3: 0 0 1px rgba(172, 218, 203, 0.22), 0 0 5px rgba(0, 0, 0, 0.22), 0 20px 48px rgba(0, 0, 0, 0.40);
  --dsw-linear-gradient-think: linear-gradient(180deg, #1D312D 20%, rgba(29, 49, 45, 0) 100%);
  --dsw-linear-think-select: linear-gradient(180deg, #263E38 20%, rgba(38, 62, 56, 0) 100%);
}

/* Softer two-layer elevation, re-declared per element like the host does. */
body[data-dsh-skin="${SKIN}"],
body[data-dsh-skin="${SKIN}"] * {
  --dsw-elevation-panel: var(--dsw-elevation-stroke), 0 4px 12px 0 rgba(14, 51, 44, 0.05), 0 0 18px 0 rgba(14, 51, 44, 0.035);
  --dsw-elevation-prominent: var(--dsw-elevation-stroke), 0 5px 14px 0 rgba(14, 51, 44, 0.07), 0 0 24px 0 rgba(14, 51, 44, 0.06);
  --dsw-elevation-soft: var(--dsw-elevation-stroke), 0 6px 20px 0 rgba(14, 51, 44, 0.04), 0 0 28px 0 rgba(14, 51, 44, 0.045);
}

body[data-dsh-skin="${SKIN}"]::selection,
body[data-dsh-skin="${SKIN}"] ::selection {
  background: var(--ql-selection);
}

/* ── The paper canvas ─────────────────────────────────────────────────── */
body[data-dsh-skin="${SKIN}"] .mP3x-q_centerCol {
  background:
    radial-gradient(56% 72% at 90% -4%, var(--ql-canvas-warm) 0%, transparent 68%),
    radial-gradient(48% 70% at 0% 100%, var(--ql-canvas-cool) 0%, transparent 68%),
    var(--dsw-alias-bg-base);
}
body[data-dsh-skin="${SKIN}"] .an3WzG_root {
  background: transparent;
}
body[data-dsh-skin="${SKIN}"] .an3WzG_header {
  border-bottom-color: var(--ql-hairline);
  background: linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-bg-layer-1) 35%, transparent), transparent);
}
body[data-dsh-skin="${SKIN}"] .an3WzG_headerBlank {
  border-bottom-color: transparent;
  background: transparent;
}
body[data-dsh-skin="${SKIN}"] .an3WzG_crumbCurrent {
  font-family: var(--ql-font-display);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.015em;
}

/* ── The forest-green sidebar ─────────────────────────────────────────── */
body[data-dsh-skin="${SKIN}"] .wtg9ga_root {
  /* Local palette: dark evergreen in both schemes, with ivory ink. */
  --dsw-alias-label-primary: #F3F6EB;
  --dsw-alias-label-primary-dimmed: #F8F8F0;
  --dsw-alias-label-primary-bluish: #E4F3EC;
  --dsw-alias-label-secondary: #CCDDD3;
  --dsw-alias-label-tertiary: #B8D0C5;
  --dsw-alias-label-caption: #9FB8AD;
  --dsw-alias-label-dimmed: #45635B;
  --dsw-alias-label-primary-inverted: #123B35;
  --dsw-alias-label-primary-foreground: #123B35;
  --dsw-alias-button-elevated-fill: rgba(244, 247, 234, 0.08);
  --dsw-alias-button-floating-fill: rgba(244, 247, 234, 0.08);
  --dsw-alias-button-floating-hover: rgba(244, 247, 234, 0.15);
  --dsw-alias-interactive-bg-hover: rgba(231, 244, 235, 0.085);
  --dsw-alias-interactive-bg-active: rgba(231, 244, 235, 0.14);
  --dsw-alias-interactive-bg-hover-solid: rgba(231, 244, 235, 0.14);
  --dsw-alias-interactive-bg-hover-accent: rgba(231, 244, 235, 0.18);
  --dsw-alias-border-l1: rgba(231, 244, 235, 0.07);
  --dsw-alias-border-l2-darkmode-thin: rgba(231, 244, 235, 0.10);
  --dsw-alias-border-l2: rgba(231, 244, 235, 0.12);
  --dsw-alias-border-l3: rgba(231, 244, 235, 0.16);
  --dsw-alias-border-l4: rgba(231, 244, 235, 0.24);
  --dsw-alias-state-business-primary: #9ADBC8;
  --dsw-alias-state-business-tertiary: rgba(131, 205, 184, 0.18);
  --dsw-alias-state-success-primary: #74D8A5;
  --dsw-alias-state-warn-primary: #F2C078;
  --dsw-alias-state-error-primary: #FFA496;
  --dsw-alias-state-idle-primary: #78948A;
  --dsw-alias-link: #A5E0CE;
  --dsw-alias-bg-layer-2: rgba(242, 248, 236, 0.08);
  --dsw-alias-bg-skeleton: rgba(236, 247, 238, 0.08);
  --dsw-alias-card-fill: rgba(242, 248, 236, 0.06);
  --dsw-alias-card-fill-hover: rgba(242, 248, 236, 0.10);
  --dsw-alias-button-ghost-active-fill: rgba(236, 247, 238, 0.12);
  --dsw-alias-button-ghost-active-hover: rgba(236, 247, 238, 0.17);
  --dsw-alias-button-ghost-active-border: rgba(178, 222, 205, 0.60);
  --dsw-specific-sidebar-fill: var(--ql-side-end);
  --dsw-alias-scrollbar-bg-l1: rgba(220, 239, 228, 0.21);
  --dsw-alias-scrollbar-bg-l2: rgba(220, 239, 228, 0.28);
  --dsw-alias-scrollbar-hover-l1: rgba(220, 239, 228, 0.36);
  --dsw-alias-scrollbar-hover-l2: rgba(220, 239, 228, 0.44);
  color: var(--dsw-alias-label-primary);
  border-top-left-radius: var(--dsh-windows-content-radius, 0px);
  background:
    radial-gradient(124% 48% at 0% 0%, var(--ql-side-glow) 0%, transparent 58%),
    radial-gradient(112% 42% at 100% 100%, var(--ql-side-warm) 0%, transparent 62%),
    linear-gradient(158deg, var(--ql-side-top) 0%, var(--ql-side-mid) 54%, var(--ql-side-end) 100%);
  background-color: var(--ql-side-top);
}
body[data-dsh-skin="${SKIN}"] .wtg9ga_root .wtg9ga_logoRow {
  color: #F7F4E7;
}
body[data-dsh-skin="${SKIN}"] .wtg9ga_root .wtg9ga_panelGlyph {
  color: #98D1BF;
  transition: color 160ms ease;
}
body[data-dsh-skin="${SKIN}"] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_panelEntryActive {
  background: linear-gradient(90deg, rgba(228, 244, 232, 0.13), rgba(228, 244, 232, 0.06));
  box-shadow: inset 2px 0 0 #E8D6A1;
}
body[data-dsh-skin="${SKIN}"] .wtg9ga_root .wtg9ga_panelEntryActive .wtg9ga_panelGlyph {
  color: #F0DCA8;
}
body[data-dsh-skin="${SKIN}"] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSessionRow {
  margin-bottom: 10px;
}
body[data-dsh-skin="${SKIN}"] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSession {
  height: 40px;
  border: 0;
  border-radius: 14px;
  background: linear-gradient(135deg, #FAF2DF 0%, #E0F0E6 100%);
  color: #163B35;
  font-weight: 600;
  letter-spacing: 0.06em;
  box-shadow: 0 12px 24px -16px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.80), inset 0 0 0 1px rgba(255, 255, 255, 0.28);
  transition: filter 160ms ease, box-shadow 160ms ease, transform 160ms ease;
}
body[data-dsh-skin="${SKIN}"] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSessionContent > svg {
  color: #197B6F;
}
@media (hover: hover) {
  body[data-dsh-skin="${SKIN}"] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSession:hover {
    background: linear-gradient(135deg, #FFF7E7 0%, #E6F4EB 100%);
    box-shadow: 0 16px 28px -16px rgba(0, 0, 0, 0.70), inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 0 0 1px rgba(255, 255, 255, 0.34);
    filter: brightness(1.02);
    transform: translateY(-1px);
  }
}
body[data-dsh-skin="${SKIN}"] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSession:active {
  transform: translateY(0);
}
body[data-dsh-skin="${SKIN}"] .GAkraW_sectionLabel {
  font-weight: 500;
  letter-spacing: 0.09em;
}
body[data-dsh-skin="${SKIN}"] .wnFoaW_sessionRow.wnFoaW_selected {
  background: linear-gradient(90deg, rgba(137, 211, 188, 0.24) 0%, rgba(137, 211, 188, 0.09) 100%);
  box-shadow: inset 2px 0 0 #E8D6A1;
}
body[data-dsh-skin="${SKIN}"] .wnFoaW_sessionRow.wnFoaW_selected .wnFoaW_title {
  font-weight: 500;
}

/* ── Conversation: jade message, gently lit composer ──────────────────── */
body[data-dsh-skin="${SKIN}"] ._0b_jRq_bubble {
  padding: 11px 18px;
  border-radius: 20px 20px 8px 20px;
  background: var(--ql-bubble-bg);
  color: #FFFEF7;
  letter-spacing: 0.01em;
  box-shadow: var(--ql-bubble-shadow);
}
body[data-dsh-skin="${SKIN}"] .GRgSLq_card {
  border: 1px solid var(--ql-card-border);
  background: linear-gradient(180deg, var(--ql-card-top) 0%, var(--ql-card-bottom) 100%);
  box-shadow: var(--ql-card-shadow);
  transition: border-color 180ms ease, box-shadow 180ms ease;
}
body[data-dsh-skin="${SKIN}"] .GRgSLq_card:focus-within {
  border-color: var(--ql-card-focus);
  box-shadow: var(--ql-card-shadow), 0 0 0 3px var(--ql-focus-halo);
}
body[data-dsh-skin="${SKIN}"] .GRgSLq_add {
  background: var(--ql-add-bg);
  color: var(--ql-add-ink);
  box-shadow: inset 0 0 0 1px var(--ql-add-edge);
  transition: background-color 150ms ease;
}
body[data-dsh-skin="${SKIN}"] .GRgSLq_add:hover:not(:disabled) {
  background: var(--ql-add-hover);
}
body[data-dsh-skin="${SKIN}"] .GRgSLq_primary {
  background: var(--ql-primary-bg);
  color: var(--ql-primary-ink);
  box-shadow: var(--ql-primary-shadow);
  transition: filter 150ms ease, box-shadow 150ms ease;
}
body[data-dsh-skin="${SKIN}"] .GRgSLq_primary:hover:not(:disabled) {
  background: var(--ql-primary-hover);
  filter: saturate(1.04);
}
body[data-dsh-skin="${SKIN}"] .DXuOLW_root {
  background: var(--ql-glass);
  box-shadow: var(--ql-glass-shadow);
  backdrop-filter: blur(22px) saturate(135%);
}
body[data-dsh-skin="${SKIN}"] .dsh-vc-bar {
  border-color: var(--ql-glass-edge);
  border-radius: 14px;
  background: color-mix(in srgb, var(--ql-glass) 84%, var(--dsw-alias-bg-layer-1));
  box-shadow: 0 12px 30px -24px rgba(20, 75, 63, 0.32);
}
body[data-dsh-skin="${SKIN}"] .dsh-vc-message {
  color: var(--dsw-alias-state-warn-label);
  font-weight: 500;
}

/* ── A little editorial character for display type ───────────────────── */
body[data-dsh-skin="${SKIN}"] .WOwLGG_headline {
  font-family: var(--ql-font-display);
  font-weight: 600;
  letter-spacing: 0.015em;
}
body[data-dsh-skin="${SKIN}"] .GRA1Wq_markdown :where(h1, h2, h3) {
  font-family: var(--ql-font-display);
  letter-spacing: 0.01em;
}

/* Respect reduced-motion: keep the polish, remove our transitions. */
@media (prefers-reduced-motion: reduce) {
  body[data-dsh-skin="${SKIN}"] .wtg9ga_root .wtg9ga_panelGlyph,
  body[data-dsh-skin="${SKIN}"] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSession,
  body[data-dsh-skin="${SKIN}"] .GRgSLq_card,
  body[data-dsh-skin="${SKIN}"] .GRgSLq_add,
  body[data-dsh-skin="${SKIN}"] .GRgSLq_primary {
    transition: none;
  }
  body[data-dsh-skin="${SKIN}"] .wtg9ga_root:not(.wtg9ga_collapsed) .wtg9ga_newSession:hover {
    transform: none;
  }
}
`;

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => {
          const body = document.body;
          if (!body) return () => {};
          const previousSkin = body.getAttribute('data-dsh-skin');
          const style = document.createElement('style');
          style.id = 'dsh-qinglan-skin-styles';
          style.setAttribute('data-dsh-skin-style', SKIN);
          style.textContent = CSS;
          document.head.appendChild(style);
          body.setAttribute('data-dsh-skin', SKIN);
          const releaseTokens = ctx.theme.overrideTokens(SOURCE, TOKENS);
          return () => {
            releaseTokens();
            style.remove();
            if (previousSkin === null) body.removeAttribute('data-dsh-skin');
            else body.setAttribute('data-dsh-skin', previousSkin);
          };
        });
      },
    };
  },
});
