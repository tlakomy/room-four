// The phone: a lantern or a mirror, and whatever the room needs. It keeps no game state of its own.
(() => {
'use strict';
const { scene, crest, pic, strokes, esc, box } = Scene;
const P = window.Phone = { boot, map: {}, clicks: [], pads: {}, extras: [], tvNow: () => (net ? net.tvNow() : Date.now()) };
let app, lang = 'en', code = '', id, net = null, v = null, cur = 0, key = '', st = 'wait', sheet = false, solveAsk = false;
const t = (k, ...a) => T(lang, k, ...a), tx = o => o[lang] || o.en, $ = (s, r) => (r || app).querySelector(s), $$ = (s, r) => [...(r || app).querySelectorAll(s)];
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch {} };
const me = () => (v && v.me.includes(cur) ? cur : v && v.me[0]), role = (i = me()) => (i === v.L ? 'L' : 'M'), solo = () => v && v.me.length === 2;
const nm = i => esc((v.p[i] && v.p[i].n) || t('guest', i + 1)), ot = () => nm(1 - me()), C = () => (v.c && v.c[me()]) || {};
const act = o => { o.p = me(); net.act(o); }, live = o => { o.p = me(); net.live(o); };
const L = {}; // local state of the current screen

function boot(root, lg, c) {
  app = root; lang = lg; document.body.className = 'isph';
  id = Store.get('r4.id'); if (!id) { id = 'p' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4); Store.set('r4.id', id); }
  try { if (navigator.wakeLock) { const w = () => navigator.wakeLock.request('screen').catch(() => {}); document.addEventListener('visibilitychange', () => { if (!document.hidden) w(); }); document.addEventListener('pointerdown', w, { once: true }); } } catch {}
  app.addEventListener('click', onClick); app.addEventListener('pointerdown', down); addEventListener('pointermove', move, { passive: false }); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  addEventListener('resize', () => { if (L.lens) place(); }); document.addEventListener('contextmenu', e => e.preventDefault());
  if (c) connect(c); else render();
  setInterval(() => { if (st !== 'on') render(); }, 1000);
}
function connect(c) { code = c; try { history.replaceState(null, '', '#' + c); } catch {} st = 'wait'; v = null; net = Net.join(c, id, { state(g) { if (!v || v.ch !== g.ch) Scene.ahead(g.ch === 'lobby' ? 'checkin' : g.ch, true); v = g; if (g.lang !== lang) { lang = g.lang; document.documentElement.lang = lang; } if (g.v && g.v !== VERSION && !sessionStorage.getItem('r4.re')) { try { sessionStorage.setItem('r4.re', '1'); } catch {} location.reload(); return; } render(); if (P.watch) P.watch(v, me()); }, change() { st = net.status(); render(); } }); render(); }

