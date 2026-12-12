// Murphy the mascot, using his real photo with mood overlays.
// Five moods, 0 (shades on, unbothered) to 4 (ecstatic).
(function () {
  const CAPTIONS = [
    'Shades on. Nothing to see in the sky.',
    'Faint hope. The shades are staying on.',
    'Worth a glance at the sky.',
    'Grab your phone. Stand with the sun behind you!',
    'Rainbow weather! Murphy cannot sit still.'
  ];

  function levelFor(pct) {
    if (pct < 3) return 0;
    if (pct < 15) return 1;
    if (pct < 40) return 2;
    if (pct < 70) return 3;
    return 4;
  }

  function sparkle(x, y, s, color) {
    return `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z" fill="${color}" stroke="#070a14" stroke-width="2" stroke-linejoin="round"/>`;
  }

  function overlay(level) {
    let g = '';
    if (level <= 1) {
      // sunglasses, lined up with Murphy's eyes
      g += `
      <defs>
        <linearGradient id="mlens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2b1458"/><stop offset="1" stop-color="#0c2d4d"/>
        </linearGradient>
      </defs>
      <g transform="${level === 1 ? 'translate(0 34) ' : ''}rotate(-6 213 160)">
        <path d="M130 165 L86 150" stroke="#0b0b14" stroke-width="7" stroke-linecap="round"/>
        <path d="M296 160 L322 152" stroke="#0b0b14" stroke-width="7" stroke-linecap="round"/>
        <rect x="126" y="136" width="84" height="58" rx="24" fill="url(#mlens)" stroke="#0b0b14" stroke-width="7"/>
        <rect x="222" y="132" width="84" height="58" rx="24" fill="url(#mlens)" stroke="#0b0b14" stroke-width="7"/>
        <path d="M210 156 Q216 150 222 154" fill="none" stroke="#0b0b14" stroke-width="7"/>
        <path d="M142 152 L170 152 M142 164 L158 164" stroke="#6ee7ff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        <path d="M238 148 L266 148 M238 160 L254 160" stroke="#ff7ad9" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      </g>`;
    }
    if (level === 2) {
      g += `<g><circle cx="282" cy="74" r="26" fill="#0d1226" stroke="#5ef0ff" stroke-width="4"/><text x="282" y="86" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="34" fill="#5ef0ff">?</text></g>`;
    }
    if (level === 3) {
      g += sparkle(306, 62, 24, '#ffe14d') + sparkle(52, 80, 14, '#6ee7ff');
    }
    if (level === 4) {
      g += sparkle(298, 58, 28, '#ffe14d') + sparkle(56, 70, 20, '#6ee7ff') + sparkle(320, 150, 14, '#ff7ad9') + sparkle(40, 150, 12, '#ffe14d');
    }
    return g;
  }

  function svg(level) {
    return `<div class="mphoto lvl-${level}${level === 4 ? ' murphy-wiggle' : ''}">
      <div class="mphoto-in">
        <img src="assets/murphy.jpg" width="360" height="360" alt="Murphy, a fluffy white and tan dog, mood ${level + 1} of 5" decoding="async">
        <svg viewBox="0 0 360 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${overlay(level)}</svg>
      </div>
    </div>`;
  }

  window.Murphy = { svg, levelFor, CAPTIONS };
})();
