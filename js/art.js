/* MYST prototype: drawings made in code (cat mascot, password pictures, badges). */
const INK = '#4D362C';

// The cat mascot, redrawn from cat.png: square head, pointy ears, almond eyes,
// triangle nose, whiskers, thin neck, triangle body, curly tail.
function catSVG(color = '#F0C560', opts = {}) {
  const cls = 'cat' + (opts.anim ? ' cat--anim' : '') + (opts.cls ? ' ' + opts.cls : '');
  const label = opts.label === false ? 'aria-hidden="true"' : `role="img" aria-label="${t('catAlt')}"`;
  return `<svg class="${cls}" viewBox="0 0 220 300" ${label}>
  <g stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
    <path class="cat__tail" d="M140 284 C178 286 186 246 174 220 C164 198 172 172 192 176 C208 180 206 204 190 204 C178 204 178 190 188 190" fill="none"/>
    <path d="M100 178 C82 178 72 200 62 230 C52 262 50 284 64 288 L136 288 C150 284 148 262 138 230 C128 200 118 178 100 178 Z" fill="${color}"/>
    <path d="M72 288 Q80 266 90 288 Z M110 288 Q120 266 128 288 Z" fill="#fff"/>
    <path d="M94 140 L91 184 L109 184 L106 140 Z" fill="${color}"/>
    <path d="M56 64 C56 36 66 22 72 20 C80 24 86 44 86 62 Z" fill="${color}"/>
    <path d="M144 64 C144 36 134 22 128 20 C120 24 114 44 114 62 Z" fill="${color}"/>
    <rect x="46" y="58" width="108" height="86" rx="18" fill="${color}"/>
    <g class="cat__eyes">
      <path d="M58 92 Q76 74 94 92 Q76 106 58 92 Z" fill="#fff"/>
      <path d="M106 92 Q124 74 142 92 Q124 106 106 92 Z" fill="#fff"/>
      <ellipse cx="78" cy="91" rx="4.5" ry="9" fill="${INK}" stroke="none"/>
      <ellipse cx="126" cy="91" rx="4.5" ry="9" fill="${INK}" stroke="none"/>
    </g>
    <path d="M91 112 L109 112 L100 123 Z" fill="${INK}"/>
    <g stroke-width="3" fill="none">
      <path d="M48 106 L16 98 M48 114 L14 114 M48 122 L16 132"/>
      <path d="M152 106 L184 98 M152 114 L186 114 M152 122 L184 132"/>
    </g>
  </g>
</svg>`;
}

// Small flat pictures (64x64) for the picture password and badges
const ICONS = {
  cat: (c = '#F0C560') => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M14 22 L18 8 L26 18 Z M50 22 L46 8 L38 18 Z" fill="${c}"/><rect x="12" y="16" width="40" height="34" rx="8" fill="${c}"/><circle cx="25" cy="31" r="3" fill="${INK}"/><circle cx="39" cy="31" r="3" fill="${INK}"/><path d="M29 39 L35 39 L32 43 Z" fill="${INK}"/></g>`,
  pyramid: () => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M32 10 L58 52 L6 52 Z" fill="#E6BB76"/><path d="M32 10 L58 52 L38 52 Z" fill="#C39A5A"/></g>`,
  sun: () => `<g stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M32 4 V12 M32 52 V60 M4 32 H12 M52 32 H60 M12 12 L18 18 M46 46 L52 52 M52 12 L46 18 M12 52 L18 46"/><circle cx="32" cy="32" r="13" fill="#F0C560"/></g>`,
  wave: () => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><rect x="6" y="14" width="52" height="38" rx="10" fill="#6EABA3"/><path d="M12 30 Q20 22 28 30 T44 30 T56 28 M12 42 Q20 34 28 42 T44 42 T56 40" fill="none" stroke="#fff"/></g>`,
  crown: () => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M8 48 L10 18 L22 32 L32 12 L42 32 L54 18 L56 48 Z" fill="#F0C560"/><circle cx="32" cy="40" r="4" fill="#D8532B"/></g>`,
  scarab: () => `<g stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M18 22 L8 16 M18 34 L6 34 M18 46 L8 52 M46 22 L56 16 M46 34 L58 34 M46 46 L56 52" fill="none"/><ellipse cx="32" cy="36" rx="15" ry="20" fill="#2E7F86"/><path d="M32 18 V56" fill="none"/><circle cx="32" cy="12" r="6" fill="#2E7F86"/></g>`,
  palm: () => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M29 26 L27 58 L37 58 L35 26 Z" fill="#8F6440"/><path d="M32 24 Q14 10 4 22 Q18 18 32 26 Q46 18 60 22 Q50 10 32 24 Z M32 24 Q22 30 16 42 Q28 32 32 26 Q36 32 48 42 Q42 30 32 24 Z" fill="#3E7D44"/></g>`,
  ankh: () => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M32 6 C22 6 20 14 20 18 C20 24 26 28 29 30 L12 30 L12 38 L28 38 L28 60 L36 60 L36 38 L52 38 L52 30 L35 30 C38 28 44 24 44 18 C44 14 42 6 32 6 Z M32 13 C36 13 37 16 37 18 C37 22 34 25 32 27 C30 25 27 22 27 18 C27 16 28 13 32 13 Z" fill="#F0C560" fill-rule="evenodd"/></g>`,
  boat: () => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M32 8 L32 40" fill="none"/><path d="M34 10 L52 36 L34 36 Z" fill="#F6E8D0"/><path d="M6 42 L58 42 L48 54 L16 54 Z" fill="#8F6440"/></g>`,
};
function iconSVG(id, extra = '') {
  return `<svg class="icon ${extra}" viewBox="0 0 64 64" aria-hidden="true">${ICONS[id]()}</svg>`;
}

// Little confetti burst (skipped when reduced motion is on)
function confetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div');
  box.className = 'confetti';
  const cols = ['#F0C560', '#6EABA3', '#9CC874', '#D8532B', '#A9D5DC', '#E6BB76'];
  for (let i = 0; i < 80; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = cols[i % cols.length];
    p.style.animationDelay = Math.random() * 0.6 + 's';
    p.style.animationDuration = 1.8 + Math.random() * 1.4 + 's';
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 4000);
}