/* ---------- screens: k() decides when to rebuild, h() builds, u() patches ---------- */
const big = (h, p, x) => `<div class="mid"><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}${x || ''}</div>`;
const btn = (a, label, cls, d) => `<button class="btn ${cls || ''}" data-a="${a}"${d || ''}>${label}</button>`;
function which() {
  if (!net) return SC.code; if (!v || st === 'nocode') return st === 'nocode' ? SC.nocode : SC.knock; if (!v.me.length) return SC.full;
  if (v.pz) return SC.paused; if (v.ch === 'lobby') return SC.lobby; if (v.ch === 'pick') return SC.pick; if (v.busy) return SC.look; const c = C();
  if (c.got && v.s === 'r4') return SC.book;
  const f = P.map[v.ch] || { checkin: { cards: SC.card, word: SC.word, lens: SC.lens, look: SC.look1 }, room: { play: SC.room }, corridor: { learn: SC.learn, walk: SC.walk }, bath: { play: SC.bath }, kitchen: { ready: SC.kready, play: SC.kplay }, banquet: { play: SC.seats }, ink: { play: SC.ink }, final: { bill: SC.bill, shadows: SC.shadow, hunt: SC.hunt, who: SC.who, word: SC.say }, end: { page: SC.end } }[v.ch];
  return (f && f[v.st]) || SC.look;
}
function render() {
  const s = which(), c = v ? C() : {}, th = 'isph s-' + (v ? v.s : 'pick'); if (document.body.className !== th) document.body.className = th; const k = [s.id, me(), lang, sheet && v && v.h ? v.h.k + v.h.list.length : '', s.k ? s.k(c) : ''].join('|');
  if (k !== key) { const same = key.split('|').slice(0, 2).join() === k.split('|').slice(0, 2).join(); key = k; if (!same) { for (const x in L) delete L[x]; solveAsk = false; } const y = $('.body') ? $('.body').scrollTop : 0; app.innerHTML = top(s) + `<div class="body ${s.cls || ''}">${s.h(c)}</div>` + sheetHtml(); if (same && $('.body')) $('.body').scrollTop = y; if (s.on) s.on(c); }
  if (s.u) s.u(c); const n = $('.conn'); if (n) n.hidden = !(net && v && st !== 'on');
}
function top(s) {
  if (!v || !v.me.length || v.ch === 'lobby' || v.ch === 'pick') return '<div class="conn" hidden></div>'; const r = v.s !== 'r4' ? '' : v.ch !== 'checkin' || v.st === 'look' ? `<img src="img/${role() === 'L' ? 'lantern' : 'mirror'}.webp" alt="${t('lens_' + role())}">` : '';
  return `<header class="${role()}">${r}<b>${nm(me())}</b>${solo() ? `<button data-a="swap" class="swap">${t('solo_t', ot())}</button>` : ''}<span></span>${v.h && !v.busy && !v.pz ? `<button data-a="sheet">${t('hint')}</button>` : ''}${P.extras.map(f => f(v)).join('')}${!['end', 't_out', 'v_out', 'b_out', 'c_out', 'w_out', 'q_out', 'f_out', 'n_out'].includes(v.ch) && !v.pz ? `<button data-a="pause">${t('pause')}</button>` : ''}</header><div class="conn" hidden>${t('lost')}</div>`;
}
function sheetHtml() { if (!sheet || !v || !v.h) return ''; const h = v.h; return `<div class="sheet"><div><h2>${t('hints')}</h2>${h.list.map(x => `<p>${esc(x)}</p>`).join('')}${h.more ? btn('hint', t('hint_ask'), 'main') + `<small>${t('hint_cost')}</small>` : `<small>${t('hint_none')}</small>${btn('solve', t('solve'))}`}${btn('sheet', t('close'), 'quiet')}</div></div>`; }

/* the lens: a round window onto the room, dragged with a finger */
const lens = (name, c) => { const r = role(), s = scene(name, r, { odd: c.odd }, lang); return `<div class="lens ${r}" data-lens="${name}"><div class="flip">${r === 'L' ? `<div class="pan dk">${s}</div><div class="beam"><div class="pan">${s}</div></div>` : `<div class="pan">${s}</div>`}</div><i class="rim"></i></div>`; };
const START = { desk: [50, 32], room: [45, 55], corridor: [50, 58], bath: [55, 55] };
function lensOn() { const e = $('.lens'); if (!e) return; L.lens = e; L.name = e.dataset.lens; if (L.x == null) [L.x, L.y] = (P.at && P.at.n === L.name && P.at.p === me() && [P.at.x, P.at.y]) || START[L.name] || [50, 50]; place(); send(); }
function place() {
  const e = L.lens; if (!e) return; const D = e.clientWidth, w = D * 2.5, h = w * .5625; L.w = w; const mx = D * .36 / w * 100, my = D * .36 / h * 100; L.x = Math.max(mx, Math.min(100 - mx, L.x)); L.y = Math.max(my, Math.min(100 - my, L.y));
  for (const p of $$('.pan', e)) { p.style.width = w + 'px'; p.style.height = h + 'px'; p.style.setProperty('--w', w + 'px'); p.style.transform = `translate3d(${D / 2 - L.x / 100 * w}px,${D / 2 - L.y / 100 * h}px,0)`; }
  P.at = { n: L.name, p: me(), x: L.x, y: L.y };
}
const send = () => live({ x: +L.x.toFixed(1), y: +L.y.toFixed(1) });
function tapLens(e) {
  const r = L.lens.getBoundingClientRect(), D = r.width; let dx = e.clientX - r.left - D / 2, dy = e.clientY - r.top - D / 2; if (Math.hypot(dx, dy) > D / 2) return; if (role() === 'M') dx = -dx; const x = L.x + dx / L.w * 100, y = L.y + dy / (L.w * .5625) * 100;
  const s = (DATA.spots[L.name] || {})[role()] || []; let b = null, bd = 9; for (const o of s) { const d = Math.hypot(o.x - x, (o.y - y) * .5625) / o.r; if (d < 1.05 && d < bd) { b = o; bd = d; } }
  const q = $('.cap'); if (!q) return; if (b) { q.innerHTML = `<p>${esc(b[lang])}</p>`; q.classList.add('on'); buzz(15); act({ k: 'spot', id: b.id }); } else { q.classList.remove('on'); q.innerHTML = `<p>${t('lens_how')}</p>`; }
}
const cap = () => `<div class="cap"><p>${t('lens_how')}</p></div>`;

