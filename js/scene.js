// What a place looks like through each lens. Shared by the TV and the phones, so positions always agree.
(() => {
'use strict';
const box = (x, y, w, h) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
// Corridor patches: x, y, width, height in % of the picture.
const PATCH = { camellia: [66.5, 60, 9, 13], kettle: [60.5, 59, 10.5, 16], moon: [49.8, 42.5, 6.7, 13.5], eye: [81, 33, 7, 16], foxman: [49.5, 44, 7.5, 26], lamp: [44.5, 6, 11.5, 21], scrollfox: [24.5, 37, 6.5, 25], blank: [24.5, 37, 6.5, 25], slipper: [22.5, 84, 9.5, 11], hand: [6, 6, 17.5, 94], tail: [60.5, 59, 10.5, 16] };
const patch = k => `<img class="patch" src="img/p_${k}.webp" alt="" style="${box(...PATCH[k])}">`;
const KEEPER = 'left:36.6%;bottom:0;width:19.6%';
// glowing paw prints down the corridor, seen only by lantern light
const paw = '<svg viewBox="0 0 40 40"><g fill="#ffd58a"><ellipse cx="20" cy="26" rx="9" ry="8"/><ellipse cx="8" cy="15" rx="4" ry="5.5" transform="rotate(-25 8 15)"/><ellipse cx="16" cy="8" rx="4" ry="6"/><ellipse cx="25" cy="8" rx="4" ry="6"/><ellipse cx="33" cy="15" rx="4" ry="5.5" transform="rotate(25 33 15)"/></g></svg>';
const hand = '<svg viewBox="0 0 60 70"><g fill="#ffd58a"><path d="M14 40q0-10 16-10t18 10q2 26-17 28T14 40z"/><rect x="13" y="8" width="8" height="30" rx="4" transform="rotate(-10 17 24)"/><rect x="24" y="2" width="8" height="34" rx="4"/><rect x="35" y="5" width="8" height="32" rx="4" transform="rotate(8 39 20)"/><rect x="46" y="16" width="7" height="25" rx="3.5" transform="rotate(20 49 28)"/><rect x="2" y="30" width="8" height="24" rx="4" transform="rotate(-48 6 42)"/></g></svg>';
function prints(odd) {
  let h = '';
  const n = 8, stop = odd === 'stop';
  for (let i = 0; i < n; i++) { if (stop && i > 3) break; const t = i / (n - 1), p = 1 - Math.pow(1 - t, 1.7), y = 95 - p * 33, x = 47 + (i % 2 ? 2.6 : -2.6) * (1 - p * .72) + p * 1.2, s = 4.6 * (1 - p * .72);
    h += `<i class="glow" style="left:${x - s / 2}%;top:${y}%;width:${s}%;transform:scaleY(.62)${odd === 'prints' ? ' rotate(180deg)' : ''}">${paw}</i>`; }
  if (odd === 'palms') h += [[17, 24, 3.4, -8], [20, 44, 3, 12], [12, 36, 4, -20], [36, 10, 3, 160], [61, 8, 3, 190], [90, 30, 4.4, 10], [94, 52, 4.4, -14]].map(([x, y, w, r]) => `<i class="glow" style="left:${x}%;top:${y}%;width:${w}%;transform:rotate(${r}deg)">${hand}</i>`).join('');
  return h;
}
const sign = (x, y, t, s) => `<b class="glow k" style="left:${x}%;top:${y}%;font-size:calc(var(--w)*${s || .062})">${t}</b>`;
// lens: 'T' the TV, 'L' the lantern, 'M' the mirror. c: the chapter's state (corridor: c.odd).
function scene(name, lens, c, lang) {
  const img = s => `<img class="pl" src="img/${s}.webp" alt="" draggable="false">`;
  if (name === 'desk') return img(lens === 'M' ? 'desk_m' : 'desk') + `<div class="clip" style="left:0;top:0;width:100%;height:60.3%">${lens === 'L' ? '<i class="wallglow"></i><img class="shade" src="img/fox.webp" alt="">' : ''}<img class="keeper" style="${KEEPER}" src="img/${lens === 'M' ? 'tanuki' : 'keeper'}.webp" alt=""></div>`;
  if (name === 'room') return img(lens === 'M' ? 'room_m' : 'room') + (lens === 'L' ? DATA.spots.room.L.filter(s => s.k).map(s => sign(s.x, s.y, s.k)).join('') : '');
  if (name === 'corridor') { const o = c && c.odd, d = o && DATA.odd[o]; return img(lens === 'M' ? 'cor_m' : 'corridor') + (d && (d.see === 'T' || (d.see === 'M' && lens === 'M')) ? patch(o) : '') + (lens === 'L' ? prints(d && d.see === 'L' ? o : null) : ''); }
  if (name === 'bath') return img(lens === 'M' ? 'bath_m' : 'bath') + (lens === 'L' ? `<b class="glow rule" style="left:41%;top:41%">${T(lang || 'en', 'ba_rule')}</b>` : '');
  if (name === 'hall') return img(lens === 'M' ? 'hall_m' : 'hall');
  return img(name);
}
/* family crests, drawn here so they stay crisp at any size */
const CREST = {
  crane: '<path d="M50 14c-8 10-8 20-2 28-14-6-26-4-36 6 14 0 24 4 32 12-6 8-8 16-6 26 4-8 8-12 12-14 4 2 8 6 12 14 2-10 0-18-6-26 8-8 18-12 32-12-10-10-22-12-36-6 6-8 6-18-2-28z"/>',
  wave: '<path d="M14 62c0-24 16-40 36-40 18 0 32 12 32 28 0 12-8 20-20 20-9 0-16-6-16-14 0-7 5-12 12-12-2-3-5-4-9-4-9 0-16 8-16 18 0 13 11 22 27 22 12 0 22-4 30-12-4 16-18 26-38 26-22 0-38-12-38-32z"/>',
  plum: '<g><circle cx="50" cy="27" r="14"/><circle cx="72" cy="43" r="14"/><circle cx="63.500" cy="69" r="14"/><circle cx="36.500" cy="69" r="14"/><circle cx="28" cy="43" r="14"/></g><circle cx="50" cy="51" r="7" class="cut"/>',
  moon: '<path d="M58 14a36 36 0 1 0 24 52A30 30 0 1 1 58 14z"/>',
  pine: '<path d="M50 12l16 20H56l18 20H60l22 24H54v12h-8V76H18l22-24H26l18-20H34z"/>',
  fan: '<path d="M50 84L12 42a52 52 0 0 1 76 0zM50 76l28-32a42 42 0 0 0-10-7L50 70zM46 70L32 37a42 42 0 0 0-10 7z" fill-rule="evenodd"/>',
};
const crest = (k, cls) => `<svg class="crest ${cls || ''}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" class="rim"/>${CREST[k] || ''}</svg>`;
/* small ink pictures for the dictionary */
const PIC = {
  yama: '<path d="M6 80L34 34l12 18 16-32 32 60z"/>', kawa: '<path class="ln" d="M20 10c14 16-10 30 4 46s-8 24-2 36M46 10c14 16-10 30 4 46s-8 24-2 36M72 10c14 16-10 30 4 46s-8 24-2 36"/>',
  ki: '<path d="M44 94h12V66H44z"/><circle cx="50" cy="42" r="30"/>', hi: '<circle cx="50" cy="50" r="22"/><path class="ln" d="M50 8v12M50 80v12M8 50h12M80 50h12M20 20l9 9M71 71l9 9M80 20l-9 9M29 71l-9 9"/>',
  tsuki: '<path d="M62 10a42 42 0 1 0 26 60A36 36 0 1 1 62 10z"/>', hito: '<circle cx="50" cy="20" r="12"/><path class="ln" d="M50 34v28M50 62L30 92M50 62l20 30M26 48h48"/>',
  ta: '<path class="ln" d="M12 20h76v62H12zM50 20v62M12 51h76"/><path class="ln thin" d="M22 44v-10M32 44v-10M62 44v-10M72 44v-10M22 74v-10M32 74v-10M62 74v-10M72 74v-10"/>', me: '<path class="ln" d="M6 50q44-46 88 0-44 46-88 0z"/><circle cx="50" cy="50" r="13"/>',
  hinote: '<path d="M52 6c6 20 28 28 28 54a30 30 0 0 1-60 0c0-14 8-20 12-30 4 6 6 10 10 12 6-10 10-22 10-36z"/>',
};
const pic = k => `<svg class="pic" viewBox="0 0 100 100" aria-hidden="true">${PIC[k]}</svg>`;
const strokes = (st, w) => `<svg viewBox="0 0 100 100" class="ink"><g fill="none" stroke="#161a22" stroke-width="${w || 8}" stroke-linecap="round" stroke-linejoin="round">${(st || []).map(s => s.length > 1 ? `<polyline points="${s.map(p => p.join(',')).join(' ')}"/>` : '').join('')}</g></svg>`;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// the hanko, one per chapter
const seal = (k, cls) => `<span class="seal ${cls || ''}">${k}</span>`;
// fetch pictures ahead of time, so a room never opens half-drawn
const NIGHTS = {}; // chapter -> pictures, filled in by the other nights
const seen = new Set(), pre = l => l.forEach(n => { if (seen.has(n)) return; seen.add(n); const i = new Image(); i.src = `img/${n}.webp`; seen[n] = i; });
const NEED = { checkin: ['desk', 'desk_m', 'keeper', 'tanuki', 'fox', 'lantern', 'mirror'], room: ['room', 'room_m', 'book'], corridor: ['corridor', 'cor_m', ...Object.keys(PATCH).map(k => 'p_' + k)], bath: ['bath', 'bath_m', 'bath_bow', 'bath_open'], kitchen: ['kitchen'], banquet: ['banquet', ...Object.keys(DATA.guests)], ink: ['ink0', 'ink1', 'ink2', 'ink3', 'ink4', 'ink5'], final: ['shadows', 'hall', 'kettle', 'fox', 'last_reveal', ...DATA.suspects.map(k => 'x_' + k)], end: ['dawn', 'last_dawn'] }, FLOW = Object.keys(NEED);
const ahead = (ch, phone) => { if (NIGHTS[ch]) return pre(NIGHTS[ch]); const i = FLOW.indexOf(ch); for (const c of FLOW.slice(Math.max(i, 0), i + 2)) if (!phone || !['kitchen', 'ink'].includes(c)) pre(NEED[c].filter(n => !phone || !/^(ink|book|last|shadows|hall|bath_|kitchen)/.test(n) || n === 'bath_m')); };
window.Scene = { NIGHTS, CREST, ahead, scene, PATCH, crest, pic, strokes, esc, seal, box };
})();
