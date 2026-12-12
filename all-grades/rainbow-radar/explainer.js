// Diagrams for the "How rainbows form" section.
(function () {
  const rad = d => d * Math.PI / 180;
  const deg = r => r * 180 / Math.PI;

  // --- Diagram 1: light path through one raindrop (computed from Snell's law) ---
  function path(n) {
    const i = Math.acos(Math.sqrt((n * n - 1) / 3));      // incidence angle at minimum deviation
    const r = Math.asin(Math.sin(i) / n);                  // refraction angle (Snell's law)
    const D = 180 + 2 * deg(i) - 4 * deg(r);               // total deviation in degrees
    return { i: deg(i), r: deg(r), D };
  }

  function dropDiagram(el) {
    const cx = 300, cy = 140, R = 95;
    const colors = [
      { n: 1.331, c: '#ff4d6d', name: 'red' },
      { n: 1.337, c: '#5cf08a', name: 'green' },
      { n: 1.343, c: '#a07bff', name: 'violet' }
    ];
    const mid = path(1.337);
    const sv = (mx, my) => [cx + mx, cy - my]; // math (y up) to svg (y down)
    let rays = '';
    let C0 = null;
    colors.forEach(col => {
      const p = path(col.n);
      const A = sv(-R * Math.cos(rad(p.i)), R * Math.sin(rad(p.i)));
      const phiB = 2 * p.r - p.i;
      const B = sv(R * Math.cos(rad(phiB)), R * Math.sin(rad(phiB)));
      const phiC = phiB - (180 - 2 * p.r);
      const C = sv(R * Math.cos(rad(phiC)), R * Math.sin(rad(phiC)));
      if (col.name === 'green') C0 = C;
      // spread between colors is only ~1.5 degrees in real life, so we exaggerate it 4x to be visible
      const Dshow = mid.D + (p.D - mid.D) * 4;
      const dx = Math.cos(rad(Dshow)), dy = Math.sin(rad(Dshow));
      const E = [C[0] + dx * 230, C[1] + dy * 230];
      rays += `<polyline points="${A.join(',')} ${B.join(',')} ${C.join(',')} ${E.join(',')}" fill="none" stroke="${col.c}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    });
    const Amid = sv(-R * Math.cos(rad(mid.i)), R * Math.sin(rad(mid.i)));
    const dx = Math.cos(rad(mid.D)), dy = Math.sin(rad(mid.D));
    const O = [C0[0] + dx * 130, C0[1] + dy * 130];
    const arcR = 70;
    const a1 = [O[0] + arcR, O[1]];
    const a2 = [O[0] + arcR * Math.cos(rad(180 - mid.D)), O[1] - arcR * Math.sin(rad(180 - mid.D))];

    el.innerHTML = `
    <svg viewBox="0 0 560 380" role="img" aria-labelledby="drop-title drop-desc" xmlns="http://www.w3.org/2000/svg">
      <title id="drop-title">Sunlight passing through a raindrop</title>
      <desc id="drop-desc">White sunlight enters the top left of a raindrop, bends and splits into colors, reflects off the back, bends again on the way out, and leaves heading back toward the observer at about 42 degrees from the direction opposite the sun.</desc>
      <circle cx="${cx}" cy="${cy}" r="${R}" class="d-drop"/>
      <line x1="20" y1="${Amid[1]}" x2="${Amid[0]}" y2="${Amid[1]}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 ${Amid[1] - 14} l22 14 l-22 14" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>
      ${rays}
      <circle cx="${Amid[0]}" cy="${Amid[1]}" r="4" fill="#fff"/>
      <text x="22" y="${Amid[1] - 26}" class="d-label">Sunlight</text>
      <text x="${Amid[0] - 100}" y="${Amid[1] + 52}" class="d-note">1 Refraction: light bends</text>
      <text x="${Amid[0] - 100}" y="${Amid[1] + 68}" class="d-note">as it enters the water</text>
      <text x="${cx + R + 12}" y="${cy + 30}" class="d-note">2 Reflection off</text>
      <text x="${cx + R + 12}" y="${cy + 46}" class="d-note">the back of the drop</text>
      <text x="${C0[0] + 22}" y="${C0[1] + 22}" class="d-note">3 Refraction again on exit</text>
      <line x1="${O[0]}" y1="${O[1]}" x2="${O[0] + 250}" y2="${O[1]}" stroke="#9fb4d8" stroke-width="1.5" stroke-dasharray="5 5"/>
      <path d="M${a1[0]} ${a1[1]} A${arcR} ${arcR} 0 0 0 ${a2[0].toFixed(1)} ${a2[1].toFixed(1)}" fill="none" stroke="#ffe14d" stroke-width="2.2"/>
      <text x="${O[0] + arcR + 10}" y="${O[1] - 10}" class="d-angle">42°</text>
      <text x="${O[0] + 90}" y="${O[1] + 22}" class="d-note">Direction away from the sun</text>
      <circle cx="${O[0]}" cy="${O[1]}" r="7" fill="#ffe14d"/>
      <text x="${O[0] + 14}" y="${O[1] + 5}" class="d-label">You</text>
      <text x="${O[0] + 90}" y="${O[1] + 42}" class="d-note">(color spread is exaggerated)</text>
    </svg>`;
  }

  // --- Diagram 2: where the bow sits for a given sun height ---
  function skyDiagram(el, readout, slider) {
    const W = 460, H = 330, x0 = W / 2, y0 = 240, s = 4.2;
    const bands = ['#ff3b5c', '#ff9d2e', '#ffe14d', '#3be37a', '#3bb7ff', '#9a6bff'];
    function draw(h) {
      const cy = y0 + h * s;
      const primary = bands.map((c, k) => {
        const r = (42.2 - k * 0.28) * s;
        return `<circle cx="${x0}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="2.6"/>`;
      }).join('');
      const secondary = bands.slice().reverse().map((c, k) => {
        const r = (50.8 + k * 0.4) * s;
        return `<circle cx="${x0}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="2" opacity=".35"/>`;
      }).join('');
      const marker = cy < H - 10
        ? `<circle cx="${x0}" cy="${cy}" r="5" fill="#ffe14d"/><text x="${x0 + 12}" y="${cy + 4}" class="d-note">Antisolar point (opposite the sun)</text>`
        : '';
      el.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Rainbow position in the sky for a sun ${h} degrees high" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="above"><rect x="0" y="0" width="${W}" height="${y0}"/></clipPath>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <rect x="0" y="0" width="${W}" height="${y0}" class="d-sky"/>
        <rect x="0" y="${y0}" width="${W}" height="${H - y0}" class="d-ground"/>
        <g clip-path="url(#above)" filter="url(#glow)">${secondary}${primary}</g>
        <line x1="0" y1="${y0}" x2="${W}" y2="${y0}" stroke="#9fb4d8" stroke-width="1.5"/>
        <text x="10" y="${y0 - 8}" class="d-note">Horizon</text>
        <text x="10" y="22" class="d-note">You are facing away from the sun</text>
        ${marker}
      </svg>`;
      const peak = 42 - h;
      readout.textContent = peak > 0
        ? `Sun ${h}° high → the main rainbow peaks about ${peak.toFixed(0)}° above the horizon.`
        : `Sun ${h}° high → the whole rainbow sits below the horizon. You would need a hillside or an airplane window.`;
    }
    slider.addEventListener('input', () => draw(+slider.value));
    draw(+slider.value);
  }

  window.Explainer = {
    init() {
      const d = document.getElementById('drop-diagram');
      if (d) dropDiagram(d);
      const s = document.getElementById('sky-diagram');
      const r = document.getElementById('sky-readout');
      const sl = document.getElementById('sky-slider');
      if (s && r && sl) skyDiagram(s, r, sl);
    }
  };
})();