const SC = {
  code: { h: () => `<form class="mid" data-f="code"><h1>${t('code_h')}</h1><input class="codein" name="c" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" aria-label="${t('code_h')}"><p class="err" role="alert"></p><button class="btn main">${t('code_go')}</button></form>` },
  knock: { k: () => net.waited() > 9000, h: () => big(t('joining', code), net.waited() > 9000 ? t('slow') : '', btn('recode', t('recode'), 'quiet')) },
  nocode: { h: () => big(t('nocode', code), '', btn('recode', t('recode'), 'main')) },
  full: { k: () => JSON.stringify(v.p), h: () => big(t('full'), t('full2'), [0, 1].map(i => v.p[i] ? btn('take', t('take', nm(i)), '', ` data-i="${i}"`) : '').join('')) },
  paused: { h: () => big(t('paused'), '', btn('pause', t('resume'), 'main')) },
  lobby: { k: () => v.p.map(x => !!x) + '' + v.me.length, h: () => big(t('lob_ph'), v.p[0] && v.p[1] ? '' : t('lob_need'), v.p[0] && v.p[1] ? btn('go', t('lob_go'), 'main') : v.solo ? btn('solo', t('solo'), 'quiet') : '') },
  pick: { h: () => big(t('all_pick'), '', Object.values(TV.nights).map(n => btn('night', t(n.title), 'main', ` data-v="${n.id}"`)).join('')) },
  look: { h: () => `<div class="mid look"><p class="ck" aria-hidden="true">${{ train: '●', venice: '½', bunny: '♥', castle: '✶', stage: '★', taco: '1986', film: '◉', nursery: '☾' }[v.s] || '四'}</p><h1>${t('look')}</h1>${btn('skip', t('skip'), 'quiet')}</div>` },
  book: { h: () => `<div class="mid"><p class="ck">${DATA.stampKanji[C().got]}</p><h1>${t('stamp_got', v.ns)}</h1><p>${t('stamp')[C().got]}</p>${btn('next', t('go'), 'main')}</div>` },
  card: {
    cls: 'scroll', k: c => c.done, h: c => {
      if (c.done) return big(t('ci_sent')); const f = P.form && P.form[me()] || ((P.form = P.form || {})[me()] = { name: (v.p[me()] && v.p[me()].n) || '', crest: DATA.crests[me() * 3], a: [] });
      return `<div class="cardf"><h1>${t('ci_card')}</h1><label>${t('ci_name')}<input name="nm" maxlength="14" autocomplete="off" value="${esc(f.name)}"></label><fieldset><legend>${t('ci_crest')}</legend><div class="crests">${DATA.crests.map(k => `<button data-a="crest" data-v="${k}" aria-pressed="${f.crest === k}" aria-label="${k}">${crest(k)}</button>`).join('')}</div></fieldset><p class="warn">${t('ci_q', t('ci_other'))}</p>${DATA.card.map((q, i) => `<fieldset><legend>${tx(q.q)}</legend>${q.a.map((a, j) => `<button data-a="ans" data-q="${i}" data-v="${j}" aria-pressed="${f.a[i] === j}">${tx(a)}</button>`).join('')}</fieldset>`).join('')}${btn('card', t('ci_done'), 'main')}</div>`; },
    u: c => { if (c.done) return; const f = P.form[me()], b = $('[data-a=card]'); if (b) b.disabled = !(f.name.trim() && [0, 1, 2, 3, 4].every(i => f.a[i] != null)); },
  },
  word: { k: c => c.w + c.by + c.wait, h: c => (c.w ? (c.wait ? big(`„${esc(c.w)}”`, t('ci_word_w', ot()), btn('wordno', t('ci_word_n'), 'quiet')) : big(`„${esc(c.w)}”`, t('ci_word_c'), btn('wordok', t('ci_word_y'), 'main') + btn('wordno', t('ci_word_n'), 'quiet'))) : `<form class="mid" data-f="word"><h1>${t('ci_word')}</h1><input name="w" maxlength="24" autocomplete="off" placeholder="${t('ci_word_ph')}"><button class="btn main">${t('ci_word_b')}</button></form>`) },
  lens: { k: c => c.pick + '', h: c => `<div class="mid"><h1>${t('lens_pick')}</h1><div class="pick">${['L', 'M'].map(r => { const w = c.pick.indexOf(r); return `<button class="${r}" data-a="lens" data-v="${r}" ${w >= 0 && w !== me() ? 'disabled' : ''} aria-pressed="${w === me()}"><img src="img/${r === 'L' ? 'lantern' : 'mirror'}.webp" alt=""><b>${t('lens_' + r)}</b><span>${w === me() ? t('lens_you') : w >= 0 ? t('lens_taken', nm(w)) : t('lens_' + r + '2')}</span></button>`; }).join('')}</div></div>` },
  look1: { on: lensOn, h: c => lens('desk', c) + cap() + `<div class="ctl">${btn('told', t('lens_told'), 'main')}</div>`, u: c => { const b = $('[data-a=told]'); b.disabled = !c.saw || !!c.told; if (c.told) b.textContent = t('bill_wait', ot()); } },
  room: { on: lensOn, h: c => lens('room', c) + cap() + `<div class="ctl"><p class="small">${t('dials', c.mine[0] + 1, c.mine[1] + 1, ot())}</p><div class="dialr">${c.mine.map(n => `<div class="dl"><button data-a="dial" data-i="${n}" data-v="-1" aria-label="−">−</button><b data-d="${n}"></b><button data-a="dial" data-i="${n}" data-v="1" aria-label="+">+</button></div>`).join('')}</div>${btn('pull', t('pull'), 'main')}</div>`, u: c => $$('[data-d]').forEach(b => { b.textContent = c.d[b.dataset.d]; }) },
  learn: { on: lensOn, h: c => lens('corridor', c) + `<div class="cap on"><p>${t('cor_learn')}</p></div><div class="ctl">${btn('ok', t('cor_ok'), 'main')}</div>`, u: c => { const b = $('[data-a=ok]'); b.disabled = !!c.v; if (c.v) b.textContent = t('bill_wait', ot()); } },
  walk: { on: lensOn, k: c => c.pass, h: c => lens('corridor', c) + `<div class="cap"><p></p></div><div class="ctl two"><button class="btn vote" data-a="v" data-v="f"><b>${t('cor_f')}</b><span>${t('cor_f2')}</span></button><button class="btn vote" data-a="v" data-v="b"><b>${t('cor_b')}</b><span>${t('cor_b2')}</span></button></div>`, u: c => { $$('.vote').forEach(b => b.setAttribute('aria-pressed', c.v === b.dataset.v)); $('.cap p').textContent = c.split ? t('cor_split') : c.v ? t('cor_wait', v.p[1 - me()].n || '') : t('cor_q'); } },
  bath: {
    on() { if (!L.bow) lensOn(); }, k: () => !!L.bow, h: c => (L.bow ? `<div class="bowpad"><p>${t('ba_bow2')}</p><svg viewBox="0 0 120 170" class="man"><path d="M44 100h32l4 62H40z"/><g class="torso"><path d="M42 104q-6-40 6-58h22q14 18 8 58z"/><circle cx="60" cy="30" r="15"/></g></svg></div>${btn('bowoff', t('close'), 'quiet')}` : lens('bath', c) + cap() + `<div class="ctl"><p class="small">${t('ba_do')}</p><div class="chips">${DATA.bath.map((o, i) => `<button class="btn" data-a="do" data-v="${o.id}">${tx(o)}</button>${i === 2 ? `<button class="btn" data-a="bowon">${t('ba_bow')}</button>` : ''}`).join('')}</div></div>`),
  },
  kready: { k: c => c.w, h: c => big(t('ki_yours'), t('ki_ready'), btn('ready', t('ki_go'), 'main') + kit(c)), u: c => { const b = $('[data-a=ready]'); b.disabled = !!c.rd; if (c.rd) b.textContent = t('bill_wait', ot()); } },
  kplay: {
    k: c => c.w, h: c => `<div class="order"><small>${t('ki_order')}</small><b></b><i></i></div>` + kit(c),
    u: c => { const o = c.cmd, e = $('.order'); $$('.kc').forEach(k => { const x = c.val[k.dataset.id]; k.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === x)); const s = k.querySelector('.state'); if (s) { const d = DATA.kitchen[c.w].find(z => z.id === k.dataset.id); s.textContent = d.o[lang][x]; k.dataset.on = x; } });
      if (!o) { $('b', e).textContent = '…'; L.cn = 0; return; } if (L.cn === o.n) return; L.cn = o.n; const d = DATA.kitchen[c.w].find(z => z.id === o.id), s = d.c[lang]; $('b', e).textContent = Array.isArray(s) ? s[o.v] : s.replace('{0}', o.v); const i = $('i', e); i.style.animation = 'none'; void i.offsetWidth; i.style.animation = `drain ${o.s}s linear forwards`; e.classList.remove('new'); void e.offsetWidth; e.classList.add('new'); buzz(30); },
  },
  seats: {
    cls: 'scroll', k: c => JSON.stringify([c.s, c.bad, L.g]), h: c => { const at = Object.fromEntries(Object.entries(c.s).map(([g, s]) => [s, g])), n = Object.keys(c.s).length, face = g => `<img src="img/${g}.webp" alt="${tx(DATA.guests[g])}">`; const seat = s => `<button class="seat ${at[s] ? 'has' : ''} ${at[s] && at[s] === L.g ? 'sel' : ''} ${c.bad.includes(at[s]) ? 'bad' : ''}" data-a="seat" data-v="${s}">${at[s] ? face(at[s]) : ''}</button>`;
      return `<div class="clues"><h2>${t('bq_know')}</h2>${c.clues.map(k => { const q = DATA.clues[k]; return `<div>${face(q.g)}<p>${tx(q)}</p></div>`; }).join('')}</div><p class="small">${t('bq_seat')}</p><div class="gs">${Object.keys(DATA.guests).map(g => `<button data-a="guest" data-v="${g}" aria-pressed="${L.g === g}" class="${c.s[g] != null ? 'in' : ''}">${face(g)}<span>${tx(DATA.guests[g])}</span></button>`).join('')}</div>
      <div class="map"><small class="far">${t('bq_far')}</small><div>${[0, 1, 2].map(seat).join('')}</div><div class="table"><span>${t('bq_garden')}</span><span>${t('bq_hearth')}</span></div><div>${[3, 4, 5].map(seat).join('')}</div><small>${t('bq_near')}</small></div>${btn('serve', t('bq_serve'), 'main', n < 6 ? ' disabled' : '')}`; },
  },
  ink: {
    cls: 'scroll', k: c => [c.i, c.slot, c.done, c.brush, c.u].join(), h: c => {
      const d = `<div class="dict ${c.both ? 'sm' : ''}">${Object.entries(DATA.glyph).map(([k, g]) => `<div>${pic(k)}<b>${g.k}</b></div>`).join('')}</div>`;
      if (!c.brush) return `<h1>${t('nk_dict')}</h1><p class="small">${t('nk_dict2', ot())}</p>${d}`;
      return `<h1>${t('nk_brush')}</h1><p class="small">${c.both ? t('nk_both', t(c.slot === 0 ? 'nk_left' : 'nk_right')) : t('nk_brush2', ot())}</p>${c.done ? big(t('bill_wait', ot())) : `<div class="pad"></div><div class="row">${btn('undo', t('nk_undo'), 'quiet')}${btn('clear', t('nk_clear'), 'quiet')}${btn('inkdone', t('nk_done'), 'main')}</div>`}${c.both && !c.done ? d : ''}`; },
    on(c) { const g = [c.i, c.slot, c.u, me()].join(); if (L.sig !== g || !L.ink) { L.sig = g; L.ink = []; } if ($('.pad')) { paint(); sendInk(c); } }, u: () => {},
  },
  bill: { k: c => c.v, h: c => (c.v ? big(t('bill_wait', ot())) : big(t('bill_q'), t('bill_sec'), btn('v', t('bill_a', ot()), '', ' data-v="you"') + btn('v', t('bill_me'), '', ' data-v="me"') + btn('v', t('bill_none'), '', ' data-v="none"'))) },
  shadow: { k: c => c.r + '' + c.v + c.show, h: c => { const q = DATA.card[c.qi]; return `<div class="mid sh"><h1>${t('sh_q', ot())}</h1><p>${t('sh_card', ot())}<br><i>${tx(q.q)}</i></p>${c.o.map((o, i) => `<button class="btn shb ${c.show != null && c.o[i] === c.show ? 'real' : ''}" data-a="sv" data-v="${i}" aria-pressed="${c.v === i}" ${c.v != null ? 'disabled' : ''}><b>${'一二三'[i]}</b><span>${tx(q.a[o])}</span></button>`).join('')}${c.v != null && c.show == null ? `<p>${t('sh_wait', ot())}</p>` : ''}</div>`; } },
  hunt: { k: () => '', h: () => `<div class="track ${role()}"><img src="img/${role() === 'L' ? 'lantern' : 'mirror'}.webp" alt=""><p>${t('hu_how')}</p><b></b></div>`, on() { L.track = 1; L.hx = role() === 'L' ? 35 : 65; L.hy = 60; live({ x: L.hx, y: L.hy }); }, u: c => { $('.track b').textContent = t('hu_n', c.n); if (L.n != null && L.n !== c.n) buzz([40, 40, 80]); L.n = c.n; } },
  who: { cls: 'scroll', k: c => c.v + '' + c.diff + c.no, h: c => `<h1>${t('who_q')}</h1><p class="small">${c.diff ? t('who_diff') : c.v ? t('who_wait', ot()) : t('who_sub')}</p><div class="susp">${DATA.suspects.map(s => `<button data-a="v" data-v="${s}" aria-pressed="${c.v === s}"><img src="img/x_${s}.webp" alt=""><span>${tx(DATA.suspectName[s])}</span></button>`).join('')}</div>` },
  say: { k: c => c.ok + '' + c.miss, h: c => (c.ok ? big(t('word_wait', ot())) : `<form class="mid" data-f="say"><h1>${t('word_q')}</h1><p>${t('word_sub')}</p><input name="w" maxlength="24" autocomplete="off"><p class="err" role="alert">${c.miss ? t('word_bad') : ''} ${c.tip ? t('word_hint', c.tip[0], esc(c.tip[1])) : ''}</p><button class="btn main">${t('word_b')}</button></form>`) },
  end: { cls: 'scroll', k: () => '', h: () => `<div class="mid"><canvas class="keep" width="1080" height="1440"></canvas>${btn('save', t('end_save'), 'main')}${btn('again', t('end_again'), 'quiet')}</div>`, on: c => keepsake(c) },
};
for (const k in SC) SC[k].id = k;
// The other nights bring their own screens: map is chapter -> state -> screen.
P.add = o => { for (const k in o.screens) { SC[k] = o.screens[k]; SC[k].id = k; } for (const ch in o.map) P.map[ch] = Object.fromEntries(Object.entries(o.map[ch]).map(([st, k]) => [st, SC[k]])); if (o.click) P.clicks.push(o.click); Object.assign(P.pads, o.pads || {}); if (o.extra) P.extras.push(o.extra); };
P.kit = { t, tx, $, $$, buzz, big, btn, act, live, L, C, nm, ot, me, get v() { return v; }, get lang() { return lang; }, render(f) { if (f) key = ''; render(); }, savePic: (cv, name) => savePic(cv, name), load: s => load(s) };
function kit(c) {
  const dk = c.dark ? (c.side === 0 ? ' dark' : ' mirrored') : '';
  return `<div class="kit${dk}">${DATA.kitchen[c.w].filter(k => k.side === c.side).map(k => `<div class="kc ${k.t} ${k.gong ? 'gong' : ''}" data-id="${k.id}">${k.t === 'd' ? `<b class="lb">${tx(k.n)}</b><div class="seg">${[0, 1, 2, 3].map(n => `<button data-a="set" data-v="${n}" aria-label="${tx(k.n)} ${n}"><span class="lb">${n}</span></button>`).join('')}</div>` : k.t === 's' ? `<button data-a="flip" class="sw"><b class="lb">${tx(k.n)}</b><span class="state lb"></span></button>` : `<button data-a="set" class="hit"><b class="lb">${tx(k.n)}</b></button>`}</div>`).join('')}</div>`;
}

