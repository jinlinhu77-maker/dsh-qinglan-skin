/**
 * 圣诞初雪 — a seasonal, purely visual add-on.
 *
 * A hand-drawn Santa hat is attached to both account avatars (sidebar launcher
 * and Settings → Account), while the message composer grows a soft snowdrift
 * and a small two-depth snowfall above its top edge. Everything lives in
 * pointer-transparent pseudo-elements and is removed when the plugin unloads.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-christmas-snow',
  factory() {
    const MARK = 'data-dsh-christmas';
    const svgUrl = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}")`;

    const HAT_SVG = [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 40">',
      '<defs>',
      '<linearGradient id="cs-hat-red" x1="16" y1="29" x2="31" y2="7" gradientUnits="userSpaceOnUse">',
      '<stop stop-color="#AC1E30"/><stop offset=".52" stop-color="#D93742"/><stop offset="1" stop-color="#EF594C"/>',
      '</linearGradient>',
      '<linearGradient id="cs-hat-brim" x1="24" y1="23" x2="24" y2="38" gradientUnits="userSpaceOnUse">',
      '<stop stop-color="#FFFFFF"/><stop offset=".58" stop-color="#FAFCF7"/><stop offset="1" stop-color="#D4E4E2"/>',
      '</linearGradient>',
      '<linearGradient id="cs-hat-pom" x1="22" y1="1" x2="28" y2="8" gradientUnits="userSpaceOnUse">',
      '<stop stop-color="#FFFFFF"/><stop offset="1" stop-color="#DDEBE8"/>',
      '</linearGradient>',
      '</defs>',
      '<ellipse cx="24" cy="33.2" rx="18.5" ry="4" fill="#062C26" fill-opacity=".26"/>',
      '<path d="M10 31.5C10.8 24.9 14.8 15.9 20.1 9.6C22 7.2 24 5.4 25.5 5.4C27.4 5.4 29.6 7.6 31.6 10.8C35.2 16.5 37.6 25.1 38 31.5Z" fill="url(#cs-hat-red)"/>',
      '<path d="M15.9 29.6C17.4 22.4 20.8 14.5 24.4 8.8" fill="none" stroke="#FFD4C3" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>',
      '<path d="M33.4 29.4C32 23.2 29.6 17.3 26.8 12.2" fill="none" stroke="#8D1727" stroke-opacity=".36" stroke-width="1.25" stroke-linecap="round"/>',
      '<path d="M4.4 32C3.8 28.9 6.3 26.4 9.5 27.1C10.8 23.7 15.3 22.8 18 25.3C20.2 22.6 24.8 22.4 27.3 25C30.2 22.7 35 23.6 36.7 26.8C40.1 26.3 43.2 28.4 43.5 31.5C43.8 35 40.7 36.6 37.9 36.1C35.6 38.2 31.8 38.1 29.6 36.1C27.1 38.1 23.5 38.2 21 36.1C18.5 38.1 14.4 38 12.2 36.1C8.6 36.5 4.9 35.4 4.4 32Z" fill="url(#cs-hat-brim)" stroke="#B7CFCC" stroke-width=".55" stroke-linejoin="round"/>',
      '<circle cx="25.5" cy="4.8" r="4.4" fill="url(#cs-hat-pom)"/>',
      '<circle cx="24.1" cy="3.5" r="1.35" fill="#FFFFFF" fill-opacity=".9"/>',
      '<circle cx="27" cy="6.2" r="1.9" fill="#CFE2DF" fill-opacity=".55"/>',
      '</svg>',
    ].join('');

    // A low, wind-shaped snowdrift: two smooth contours sampled into a compact
    // path. Envelope tapers both ends to nothing so the snow melts into the card.
    const snowdriftPath = (() => {
      const WIDTH = 640;
      const STEPS = 84;
      const top = [];
      const bottom = [];
      for (let i = 0; i <= STEPS; i++) {
        const t = i / STEPS;
        const x = (t * WIDTH).toFixed(1);
        const envelope = Math.pow(Math.max(0, Math.sin(Math.PI * t)), 0.55);
        const waveA = Math.cos((t - 0.5) * Math.PI * 8);
        const waveB = Math.cos((t - 0.5) * Math.PI * 18);
        const waveC = Math.cos((t - 0.5) * Math.PI * 30);
        const thickness = envelope * (8.8 + 1.9 * waveA + 1.35 * waveB + 0.55 * waveC) * 1.25;
        top.push(x + ' ' + (24.5 - thickness).toFixed(1));
        bottom.push(x + ' ' + (24.5 + envelope * (0.9 + 1.5 * (0.5 + 0.5 * Math.cos((t - 0.5) * Math.PI * 20)))).toFixed(1));
      }
      return 'M' + top.join('L') + 'L' + bottom.reverse().join('L') + 'Z';
    })();

    const SNOW_CAP_SVG = [
      '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="32" viewBox="0 0 640 32" preserveAspectRatio="none">',
      '<defs>',
      '<linearGradient id="cs-cap" x1="0" y1="5" x2="0" y2="27" gradientUnits="userSpaceOnUse">',
      '<stop stop-color="#FFFFFF"/><stop offset=".44" stop-color="#FCFEFD"/><stop offset=".76" stop-color="#E3F1F5"/><stop offset="1" stop-color="#BADBE7"/>',
      '</linearGradient>',
      '</defs>',
      '<path d="' + snowdriftPath + '" fill="url(#cs-cap)"/>',
      '<g fill="#FFFFFF" fill-opacity=".8">',
      '<circle cx="143" cy="16.4" r="1.2"/><circle cx="327" cy="10" r="1.45"/><circle cx="512" cy="19.6" r="1.1"/>',
      '</g>',
      '</svg>',
    ].join('');

    const dot = (color, x, y, r, opacity) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" fill-opacity="${opacity}"/>`;
    const star = (color, x, y, s, opacity, angle) =>
      `<path transform="translate(${x} ${y}) rotate(${angle})" d="M0 ${-s}Q${s * 0.18} ${-s * 0.18} ${s} 0Q${s * 0.18} ${s * 0.18} 0 ${s}Q${-s * 0.18} ${s * 0.18} ${-s} 0Q${-s * 0.18} ${-s * 0.18} 0 ${-s}Z" fill="${color}" fill-opacity="${opacity}"/>`;
    const tile = (width, height, body) =>
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${body}</svg>`;

    const nearDots = [
      [26, 16, 2.15, 0.95], [88, 48, 1.4, 0.72], [151, 26, 2.5, 0.96], [262, 22, 2.05, 0.90],
      [308, 91, 1.55, 0.75], [57, 98, 1.8, 0.80], [187, 104, 1.7, 0.85], [237, 61, 1.2, 0.64],
      [113, 82, 1.3, 0.70], [279, 72, 1.05, 0.55], [14, 60, 1.05, 0.55], [180, 72, 1.15, 0.60],
    ];
    const nearStars = [
      [62, 35, 3.5, 0.90, 14], [200, 38, 2.9, 0.86, -16], [290, 45, 3.2, 0.90, 8],
      [122, 14, 2.4, 0.78, -12], [222, 95, 2.45, 0.80, 24], [39, 62, 1.8, 0.58, 30],
    ];
    const farDots = [
      [18, 12, 0.9, 0.54], [64, 36, 0.75, 0.46], [109, 14, 1.05, 0.58], [164, 48, 0.8, 0.48],
      [214, 18, 0.7, 0.40], [38, 64, 0.7, 0.42], [93, 70, 0.95, 0.52], [149, 73, 0.65, 0.38],
      [203, 61, 0.85, 0.45], [126, 44, 0.65, 0.36], [218, 76, 0.6, 0.34],
    ];
    const farStars = [[77, 16, 1.5, 0.48, 20], [178, 24, 1.3, 0.42, 0]];
    const snowTile = (width, height, color, dots, stars) =>
      tile(width, height, dots.map(([x, y, r, o]) => dot(color, x, y, r, o)).join('') + stars.map(([x, y, s, o, a]) => star(color, x, y, s, o, a)).join(''));

    const nearTileW = 328;
    const nearTileH = 120;
    const farTileW = 232;
    const farTileH = 80;
    const snowNearLight = svgUrl(snowTile(nearTileW, nearTileH, '#5D91A8', nearDots, nearStars));
    const snowFarLight = svgUrl(snowTile(farTileW, farTileH, '#79A6BA', farDots, farStars));
    const snowNearDark = svgUrl(snowTile(nearTileW, nearTileH, '#F8FDFF', nearDots, nearStars));
    const snowFarDark = svgUrl(snowTile(farTileW, farTileH, '#D4E8F0', farDots, farStars));

    const CSS = `
/* 圣诞初雪 — every rule is namespaced by the body marker and removed on unload. */
body[${MARK}="on"] {
  --cs-hat-art: ${svgUrl(HAT_SVG)};
  --cs-snow-cap: ${svgUrl(SNOW_CAP_SVG)};
  --cs-snow-near: ${snowNearLight};
  --cs-snow-far: ${snowFarLight};
  --cs-snow-shadow: rgba(30, 86, 105, 0.24);
  --cs-snow-cap-edge: rgba(46, 96, 116, 0.28);
  --cs-snow-bright-edge: rgba(255, 255, 255, 0.80);
}
body[${MARK}="on"][data-ds-dark-theme] {
  --cs-snow-near: ${snowNearDark};
  --cs-snow-far: ${snowFarDark};
  --cs-snow-shadow: rgba(178, 225, 244, 0.20);
  --cs-snow-cap-edge: rgba(0, 0, 0, 0.38);
  --cs-snow-bright-edge: rgba(190, 232, 247, 0.15);
}

