/* Vasu sky: colours follow the reader's own local clock.
   Shared by the reading site and the writing space. */
(function () {
  // [hour, skyTop, skyLow, far, mid, near, river, sun]
  const K = [
    [0,    '#0a1630', '#1b2b4f', '#1f2d4b', '#18243d', '#0f182a', '#2c4a74', '#dfe6f5'],
    [5,    '#141f40', '#3b3d68', '#2c3252', '#222845', '#171c31', '#3d5580', '#dfe6f5'],
    [6.5,  '#5d6fa8', '#f4b39a', '#8b80a6', '#6c6788', '#4a4865', '#d99c9b', '#ffd2a1'],
    [8,    '#8cc4ea', '#f6e3c6', '#a3bacb', '#7e99ac', '#5a7487', '#7fb6d6', '#fff1cf'],
    [12,   '#5fb1e6', '#cfe9f7', '#a1c0cf', '#6f93a6', '#486b7e', '#4f9fcf', '#fffbe8'],
    [16.5, '#6fb0dd', '#f1dfb8', '#a8b5c0', '#7d8fa0', '#56677a', '#6aa5c6', '#ffe6a8'],
    [18,   '#4b5c9c', '#ff9e6d', '#9b7087', '#73506d', '#4b344f', '#f0956f', '#ff7a45'],
    [19.3, '#26305e', '#a15f7a', '#4e4269', '#3a3152', '#262238', '#7d6a99', '#ffb27a'],
    [21,   '#0c1834', '#22305a', '#24304f', '#1b2541', '#111a2d', '#33507c', '#dfe6f5'],
    [24,   '#0a1630', '#1b2b4f', '#1f2d4b', '#18243d', '#0f182a', '#2c4a74', '#dfe6f5']
  ];
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => {
    const A = hex(a), B = hex(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };

  function palette(h) {
    let i = 0;
    while (K[i + 1][0] <= h) i++;
    const a = K[i], b = K[i + 1], t = (h - a[0]) / (b[0] - a[0]);
    const c = a.map((v, j) => j ? mix(v, b[j], t) : h);
    // reading surface: discrete so text contrast never drifts into grey
    let mood, paper, ink, soft, title;
    if (h >= 5 && h < 7) { mood = 'dawn'; paper = '#f7eeec'; ink = '#2a2433'; soft = '#6c6075'; title = '#fff7f0'; }
    else if (h >= 7 && h < 16.5) { mood = 'day'; paper = '#f2f7fa'; ink = '#14232e'; soft = '#4f6472'; title = '#0f2636'; }
    else if (h >= 16.5 && h < 18.6) { mood = 'sunset'; paper = '#fbeee6'; ink = '#2b1f2a'; soft = '#76596a'; title = '#fff6ee'; }
    else if (h >= 18.6 && h < 20.5) { mood = 'dusk'; paper = '#1c1a2f'; ink = '#f2e9ef'; soft = '#b6a8c2'; title = '#fff3ea'; }
    else { mood = 'night'; paper = '#0e192d'; ink = '#e6ebf3'; soft = '#9fb0c8'; title = '#eef2fb'; }
    return { h, skyTop: c[1], skyLow: c[2], far: c[3], mid: c[4], near: c[5], river: c[6], sun: c[7], mood, paper, ink, soft, title };
  }

  function now() { const d = new Date(); return d.getHours() + d.getMinutes() / 60; }

  function apply(h) {
    const p = palette(h == null ? now() : h);
    const r = document.documentElement.style;
    ['skyTop', 'skyLow', 'far', 'mid', 'near', 'river', 'sun', 'paper', 'ink', 'soft', 'title'].forEach(k => r.setProperty('--' + k, p[k]));
    document.documentElement.dataset.mood = p.mood;
    const dark = p.mood === 'dusk' || p.mood === 'night';
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    const m = document.querySelector('meta[name=theme-color]');
    if (m) m.content = p.skyTop;
    // sun by day, moon by night, both on a low arc
    const sunT = (p.h - 5.5) / 13.5, moonT = ((p.h + 24 - 18.5) % 24) / 12;
    const place = (el, t) => {
      if (!el) return;
      const up = t > 0 && t < 1;
      el.style.opacity = up ? 1 : 0;
      if (up) el.setAttribute('transform', `translate(${420 + t * 600} ${500 - Math.sin(Math.PI * t) * 380})`);
    };
    place(document.getElementById('sun'), sunT);
    place(document.getElementById('moon'), moonT);
    const stars = document.getElementById('stars');
    if (stars) stars.style.opacity = dark ? 1 : p.mood === 'dawn' ? 0.35 : 0;
    return p;
  }

  function stars(g, n) {
    if (!g) return;
    let s = 7, out = '';
    const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < n; i++) out += `<circle cx="${(rnd() * 1440).toFixed(0)}" cy="${(rnd() * 380).toFixed(0)}" r="${(rnd() * 1.4 + 0.3).toFixed(2)}"/>`;
    g.innerHTML = out;
  }

  window.Sky = { palette, apply, stars, now };
})();