/* ---------- drawing ---------- */
const paint = () => { const p = $('.pad'); if (p) p.innerHTML = strokes(L.ink, 7); };
const sendInk = c => live({ ink: L.ink.map(s => s.filter((_, i) => i % 2 === 0 || i === s.length - 1)), i: c.i, slot: c.slot });
const pt = (e, r) => [Math.round((e.clientX - r.left) / r.width * 1000) / 10, Math.round((e.clientY - r.top) / r.height * 1000) / 10];

/* ---------- fingers ---------- */
let D = null;
function down(e) {
  if (e.target.closest('button:not([data-pad]),input')) return; const l = e.target.closest('.lens'), pad = e.target.closest('.pad'), bow = e.target.closest('.bowpad'), tr = e.target.closest('.track');
  const cp = e.target.closest('[data-pad]'); if (cp && P.pads[cp.dataset.pad]) { D = { k: 'pad2', id: e.pointerId, h: P.pads[cp.dataset.pad], e: cp }; D.h.down && D.h.down(e, cp, D); return; }
  if (l) D = { k: 'lens', id: e.pointerId, x: e.clientX, y: e.clientY, x0: L.x, y0: L.y, far: 0 };
  else if (pad) { const r = pad.getBoundingClientRect(); D = { k: 'pad', id: e.pointerId, r }; L.ink = L.ink || []; L.ink.push([pt(e, r)]); }
  else if (bow) D = { k: 'bow', id: e.pointerId, y: e.clientY, h: bow.clientHeight * .5 };
  else if (tr) D = { k: 'track', id: e.pointerId, x: e.clientX, y: e.clientY, x0: L.hx, y0: L.hy };
}
function move(e) {
  if (!D || e.pointerId !== D.id) return; if (e.cancelable) e.preventDefault(); if (D.k === 'pad2') { if (D.h.move) D.h.move(e, D.e, D); return; } const dx = e.clientX - (D.x || 0), dy = e.clientY - (D.y || 0);
  if (D.k === 'lens') { D.far = Math.max(D.far, Math.hypot(dx, dy)); L.x = D.x0 - dx / L.w * 100 * (role() === 'M' ? -1 : 1); L.y = D.y0 - dy / (L.w * .5625) * 100; place(); send(); }
  if (D.k === 'pad') { const s = L.ink[L.ink.length - 1]; if (!s) return; const p = pt(e, D.r), q = s[s.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 1.6) return; s.push(p); paint(); sendInk(C()); }
  if (D.k === 'bow') { L.b = Math.max(0, Math.min(1, dy / D.h)); bowTo(L.b); }
  if (D.k === 'track') { const f = 100 / innerWidth * 1.15; L.hx = Math.max(3, Math.min(97, D.x0 + dx * f)); L.hy = Math.max(12, Math.min(88, D.y0 + dy * f * 1.78)); live({ x: +L.hx.toFixed(1), y: +L.hy.toFixed(1) }); }
}
function up(e) { if (!D || e.pointerId !== D.id) return; const d = D; D = null; if (d.k === 'pad2') { if (d.h.up) d.h.up(e, d.e, d); return; } if (d.k === 'lens' && d.far < 9) tapLens(e); if (d.k === 'bow') bowTo(0); if (d.k === 'pad') sendInk(C()); }
function bowTo(b) { const m = $('.bowpad .torso'); if (m) m.style.transform = `rotate(${b * 88}deg)`; if (b > .82 !== L.deep) { L.deep = b > .82; if (L.deep) buzz(40); } live({ bow: +b.toFixed(2) }); }

