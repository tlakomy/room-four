// Reads a drawn sign. Compares the drawing to every sign in the dictionary as a cloud of points,
// so stroke order and stroke count do not matter, only the shape.
(() => {
'use strict';
const N = 48;
// strokes as polylines in a 0..100 box
const TPL = {
 yama: [[[50,12],[50,82]], [[16,42],[16,84],[84,84]], [[84,42],[84,84]]],
 kawa: [[[20,14],[20,55],[10,88]], [[50,20],[50,78]], [[80,12],[80,90]]],
 ki: [[[12,34],[88,34]], [[50,8],[50,92]], [[48,36],[32,60],[10,78]], [[52,36],[68,60],[90,78]]],
 hi: [[[24,12],[24,88]], [[24,12],[76,12],[76,88]], [[24,50],[76,50]], [[24,88],[76,88]]],
 tsuki: [[[28,10],[28,60],[14,90]], [[28,10],[76,10],[76,90],[64,86]], [[28,34],[76,34]], [[28,58],[76,58]]],
 hito: [[[52,10],[42,46],[10,90]], [[46,40],[62,66],[92,90]]],
 ta: [[[14,18],[14,84]], [[14,18],[86,18],[86,84]], [[14,51],[86,51]], [[50,18],[50,84]], [[14,84],[86,84]]],
 me: [[[28,8],[28,92]], [[28,8],[72,8],[72,92]], [[28,36],[72,36]], [[28,64],[72,64]], [[28,92],[72,92]]],
 hinote: [[[18,30],[28,48]], [[82,26],[70,46]], [[50,8],[46,50],[12,92]], [[48,48],[64,74],[90,92]]],
};
const len = s => { let l = 0; for (let i = 1; i < s.length; i++) l += Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); return l; };
function cloud(strokes) {
  const st = strokes.filter(s => s.length > 1); const L = st.reduce((a, s) => a + len(s), 0); if (!st.length || L < 20) return null;
  const pts = []; const step = L / (N - 1); let acc = 0, next = 0;
  for (const s of st) for (let i = 1; i < s.length; i++) { const d = Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1]); if (!d) continue;
    while (next <= acc + d + 1e-6 && pts.length < N) { const t = (next - acc) / d; pts.push([s[i - 1][0] + t * (s[i][0] - s[i - 1][0]), s[i - 1][1] + t * (s[i][1] - s[i - 1][1])]); next += step; } acc += d; }
  while (pts.length < N) pts.push(pts[pts.length - 1].slice());
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  // scale each axis to the box, but keep some of the original proportions
  const w = Math.max(x1 - x0, 1), h = Math.max(y1 - y0, 1), m = Math.max(w, h), sw = Math.max(w, m * .55), sh = Math.max(h, m * .55), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  return pts.map(([x, y]) => [(x - cx) / sw, (y - cy) / sh]);
}
const near = (a, b) => { let t = 0; for (const p of a) { let m = 9; for (const q of b) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < m) m = d; } t += m; } return t / a.length; };
const dist = (a, b) => (near(a, b) + near(b, a)) / 2 + .35 * Math.max(near(a, b), near(b, a));
const T = Object.fromEntries(Object.entries(TPL).map(([k, s]) => [k, cloud(s)]));
// returns [{id, d}] best first, or null when there is nothing to read
function read(strokes) { const c = cloud(strokes); if (!c) return null; return Object.entries(T).map(([id, t]) => ({ id, d: dist(c, t) })).sort((a, b) => a.d - b.d); }
// is the drawing good enough to count as `want`?
function match(strokes, want) { const r = read(strokes); if (!r) return { ok: false, best: null }; const w = r.find(x => x.id === want), b = r[0]; return { ok: b.id === want ? w.d < .2 : w.d < .13 && w.d < b.d * 1.12, best: b.d < .24 ? b.id : null, r }; }
window.Ink = { read, match, TPL };
})();