/* ── A Santa hat for the account avatar ─────────────────────────────── */
body[${MARK}="on"] ._5Qcc8a_avatar,
body[${MARK}="on"] ._6qcDqa_avatar {
  position: relative;
  overflow: visible;
}
body[${MARK}="on"] ._5Qcc8a_avatar::before,
body[${MARK}="on"] ._6qcDqa_avatar::before {
  content: "";
  position: absolute;
  left: -15%;
  top: -78%;
  width: 130%;
  aspect-ratio: 48 / 40;
  z-index: 2;
  pointer-events: none;
  background: var(--cs-hat-art) center / 100% 100% no-repeat;
  filter: drop-shadow(0 1.2px 1.5px rgba(4, 34, 27, 0.42));
  transform-origin: 50% 94%;
  transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
@media (hover: hover) {
  body[${MARK}="on"] ._5Qcc8a_trigger:hover ._5Qcc8a_avatar::before,
  body[${MARK}="on"] ._5Qcc8a_trigger:focus-visible ._5Qcc8a_avatar::before,
  body[${MARK}="on"] ._6qcDqa_identity:hover ._6qcDqa_avatar::before {
    transform: translateY(-1.5px) scale(1.03);
  }
}

/* ── A small snowfall settling onto the message composer ────────────── */
body[${MARK}="on"] .GRgSLq_card::before {
  content: "";
  position: absolute;
  left: 10px;
  right: 10px;
  top: -24px;
  height: 34px;
  z-index: 3;
  pointer-events: none;
  background: var(--cs-snow-cap) center / 100% 100% no-repeat;
  filter: drop-shadow(0 1.7px 1.4px var(--cs-snow-cap-edge)) drop-shadow(0 -0.5px 0.5px var(--cs-snow-bright-edge));
}
body[${MARK}="on"] .GRgSLq_card::after {
  content: "";
  position: absolute;
  left: 10px;
  right: 10px;
  top: -54px;
  height: 72px;
  z-index: 2;
  pointer-events: none;
  background-image: var(--cs-snow-near), var(--cs-snow-far);
  background-repeat: repeat, repeat;
  background-size: ${nearTileW}px ${nearTileH}px, ${farTileW}px ${farTileH}px;
  background-position: 0 -${nearTileH}px, 27px -${farTileH}px;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 42%, #000 68%, transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 42%, #000 68%, transparent 100%);
  filter: drop-shadow(0 0 1px var(--cs-snow-shadow));
  animation: cs-snowfall 10s linear infinite;
  will-change: background-position;
}

@keyframes cs-snowfall {
  to {
    background-position: 0 0, 27px 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  body[${MARK}="on"] ._5Qcc8a_avatar::before,
  body[${MARK}="on"] ._6qcDqa_avatar::before {
    transition: none;
  }
  body[${MARK}="on"] ._5Qcc8a_trigger:hover ._5Qcc8a_avatar::before,
  body[${MARK}="on"] ._5Qcc8a_trigger:focus-visible ._5Qcc8a_avatar::before,
  body[${MARK}="on"] ._6qcDqa_identity:hover ._6qcDqa_avatar::before {
    transform: none;
  }
  body[${MARK}="on"] .GRgSLq_card::after {
    animation: none;
    will-change: auto;
  }
}
`;

    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => {
          const body = document.body;
          if (!body) return () => {};
          const previous = body.getAttribute(MARK);
          const style = document.createElement('style');
          style.id = 'dsh-christmas-snow-styles';
          style.setAttribute('data-dsh-christmas-style', 'on');
          style.textContent = CSS;
          document.head.appendChild(style);
          body.setAttribute(MARK, 'on');
          return () => {
            style.remove();
            if (previous === null) body.removeAttribute(MARK);
            else body.setAttribute(MARK, previous);
          };
        });
      },
    };
  },
});