/* ---------- taps ---------- */
function onClick(e) {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a, x = b.dataset.v, c = v ? C() : {}; buzz(12);
  if (a === 'recode') { if (net) net.leave(); net = null; v = null; try { history.replaceState(null, '', location.pathname + location.search); } catch {} return render(); }
  if (a === 'swap') { cur = 1 - me(); sheet = false; return render(); } if (a === 'sheet') { sheet = !sheet; solveAsk = false; key = ''; const keep = { ...L }; render(); Object.assign(L, { x: keep.x, y: keep.y, g: keep.g }); if (L.lens) place(); paint(); return; }
  if (a === 'night') return act({ k: 'night', s: x }); for (const h of P.clicks) if (h(a, x, b, c)) return;
  if (a === 'hint') return act({ k: 'hint', at: v.h.list.length }); if (a === 'solve') { if (!solveAsk) { solveAsk = true; b.textContent = t('solve2'); return; } sheet = false; act({ k: 'solve', h: v.h.k }); return render(); }
  if (a === 'take') return act({ k: 'take', i: +b.dataset.i }); if (['solo', 'go', 'pause', 'skip', 'next', 'wordno', 'wordok', 'told', 'pull', 'ok', 'ready', 'serve', 'again'].includes(a)) return act({ k: a });
  const f = P.form && P.form[me()];
  if (a === 'crest') { f.crest = x; $$('[data-a=crest]').forEach(q => q.setAttribute('aria-pressed', q === b)); return; }
  if (a === 'ans') { f.a[b.dataset.q] = +x; $$(`[data-q="${b.dataset.q}"]`).forEach(q => q.setAttribute('aria-pressed', q === b)); return SC.card.u(c); }
  if (a === 'card') return act({ k: 'card', name: f.name, crest: f.crest, a: f.a }); if (a === 'lens') return act({ k: 'lens', r: x });
  if (a === 'dial') { const i = +b.dataset.i, el = $(`[data-d="${i}"]`), n = ((+el.textContent + +x) % 10 + 10) % 10; el.textContent = n; c.d[i] = n; return act({ k: 'dial', i, v: n }); }
  if (a === 'v') { if (v.ch === 'corridor') { c.v = x; SC.walk.u(c); return act({ k: 'v', v: x, pass: c.pass }); } return act({ k: 'v', v: x }); }
  if (a === 'sv') return act({ k: 'v', v: +x, r: c.r }); if (a === 'do') return act({ k: 'do', id: x });
  if (a === 'bowon' || a === 'bowoff') { const on = a === 'bowon'; key = ''; live({ bow: 0 }); for (const q in L) delete L[q]; L.bow = on; const s = SC.bath; key = ['bath', me(), lang, '', on].join('|'); app.innerHTML = top(s) + `<div class="body">${s.h(c)}</div>` + sheetHtml(); s.on(c); return; }
  if (a === 'set') { const k = b.closest('.kc').dataset.id, n = x == null ? 1 : +x; if (x != null && v.st === 'play') { c.val[k] = n; SC.kplay.u(c); } b.classList.remove('hitnow'); void b.offsetWidth; b.classList.add('hitnow'); return act({ k: 'set', id: k, v: n }); }
  if (a === 'flip') { const k = b.closest('.kc').dataset.id; c.val[k] = 1 - c.val[k]; if (v.st === 'play') SC.kplay.u(c); return act({ k: 'set', id: k, v: c.val[k] }); }
  if (a === 'guest') { L.g = L.g === x ? null : x; return render(); }
  if (a === 'seat') { const at = Object.keys(c.s).find(g => c.s[g] === +x); if (L.g && L.g !== at) { const old = c.s[L.g]; if (at) { if (old != null) c.s[at] = old; else delete c.s[at]; } c.s[L.g] = +x; act({ k: 'seat', g: L.g, s: +x }); L.g = null; } else if (at && L.g === at) { delete c.s[at]; act({ k: 'seat', g: at, s: null }); L.g = null; } else if (at) L.g = at; return render(); }
  if (a === 'undo') { L.ink.pop(); paint(); return sendInk(c); } if (a === 'clear') { L.ink = []; paint(); return sendInk(c); }
  if (a === 'inkdone') { if (L.ink.some(s => s.length > 1)) act({ k: 'done', i: c.i, ink: L.ink }); return; }
  if (a === 'save') return saveKeep();
}
document.addEventListener('input', e => { if (e.target.name === 'nm' && P.form) { P.form[me()].name = e.target.value; SC.card.u(C()); } });
document.addEventListener('submit', e => {
  const f = e.target.dataset.f; if (!f) return; e.preventDefault(); const w = e.target.elements[0].value.trim();
  if (f === 'code') { const c = w.toUpperCase().replace(/[^A-Z]/g, ''); if (c.length !== 4) { $('.err').textContent = t('code_bad'); return; } return connect(c); }
  if (w) { act({ k: f, w }); document.activeElement.blur(); }
});

/* ---------- the keepsake page ---------- */
const load = s => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = s; });
async function keepsake(c) {
  const cv = $('.keep'), g = cv.getContext('2d'), W = 1080, H = 1440; g.fillStyle = '#e6e3d6'; g.fillRect(0, 0, W, H);
  const [im] = await Promise.all([load('img/dawn.webp'), document.fonts ? Promise.all(['700 60px Bona', 'italic 400 40px Bona', '80px Kanji', '500 34px Aleg'].map(f => document.fonts.load(f, 'Aą四'))).catch(() => {}) : 0]);
  if (im) g.drawImage(im, 560, 0, 1360, 1080, 60, 60, 960, 762); g.strokeStyle = '#1b2b48'; g.lineWidth = 3; g.strokeRect(60, 60, 960, 762); g.textAlign = 'center'; g.fillStyle = '#1b2b48';
  const fit = (s, f, y, max) => { let z = f; do { g.font = `700 ${z}px Bona, serif`; z -= 2; } while (g.measureText(s).width > max && z > 24); g.fillText(s, W / 2, y); };
  fit(`${c.names[0]} & ${c.names[1]}`, 92, 930, 900); g.font = 'italic 400 38px Bona, serif'; g.fillText(t('end_sub'), W / 2, 990, 940);
  g.font = '500 34px Aleg, sans-serif'; g.fillText(`${new Date(c.when).toLocaleDateString(lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}   ${t('end_time')}: ${c.m} min   ${t('end_hints')}: ${c.h}`, W / 2, 1052, 940); g.font = 'italic 400 46px Bona, serif'; g.fillText(`„${c.word}”`, W / 2, 1126, 900);
  const ks = [...DATA.order.map(k => DATA.stampKanji[k]), '釜'], tilt = [-4, 3, -2, 5, -3, 2, 6]; ks.forEach((k, i) => { g.save(); g.translate(150 + i * 130, 1240); g.rotate(tilt[i] * Math.PI / 180); g.fillStyle = '#b02a30'; g.fillRect(-50, -50, 100, 100); g.fillStyle = '#e6e3d6'; g.font = '74px Kanji, serif'; g.fillText(k, 0, 27); g.restore(); });
  g.fillStyle = '#1b2b48'; g.font = '56px Kanji, serif'; g.fillText('四号室', W / 2, 1385); L.cv = cv;
}
const saveKeep = () => savePic($('.keep'), 'room-four.png');
async function savePic(cv, name) { cv.toBlob(async b => { const f = new File([b], name, { type: 'image/png' }); try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e && e.name === 'AbortError') return; } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }, 'image/png'); }
Object.defineProperty(P, 'v', { get: () => v });
})();
