// The TV runs the whole game. Phones only send what the players do and draw what they are told.
(() => {
'use strict';
const { scene, crest, strokes, esc, seal, box } = Scene;
const Q = new URLSearchParams(location.search), LITE = Q.get('fx') === 'lite', FAST = Q.has('fast');
const SAVE = 'r4.save', $ = (s, r) => (r || document).querySelector(s);
const TV = window.TV = { boot, run: 0 };
let G, net, el = {}, live = [{}, {}], last = 0, timers = [];
const EDGE = ['pick', 'lobby', 'end', 't_out', 'v_out', 'b_out', 'c_out', 'w_out', 'q_out', 'f_out', 'n_out'];
// One entry per night. The others register themselves with TV.add (train.js, venice.js, bunny.js, castle.js).
const NIGHT = TV.nights = { r4: { id: 'r4', title: 'title', tag: 'tag_r4', note: 'lob_note', bg: 'inn', mark: '四号室', first: 'checkin', line: 'in_1', order: DATA.order, quips: ['hint1', 'hint2'], solo: 1, music: 'theme', amb: 'wind' } };
const N = () => NIGHT[G.s] || NIGHT.r4;
const fresh = (lang, s) => ({ s: s || 'r4', x: {}, lang, ch: 'lobby', st: '', p: [null, null], L: 0, word: '', stamps: [], hints: {}, n: { hints: 0, chest: 0, loops: 0, crock: 0, ink: 0, skips: 0 }, ms: 0, c: {}, busy: 0, pz: false });
const t = (k, ...a) => T(G.lang, k, ...a), tx = o => o[G.lang] || o.en;
const nm = i => (G.p[i] && G.p[i].name) || t('guest', i + 1), role = i => (i === G.L ? 'L' : 'M'), other = i => 1 - i;
const both = a => a[0] && a[1], rnd = n => Math.random() * n | 0, shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- time: every wait stops when the game is paused ---------- */
const wait = ms => new Promise(ok => timers.push({ left: FAST ? Math.min(ms, 60) : ms, ok }));
function tick() {
  const now = performance.now(), dt = Math.min(now - last, 400); last = now; if (!G || G.pz) return;
  if (!EDGE.includes(G.ch)) G.ms += dt;
  const due = []; timers = timers.filter(x => (x.left -= dt) > 0 || (due.push(x), false)); due.forEach(x => x.ok());
  const c = CH[G.ch]; if (c && c.tick) c.tick(dt / 1000);
}

/* ---------- stage ---------- */
function layout() {
  theme(); document.documentElement.lang = G.lang;
  el.app.innerHTML = `<div class="stage"><div class="bgs"><img class="bg" alt=""><img class="bg" alt=""><video class="loop" muted playsinline loop></video></div><div class="scene"></div><div class="rings"><i class="ring L"><b></b></i><i class="ring M"><b></b></i></div><div class="hud"></div><div class="sub" hidden><img alt=""><p></p></div><video class="film" playsinline muted hidden></video><img class="film still" alt="" hidden><div class="veil"></div><div class="pz" hidden></div><div class="net"></div></div>`;
  for (const [k, s] of Object.entries({ scene: '.scene', hud: '.hud', sub: '.sub', film: 'video.film', still: '.still', loop: '.loop', veil: '.veil', pz: '.pz', net: '.net', stage: '.stage', rings: '.rings' })) el[k] = $(s, el.app);
  el.bg = [...el.app.querySelectorAll('.bg')]; el.ring = { L: $('.ring.L', el.app), M: $('.ring.M', el.app) };
  el.app.onclick = e => { const b = e.target.closest('[data-a]'); if (b) menu(b.dataset.a, b.dataset); };
}
const theme = () => { document.body.className = 'istv s-' + G.s; };
let bgName = null, bgi = 0;
function setBg(name, loop, quick) {
  if (bgName !== name) { bgName = name; const next = el.bg[bgi ^= 1], old = el.bg[bgi ^ 1]; next.src = `img/${name}.webp`; next.style.transitionDuration = quick ? '.01s' : ''; old.style.transitionDuration = quick ? '.01s' : ''; next.classList.add('on'); old.classList.remove('on'); }
  const v = el.loop; v.classList.remove('on');
  if (loop && !LITE) { if (v.dataset.n !== name) { v.dataset.n = name; v.src = `vid/${name}.mp4`; } v.onplaying = () => { if (v.dataset.n === name && bgName === name) v.classList.add('on'); }; const p = v.play(); if (p && p.catch) p.catch(() => {}); } else stopLoop();
}
function stopLoop() { const v = el.loop; v.classList.remove('on'); if (v.dataset.n) { v.dataset.n = ''; v.pause(); v.removeAttribute('src'); v.load(); } }
const hud = h => { el.hud.innerHTML = h; }, put = h => { el.scene.innerHTML = h; };
const veil = async on => { el.veil.classList.toggle('on', on); await wait(on ? 650 : 100); };
function rings(on) { el.rings.classList.toggle('on', !!on); if (on) for (const i of [0, 1]) { const r = role(i); $('b', el.ring[r]).textContent = nm(i); ringAt(i); } }
function ringAt(i) { const l = live[i], e = el.ring[role(i)]; if (l.x == null) { e.style.opacity = 0; return; } e.style.opacity = ''; e.style.transform = `translate(${l.x}em,${l.y * .5625}em) translate(-50%,-50%)`; }
const FACE = TV.face = { k: 'keeper', f: 'fox', t: 'kettle' };
// Speaks lines one after another. False when the game has moved on meanwhile.
const VO = TV.vo = { checkin: 'in_ ci_', room: 'rm_', corridor: 'co_', bath: 'ba_', kitchen: 'ki_', banquet: 'bq_', ink: 'nk_', final: 'fi_' };
// the subtitle appears with the first sound of the line, or after a moment if the voice is slow to load
async function speak(id, alive) {
  const s = SCRIPT[id], txt = s[G.lang]; let shown = false;
  const show = () => { if (shown || !alive()) return; shown = true; $('p', el.sub).textContent = txt; if (FACE[s.who]) $('img', el.sub).src = `img/${FACE[s.who]}.webp`; el.sub.className = 'sub ' + s.who; el.sub.dataset.id = id; el.sub.hidden = false; };
  let lw = 1500; const late = setInterval(() => { if (!G.pz && (lw -= 100) <= 0) show(); }, 100); await (FAST ? (show(), wait(40)) : Snd.say(G.lang, id, 3000 + txt.length * 62, show)); clearInterval(late);
}
let sayN = 0;
async function say(...ids) {
  const run = TV.run, n = ++sayN, ok = () => run === TV.run && n === sayN; G.busy = 1; Snd.voices(G.lang, ids); sync();
  if (quipping) { await Promise.race([quipping, wait(7000)]); if (!ok()) return false; } quipN++;
  let cut = false; if (ids[0] === N().line) skipFilm = () => { cut = true; Snd.stopVo(); };
  for (const id of ids) { if (cut) break; await speak(id, ok); if (!ok()) return false; await wait(220); if (!ok()) return false; }
  el.sub.hidden = true; G.busy = 0; sync(); return true;
}
// Full-screen film; resolves at its end. Phones can skip it.
let filmEnd = null;
function film(name, sound) {
  return new Promise(ok => {
    stopLoop(); const v = el.film; let over = false, to, left = FAST ? 100 : 16000;
    const fin = () => { if (over) return; over = true; clearInterval(to); filmEnd = null; el.still.src = `img/last_${name}.webp`; el.still.hidden = false; v.hidden = true; v.pause(); v.removeAttribute('src'); v.load(); ok(); };
    let snd = null; filmEnd = () => { if (snd) snd.stop(); fin(); }; v.src = `vid/${name}.mp4`; v.hidden = false; v.onended = fin; v.onerror = () => { if (over) return; v.hidden = true; el.still.src = `img/last_${name}.webp`; el.still.hidden = false; left = 2500; };
    to = setInterval(() => { if (!G.pz && (left -= 100) <= 0) fin(); }, 100); const p = v.play(); if (p && p.catch) p.catch(() => v.onerror()); if (sound) Snd.fx('film_' + name, .9).then(h => { if (over) { if (h) h.stop(); } else snd = h; });
  });
}
let skipFilm = () => {};
const filmOff = () => { el.film.hidden = true; el.still.hidden = true; };

/* ---------- state to the phones ---------- */
function view(cid) {
  const mine = [0, 1].filter(i => G.p[i] && G.p[i].cid === cid), v = { v: VERSION, s: G.s, solo: !!N().solo, x: N().share ? N().share() : null, lang: G.lang, ch: G.ch, st: G.st, me: mine, p: G.p.map(x => x && { n: x.name, k: x.crest, on: !!(net && net.on(x.cid)) }), L: G.L, busy: G.busy, pz: G.pz, ns: G.stamps.length, c: {} };
  const c = CH[G.ch]; if (c && c.view) for (const i of mine) v.c[i] = c.view(i) || {};
  const hk = c && c.hint && c.hint(); if (hk) { const all = DATA.hints[hk][G.lang], n = G.hints[hk] || 0; v.h = { k: hk, list: all.slice(0, n), more: n < all.length, solve: n >= all.length }; }
  return v;
}
let saveT = 0;
function sync() { if (!net) return; net.push(view); clearTimeout(saveT); saveT = setTimeout(save, 300); }
function save() { if (EDGE.includes(G.ch)) return; Store.set(SAVE, JSON.stringify({ at: Date.now(), code: net.code, G: { ...G, c: {}, busy: 0, pz: false } })); }
const cid = i => G.p[i] && G.p[i].cid;
function onAct(id, a) {
  TV.last = performance.now();
  const mine = [0, 1].filter(i => cid(i) === id), k = a.k;
  if (k === 'take') { const i = +a.i; if (i === 0 || i === 1) { G.p[i] = { ...(G.p[i] || {}), cid: id }; lobby(); sync(); } return; }
  if (!mine.length) return;
  if (G.ch === 'pick') { if (k === 'night' && NIGHT[a.s]) choose(a.s); return; }
  if (G.ch === 'lobby') { if (k === 'nights') return pick(); if (k === 'solo' && N().solo) { G.p = [{ ...G.p[0], cid: id }, { ...G.p[1], cid: id }]; lobby(); sync(); } if (k === 'go' && G.p[0] && G.p[1]) { Snd.start(); go(N().first); } return; }
  if (k === 'pause') { pause(!G.pz); return; } if (G.pz) return;
  if (k === 'skip') { if (Date.now() - skipAt < 450) return; skipAt = Date.now(); if (filmEnd) { filmEnd(); if (G.ch === N().first) { skipFilm(); return; } } Snd.stopVo(); return; }
  if (k === 'hint') { const hk = CH[G.ch].hint && CH[G.ch].hint(), n = G.hints[hk] || 0; if (hk && n < DATA.hints[hk].en.length && a.at === n) { G.hints[hk] = n + 1; G.n.hints++; sync(); if (!G.busy && !el.sub.hidden === false) { const id2 = N().quips[G.n.hints - 1]; if (id2) quip(id2); } } return; }
  if (k === 'solve') { const c = CH[G.ch], hk = c.hint && c.hint(); if (c.solve && hk === a.h && (G.hints[hk] || 0) >= DATA.hints[hk].en.length && !G.busy) { G.n.skips++; c.solve(); } return; }
  const i = mine.includes(a.p) ? a.p : mine[0]; const c = CH[G.ch]; if (c && c.act) c.act(i, a);
}
// A line over the game that does not lock the phones.
let quipN = 0, skipAt = 0;
let quipping = null;
function quip(id) { const q = ++quipN, run = TV.run, ok = () => q === quipN && run === TV.run; const p = speak(id, ok).then(() => { if (ok()) el.sub.hidden = true; if (quipping === p) quipping = null; }); quipping = p; return p; }
function onLive(id, l) {
  for (const i of [0, 1]) if (cid(i) === id && (l.p == null || l.p === i)) { live[i] = l; if (el.rings.classList.contains('on')) ringAt(i); const c = CH[G.ch]; if (c && c.live) c.live(i, l); }
}
function onJoin(id) {
  if ([0, 1].some(i => cid(i) === id)) { sync(); return; }
  if (G.ch === 'lobby' || G.ch === 'pick') { const i = [0, 1].find(k => !G.p[k] || !net.on(G.p[k].cid)); if (i != null) { G.p[i] = { name: G.p[i] && G.p[i].name, crest: G.p[i] && G.p[i].crest, cid: id }; Snd.fx('good'); lobby(); } }
  sync();
}
function pause(on) { G.pz = on; Snd.pause(on); el.pz.hidden = !on; if (on) { el.pz.innerHTML = `<h2>${t('paused')}</h2><p>${t('paused2')}</p>`; el.film.pause(); } else { last = performance.now(); if (!el.film.hidden) el.film.play().catch(() => {}); } sync(); }

/* ---------- moving between rooms ---------- */
async function go(ch) {
  const run = ++TV.run; timers = []; quipN++; Snd.stopVo(); filmEnd = null; quipping = null; el.sub.hidden = true; rings(false); await new Promise(r => setTimeout(r, 0));
  G.busy = 1; el.veil.classList.add('on'); sync(); await wait(700); if (run !== TV.run) return;
  filmOff(); hud(''); put(''); live = [{}, {}]; G.ch = ch; G.st = ''; G.c = {}; G.busy = 0; Scene.ahead(ch); if (VO[ch]) Snd.voices(G.lang, Object.keys(SCRIPT).filter(k => VO[ch].split(' ').some(x => k.startsWith(x))).slice(0, 8)); const p = CH[ch].enter(); el.veil.classList.remove('on'); sync(); return p;
}
const next = ch => { const o = DATA.order, i = o.indexOf(ch); return i + 1 < o.length ? o[i + 1] : 'final'; };
let bookGo = null;
async function stamp(ch, line) {
  if (line && !(await say(line))) return;
  const run = TV.run; await veil(true); if (run !== TV.run) return; put(''); rings(false); setBg('book'); G.st = 'book'; if (!G.stamps.includes(ch)) G.stamps.push(ch);
  hud(book(ch)); el.veil.classList.remove('on'); G.c = { got: ch }; sync(); await wait(900); if (run !== TV.run) return; Snd.fx('stamp'); const s = $('.seal.new', el.hud); if (s) s.classList.add('hit');
  await Promise.race([wait(14000), new Promise(r => { bookGo = r; })]); bookGo = null; if (run === TV.run) go(next(ch));
}
const book = neu => `<div class="book">${DATA.order.map((c, i) => `<div class="slot" style="left:${[21, 34, 27.5, 59, 72, 65.5][i]}em;top:${[13, 13, 29, 13, 13, 29][i]}em">${G.stamps.includes(c) ? seal(DATA.stampKanji[c], c === neu ? 'new' : 'hit') : '<span class="seal empty"></span>'}<small>${t('stamp')[c]}</small></div>`).join('')}</div>`;
const keytag = () => `<div class="keytag" aria-hidden="true"><b>四</b></div>`;
const stamps = () => `<div class="mini">${DATA.order.map(c => G.stamps.includes(c) ? seal(DATA.stampKanji[c]) : '<span class="seal empty"></span>').join('')}</div>`;

/* ---------- lobby ---------- */
const joinUrl = () => location.origin + location.pathname.replace(/index\.html$/, '');
function lobby() {
  if (G.ch !== 'lobby') return; theme(); setBg(N().bg);
  const st = net.status(), url = joinUrl(); let qr = '';
  if (st === 'on') { const q = window.qrcode(0, 'M'); q.addData(url + location.search.replace(/[?&](tv|fast)\b/g, '') + '#' + net.code); q.make(); qr = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); }
  hud(`<div class="lobby"><div class="lt"><p class="ck" aria-hidden="true">${N().mark}</p><h1>${t(N().title)}</h1><p>${t(N().note)}</p></div>
  <div class="lj"><div class="qr">${qr}</div><div><p>${t('lob_1')}</p><p>${t('lob_2', `<b>${url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</b>`)}</p><p class="code">${st === 'on' ? net.code.split('').map(c => `<i>${c}</i>`).join('') : `<span>${t(st === 'off' ? 'net_off' : 'net_wait')}</span>`}</p></div></div>
  <div class="lg">${[0, 1].map(i => `<div class="guest ${G.p[i] ? 'on' : ''}"><b>${G.p[i] ? t('lob_ready') : t('lob_wait')}</b><span>${G.p[i] ? esc(G.p[i].name || t('guest', i + 1)) : ''}</span></div>`).join('')}</div></div>`);
}
// The nights to choose from: with the TV's remote or keyboard, or on a phone that is already in.
function pick() {
  G = { ...fresh(G.lang), p: G.p, ch: 'pick' }; TV.run++; quipN++; Snd.stopVo(); el.sub.hidden = true; filmOff(); put(''); rings(false); document.body.className = 'istv s-pick'; setBg('inn');
  hud(`<div class="nights"><h1>${t('all')}</h1><p>${t('all_pick')}</p><div>${Object.values(NIGHT).map(n => `<button data-a="night" data-s="${n.id}" class="night n-${n.id}"><img src="img/${n.bg}.webp" alt=""><span><b>${t(n.title)}</b><i>${t(n.tag)}</i></span></button>`).join('')}</div></div>`);
  const f = $('.night', el.hud); if (f) f.focus(); sync();
}
function choose(s) { Snd.start(); G = { ...fresh(G.lang, s), p: G.p }; theme(); if (!net) open(); Scene.ahead(N().first); Snd.music(N().music); Snd.amb(N().amb); Snd.fx('good'); lobby(); sync(); }
document.addEventListener('keydown', e => { if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return; const b = [...document.querySelectorAll('.night,.tagbtn')], i = b.indexOf(document.activeElement); if (!b.length) return; e.preventDefault(); b[(i + (/Left|Up/.test(e.key) ? b.length - 1 : 1)) % b.length].focus(); });
function menu(a, d) {
  Snd.start();
  if (a === 'night') return choose(d.s);
  if (a === 'cont') { const s = JSON.parse(Store.get(SAVE)); G = { ...fresh(s.G.lang, s.G.s), ...s.G }; theme(); open(s.code); const ch = G.ch; G.ch = 'pre'; go(ch); }
  if (a === 'new') { Store.set(SAVE, ''); const s = Q.get('s'); if (NIGHT[s]) choose(s); else pick(); }
}
function open(code) {
  net = Net.host(code, { act: onAct, live: onLive, join: onJoin, change() { if (G.ch === 'lobby') lobby(); el.net.textContent = net && net.status() === 'off' ? t('net_off') : ''; } });
  TV.net = net;
}
function boot(app, lang) {
  try { sessionStorage.setItem('r4.tv', '1'); } catch {}
  el.app = app; G = fresh(lang); layout(); last = performance.now(); setInterval(tick, 50);
  try { if (navigator.wakeLock) { const w = () => navigator.wakeLock.request('screen').catch(() => {}); w(); document.addEventListener('visibilitychange', () => { if (!document.hidden) w(); }); } } catch {}
  document.addEventListener('keydown', () => Snd.start()); document.addEventListener('pointerdown', () => Snd.start());
  document.addEventListener('keydown', e => { if (e.key === 'p' && net && !EDGE.includes(G.ch)) pause(!G.pz); });
  let s = null; try { s = JSON.parse(Store.get(SAVE) || 'null'); } catch {}
  const jump = Q.get('ch');
  if (s && s.G && Date.now() - s.at < 36e5 * 24 * 60 && !jump) { G = fresh(s.G.lang, s.G.s); theme(); setBg(N().bg); hud(`<div class="lobby"><div class="lt"><p class="ck" aria-hidden="true">${N().mark}</p><h1>${t(N().title)}</h1><div class="cb"><button data-a="cont" class="tagbtn main"><b>${t('cont')}</b><span>${t('sofar')}: ${s.G.stamps.length} / ${N().order.length}</span></button><button data-a="new" class="tagbtn"><b>${t('cont2')}</b></button></div></div></div>`); $('.main', el.hud).focus(); return; }
  menu('new');
}
// Test helper: ?ch=bath jumps there once two phones are in.
TV.jump = (ch, seed) => { G.s = { t: 'train', v: 'venice', b: 'bunny', c: 'castle', w: 'stage', q: 'taco', f: 'film', n: 'nursery' }[/^[tvbcwqfn]_/.test(ch) ? ch[0] : ''] || 'r4'; theme(); G.p[0] = { a: [0, 1, 2, 3, 0], crest: 'crane', ...G.p[0], name: (G.p[0] || {}).name || 'Ania' }; G.p[1] = { a: [1, 2, 3, 0, 1], crest: 'wave', ...G.p[1], name: (G.p[1] || {}).name || 'Tomek' }; G.word = G.word || 'Pierożek'; Object.assign(G, seed || {}); return go(ch); };
Object.defineProperty(TV, 'G', { get: () => G }); Object.defineProperty(TV, 'live', { get: () => live });

/* ====================================================================== rooms ====================================================================== */
const CH = TV.CH = {};
const again = () => { G.p = G.p.map(x => ({ cid: x.cid, name: x.name, crest: x.crest })); Snd.music('theme'); pick(); };
// What the other nights are built from.
TV.kit = { $, T: t, tx, nm, cid, other, both, rnd, shuffle, wait, setBg, hud, put, veil, say, quip, film, filmOff, sync, go, again, el, FAST, norm: s => norm(s), get G() { return G; }, get live() { return live; }, clearLive() { live = [{}, {}]; }, saveOff() { Store.set(SAVE, ''); },
  done(ch) { if (!G.stamps.includes(ch)) G.stamps.push(ch); },
  // a remark after the 1st, 3rd, 6th and 10th mistake, never the same one twice in a row
  react(n, lines) { const k = [1, 3, 6, 10].indexOf(n); if (k >= 0) quip(lines[k % lines.length]); },
  // a remark when nobody has touched a phone for a while; each is said once a night
  idle(night, lines, not) { setInterval(() => { if (!G || G.s !== night || G.st !== 'play' || G.busy || G.pz || not.includes(G.ch) || !el.sub.hidden || performance.now() - (TV.last || 0) < 80000) return; const k = G.x.idle || 0; if (k >= lines.length) return; G.x.idle = k + 1; TV.last = performance.now(); quip(lines[k]); }, 1000); } };
TV.add = (n, chapters) => { NIGHT[n.id] = n; Object.assign(CH, chapters); };
TV.CH = CH;
const spotsFor = (name, i) => DATA.spots[name][role(i)];

/* ---------- check-in ---------- */
CH.checkin = {
  async enter() {
    G.st = 'film'; Snd.music('theme'); Snd.amb('wind'); Snd.preload(['good', 'bad', 'stamp', 'shoji']); setBg('desk', false, true); put(sceneTV('desk')); const run = TV.run;
    await Promise.all([film('intro', true), say('in_1', 'in_2')]); if (run !== TV.run) return; G.busy = 1; el.sub.hidden = true; sync(); await veil(true); if (run !== TV.run) return; filmOff(); setBg('desk', true); el.veil.classList.remove('on'); Snd.fx('shoji');
    if (!(await say('ci_1', 'ci_2'))) return; G.st = 'cards'; G.c = { done: [0, 0] }; this.draw(); sync();
  },
  draw() {
    if (G.st === 'cards') hud(`<div class="cards">${[0, 1].map(i => `<div class="card ${G.c.done[i] ? 'done' : ''}"><small>${t('ci_card')}</small><b>${G.c.done[i] ? esc(nm(i)) : '…'}</b>${G.c.done[i] ? crest(G.p[i].crest) : ''}<span>${t(G.c.done[i] ? 'ci_ok' : 'ci_writing')}</span></div>`).join('')}</div>`);
    if (G.st === 'word') hud(`<div class="note"><h2>${t('ci_word')}</h2><p>${t('ci_word_tv')}</p></div>`);
    if (G.st === 'lens') hud(`<div class="lenses">${['L', 'M'].map(r => { const w = G.c.pick.indexOf(r); return `<figure class="${r} ${w >= 0 ? 'got' : ''}"><img src="img/${r === 'L' ? 'lantern' : 'mirror'}.webp" alt=""><figcaption><b>${t('lens_' + r)}</b><span>${w >= 0 ? esc(nm(w)) : t('lens_' + r + '2')}</span></figcaption></figure>`; }).join('')}</div>`);
    if (G.st === 'look') hud(`<div class="tip">${t('lens_find')} ${t('looktv')}</div>`);
  },
  view(i) {
    const c = G.c; if (G.st === 'cards') return { done: !!c.done[i] }; if (G.st === 'word') return { w: c.w || '', by: c.by, wait: c.by === i && cid(0) !== cid(1) };
    if (G.st === 'lens') return { pick: c.pick }; if (G.st === 'look') return { scene: 'desk', saw: c.saw[i], told: c.told[i] }; return {};
  },
  async act(i, a) {
    const c = G.c;
    if (G.st === 'cards' && a.k === 'card' && !c.done[i]) {
      const n = String(a.name || '').trim().slice(0, 14); if (!n || !Array.isArray(a.a) || a.a.length !== DATA.card.length || a.a.some(x => !(x >= 0 && x < 4))) return;
      Object.assign(G.p[i], { name: n, crest: DATA.crests.includes(a.crest) ? a.crest : 'crane', a: a.a.map(Number) }); c.done[i] = 1; Snd.fx('good'); this.draw(); sync();
      if (both(c.done)) { if (nm(0).toLowerCase() === nm(1).toLowerCase()) G.p[1].name += ' 2'; await wait(900); if (!(await say('ci_3'))) return; G.st = 'word'; G.c = {}; this.draw(); sync(); }
    } else if (G.st === 'word' && a.k === 'word') { const w = String(a.w || '').trim().replace(/\s+/g, ' ').slice(0, 24); if (norm(w).length < 2) return; c.w = w; c.by = i; sync(); }
    else if (G.st === 'word' && a.k === 'wordno') { c.w = ''; c.by = null; sync(); }
    else if (G.st === 'word' && a.k === 'wordok' && c.w && (c.by !== i || cid(0) === cid(1))) { G.word = c.w; Snd.fx('stamp'); G.st = ''; hud(''); if (!(await say('ci_4', 'ci_5'))) return; G.st = 'lens'; G.c = { pick: [null, null] }; this.draw(); sync(); }
    else if (G.st === 'lens' && a.k === 'lens' && 'LM'.includes(a.r)) {
      if (c.pick.includes(a.r) && c.pick[i] !== a.r) return; c.pick[i] = a.r; Snd.fx('good'); if (cid(0) === cid(1)) c.pick[other(i)] = a.r === 'L' ? 'M' : 'L'; this.draw(); sync();
      if (both(c.pick)) { G.L = c.pick.indexOf('L'); G.st = 'got'; await wait(1100); live = [{}, {}]; G.st = 'look'; G.c = { saw: [0, 0], told: [0, 0] }; this.draw(); rings(true); sync(); }
    } else if (G.st === 'look' && a.k === 'spot') { const s = spotsFor('desk', i).find(x => x.id === a.id); if (s && s.goal && !c.saw[i]) { c.saw[i] = 1; Snd.fx('good', .5); sync(); } }
    else if (G.st === 'look' && a.k === 'told' && c.saw[i] && !c.told[i]) { c.told[i] = 1; if (cid(0) === cid(1) && both(c.saw)) c.told = [1, 1]; sync(); if (both(c.told)) { hud(''); if (await say('ci_6')) go('room'); } }
  },
};
const sceneTV = (n, c) => scene(n, 'T', c, G.lang).replace(/^<img class="pl"[^>]*>/, '');
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/[^\p{L}\p{N}]/gu, '');

/* ---------- the room ---------- */
CH.room = {
  async enter() { Snd.music('puzzle'); Snd.amb('wind'); Snd.preload(['rattle', 'chest']); setBg('room', true); G.st = 'intro'; if (!(await say('rm_1'))) return; G.st = 'play'; G.c = { d: [0, 0, 0, 0] }; this.draw(); rings(true); sync(); },
  draw() {
    const r = DATA.rack; hud(keytag() + stamps() + `<div class="rack" aria-label="${t('rack')}">${r.map(k => `<i><b>${k}</b></i>`).join('')}</div><div class="plaque">${t('plaque')}</div>
    <div class="dials">${G.c.d.map((n, i) => `<div class="dial ${i % 2 ? 'M' : 'L'}"><b>${n}</b></div>`).join('')}</div>`);
  },
  hint: () => (G.st === 'play' ? 'room' : null),
  view(i) { return G.st === 'play' ? { scene: 'room', d: G.c.d, mine: role(i) === 'L' ? [0, 2] : [1, 3] } : {}; },
  async act(i, a) {
    if (G.st !== 'play' || G.busy) return; const c = G.c;
    if (a.k === 'dial') { const mine = role(i) === 'L' ? [0, 2] : [1, 3], n = +a.i; if (!mine.includes(n)) return; c.d[n] = ((+a.v % 10) + 10) % 10; el.hud.querySelectorAll('.dial b')[n].textContent = c.d[n]; sync(); }
    if (a.k === 'pull') { if (c.d.join() === DATA.code.join()) return this.solve(); G.n.chest++; Snd.fx('rattle'); const d = $('.dials', el.hud); d.classList.remove('no'); void d.offsetWidth; d.classList.add('no'); if (G.n.chest === 1 || G.n.chest === 4) quip('rm_bad'); }
  },
  async solve() { G.st = 'won'; G.c.d = DATA.code.slice(); this.draw(); $('.dials', el.hud).classList.add('yes'); Snd.fx('chest'); sync(); const run = TV.run; await wait(1800); if (run === TV.run) stamp('room', 'rm_win'); },
};

/* ---------- the corridor ---------- */
CH.corridor = {
  async enter() { Snd.music('corridor'); Snd.amb('wind'); Snd.preload(['steps', 'good', 'bad']); setBg('corridor'); G.st = 'intro'; if (!(await say('co_1'))) return; G.st = 'learn'; G.c = { n: 0, odd: null, v: [0, 0], used: [], calm: 0, res: 0, pass: 0 }; this.draw(); rings(true); sync(); },
  draw(msg) {
    const c = G.c; put(sceneTV('corridor', { odd: c.odd }));
    hud(keytag() + stamps() + `<div class="count bar"><small>${t('cor_n')}</small>${[1, 2, 3, 4].map(k => `<i class="${c.n >= k ? 'on' : ''}">${'一二三四'[k - 1]}</i>`).join('')}<p>${msg || (G.st === 'learn' ? t('cor_learn') : t('cor_q'))}</p></div>`);
  },
  hint: () => (['learn', 'walk'].includes(G.st) ? 'corridor' : null),
  view(i) { return ['learn', 'walk'].includes(G.st) ? { scene: 'corridor', odd: G.c.odd, v: G.c.v[i], ov: !!G.c.v[other(i)], pass: G.c.pass, split: G.c.split } : {}; },
  pick() {
    const c = G.c; let calm = Math.random() < .34; if (c.pass === 0) calm = false; if (c.calm >= 1 && calm && Math.random() < .7) calm = false; if (!calm && c.run >= 3) calm = true;
    if (calm) { c.calm++; c.run = 0; return null; } c.calm = 0; c.run = (c.run || 0) + 1;
    const all = Object.keys(DATA.odd), left = k => all.filter(o => DATA.odd[o].see === k && !c.used.includes(o)); if (all.every(o => c.used.includes(o))) c.used = [];
    let kinds = c.pass === 0 ? ['T'] : c.pass === 1 ? ['M', 'L'] : ['T', 'T', 'M', 'L']; kinds = kinds.filter(k => left(k).length); if (!kinds.length) kinds = ['T', 'M', 'L'].filter(k => left(k).length);
    if (!kinds.length) { c.used = []; kinds = ['T']; } const pool = c.pass === 0 ? ['hand', 'foxman', 'eye'].filter(o => !c.used.includes(o)) : left(kinds[rnd(kinds.length)]); const o = pool[rnd(pool.length)] || 'hand'; c.used.push(o); return o;
  },
  async step(fwd) {
    const run = TV.run; G.st = 'moving'; sync(); Snd.fx('steps'); el.stage.classList.add(fwd ? 'walk' : 'turn'); el.veil.classList.add('on'); await wait(1500); if (run !== TV.run) return false;
    G.c.odd = this.pick(); G.c.pass++; G.c.v = [0, 0]; G.st = 'walk'; this.draw(); el.stage.classList.remove('walk', 'turn'); el.veil.classList.remove('on'); sync(); return true;
  },
  async act(i, a) {
    const c = G.c;
    if (G.st === 'learn' && a.k === 'ok') { c.v[i] = 1; if (cid(0) === cid(1)) c.v = [1, 1]; sync(); if (both(c.v)) this.step(true); return; }
    if (G.st !== 'walk' || a.k !== 'v' || a.pass !== c.pass || !['f', 'b'].includes(a.v)) return;
    c.v[i] = a.v; c.split = 0; if (cid(0) === cid(1)) c.v = [a.v, a.v]; if (!both(c.v)) return sync();
    if (c.v[0] !== c.v[1]) { c.v = [0, 0]; c.split = 1; this.draw(t('cor_split')); Snd.fx('bad', .5); return sync(); }
    const good = (a.v === 'b') === !!c.odd, o = c.odd && DATA.odd[c.odd], run = TV.run; G.st = 'shown'; sync();
    if (good) { c.n++; Snd.fx('good'); this.draw(o ? t('cor_hit', tx(o)) : t('cor_calm')); if (o) this.mark(); await wait(o ? 1900 : 1100); if (run !== TV.run) return; if (c.n >= 4) return this.solve(); this.step(a.v === 'f'); }
    else { G.n.loops++; c.res++; c.n = c.res > 2 ? Math.max(0, c.n - 1) : 0; Snd.fx('bad'); this.draw(o ? t('cor_miss', tx(o)) : t('cor_fear')); if (o) this.mark(); if (c.res <= 2) { if (!(await say('co_bad' + c.res))) return; } await wait(1800); if (run === TV.run) this.step(true); }
  },
  mark() { const o = G.c.odd, p = Scene.PATCH[o]; if (!p) return; const m = document.createElement('i'); m.className = 'mark'; m.style.cssText = box(p[0] - 1, p[1] - 1.5, p[2] + 2, p[3] + 3); el.scene.appendChild(m); if (DATA.odd[o].see === 'M') { const d = document.createElement('div'); d.innerHTML = `<img class="patch" src="img/p_${o}.webp" alt="" style="${box(...p)}">`; if (o !== 'tail') el.scene.insertBefore(d.firstChild, m); } },
  async solve() { G.st = 'won'; rings(false); sync(); Snd.fx('shoji'); stamp('corridor', 'co_win'); },
};

/* ---------- the bath ---------- */
const MAN = r => `<svg viewBox="0 0 120 170" class="man ${r}"><g class="legs"><path d="M44 100h32l4 62H40z"/></g><g class="torso"><path d="M42 104q-6-40 6-58h22q14 18 8 58z"/><circle cx="60" cy="30" r="15"/><path d="M46 28q0-18 15-18t14 16q-14-6-29 2z" class="hair"/><path d="M46 60q-8 18-2 40h12V60z" class="arm"/></g></svg>`;
CH.bath = {
  async enter() { Snd.music('puzzle'); Snd.amb('wind'); Snd.preload(['splash']); setBg('bath', true); G.st = 'intro'; if (!(await say('ba_1'))) return; G.st = 'play'; G.c = { n: {}, hold: 0, solo: 0, msg: '' }; this.draw(); rings(true); sync(); },
  draw() { hud(keytag() + stamps() + `<div class="men">${[0, 1].map(i => `<div>${MAN(role(i))}<small>${esc(nm(i))}</small></div>`).join('')}</div><div class="hold"><i></i></div><div class="bubble" hidden></div>`); },
  bubble(s) { const b = $('.bubble', el.hud); if (!b) return; b.textContent = s; b.hidden = false; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; },
  hint: () => (G.st === 'play' ? 'bath' : null),
  view() { return G.st === 'play' ? { scene: 'bath' } : {}; },
  act(i, a) { if (G.st !== 'play' || a.k !== 'do') return; const o = DATA.bath.find(x => x.id === a.id); if (!o) return; const n = G.c.n[o.id] = (G.c.n[o.id] || 0) + 1, r = o.r[G.lang]; this.bubble(r[Math.min(n - 1, r.length - 1)]); Snd.fx(o.id === 'splash' ? 'splash' : 'bad', .6); },
  live(i, l) { const m = el.hud.querySelectorAll('.men .torso')[i]; if (m) m.style.transform = `rotate(${(l.bow || 0) * 88}deg)`; },
  tick(dt) {
    if (G.st !== 'play') return; const c = G.c, one = cid(0) === cid(1), b = [0, 1].map(i => live[i].bow || 0), d = one ? [Math.max(...b), Math.max(...b)] : b, deep = d.map(x => x > .82), bar = $('.hold i', el.hud);
    if (one) el.hud.querySelectorAll('.men .torso').forEach(m => { m.style.transform = `rotate(${d[0] * 88}deg)`; });
    if (both(deep)) { c.solo = 0; if (!c.hold) this.bubble(t('ba_hold')); c.hold += dt; if (c.hold >= 3.6) this.solve(); }
    else { if (c.hold > .9) { this.bubble(tx(DATA.bow2)); Snd.fx('bad', .6); } c.hold = 0; const w = deep[0] ? 0 : deep[1] ? 1 : -1; if (w >= 0) { c.solo += dt; if (c.solo > 1.6 && c.solo < 90) { c.solo = 100; this.bubble(tx(DATA.bow1).replace('{0}', nm(w))); } } else c.solo = 0; }
    if (bar) bar.style.transform = `scaleX(${Math.min(1, c.hold / 3.6)})`;
  },
  async solve() { G.st = 'won'; rings(false); hud(''); sync(); const run = TV.run; setBg('bath_bow'); Snd.fx('splash'); await wait(3600); if (run !== TV.run) return; setBg('bath_open'); Snd.fx('good'); await wait(1400); if (run === TV.run) stamp('bath', 'ba_win'); },
};

/* ---------- the kitchen ---------- */
CH.kitchen = {
  goal: FAST ? 3 : 10, lamps: 6,
  async enter() { Snd.music('kitchen'); Snd.amb(null); Snd.preload(['order', 'crash', 'gong', 'dark', 'good']); setBg('kitchen', true); G.st = 'intro'; if (!(await say('ki_1'))) return; this.ready(0); },
  ready(w) { G.st = 'ready'; G.c = { w, served: 0, pat: this.lamps, val: {}, cmd: [null, null], rd: [0, 0], n: 0 }; for (const k of DATA.kitchen[w]) G.c.val[k.id] = 0; this.draw(); sync(); },
  draw() {
    const c = G.c, bowls = Array.from({ length: this.goal }, (_, i) => `<i class="${i < c.served ? 'on' : ''}"></i>`).join(''), l = Array.from({ length: this.lamps }, (_, i) => `<i class="${i < c.pat ? 'on' : ''}"></i>`).join('');
    hud(`<div class="kitx">${stamps()}</div><div class="kit"><div><b>${t('ki_served')}</b><span class="bowls">${bowls}</span></div><div><b>${t('ki_pat')}</b><span class="lamps">${l}</span></div></div>${c.msg ? `<div class="shout">${c.msg}</div>` : ''}`);
  },
  hint: () => (['ready', 'play'].includes(G.st) ? 'kitchen' : null),
  view(i) { const c = G.c; if (!['ready', 'play'].includes(G.st)) return {}; const me = role(i) === 'L' ? 0 : 1; return { w: c.w, rd: c.rd[i], side: me, val: Object.fromEntries(DATA.kitchen[c.w].filter(k => k.side === me).map(k => [k.id, c.val[k.id]])), cmd: c.cmd[i] && { n: c.cmd[i].n, id: c.cmd[i].id, v: c.cmd[i].v, s: c.cmd[i].dur }, dark: c.w === 1 }; },
  order(i, gong) {
    const c = G.c, me = role(i) === 'L' ? 0 : 1, all = DATA.kitchen[c.w]; if (gong) return { id: 'gong', v: 1, n: ++c.n, left: 14, dur: 14 };
    const o = c.cmd[other(i)], want = Math.random() < .8 ? 1 - me : me; let pool = all.filter(k => !k.gong && k.side === want && !(o && o.id === k.id) && !(c.cmd[i] && c.cmd[i].id === k.id)); const k = pool[rnd(pool.length)]; let v = 1;
    if (k.t === 's') v = 1 - c.val[k.id]; if (k.t === 'd') { do v = rnd(4); while (v === c.val[k.id]); }
    const dur = Math.max(8, (c.w ? 13 : 14) - c.served * .35) * (cid(0) === cid(1) ? 2.2 : 1); return { id: k.id, v, n: ++c.n, left: dur, dur };
  },
  start() { G.st = 'play'; G.c.cmd[0] = this.order(0); G.c.cmd[1] = this.order(1); this.draw(); sync(); },
  act(i, a) {
    const c = G.c; if (G.st === 'ready' && a.k === 'ready') { c.rd[i] = 1; if (cid(0) === cid(1)) c.rd = [1, 1]; sync(); if (both(c.rd)) this.start(); return; }
    if (G.st !== 'play' || a.k !== 'set') return; const me = role(i) === 'L' ? 0 : 1, k = DATA.kitchen[c.w].find(x => x.id === a.id && x.side === me); if (!k) return;
    const v = k.t === 't' ? 1 : k.t === 's' ? (a.v ? 1 : 0) : Math.max(0, Math.min(3, +a.v || 0)); if (k.t !== 't') c.val[k.id] = v;
    if (k.gong) { Snd.fx('gong'); if (c.fin) { c.cmd = [null, null]; return this.wave(); } c.msg = t('ki_gong'); this.draw(); this.miss(); return sync(); }
    let hit = false; for (const j of [0, 1]) { const o = c.cmd[j]; if (o && o.id === k.id && o.v === v) { hit = true; c.served++; c.msg = ''; Snd.fx('order', .8); if (c.served >= this.goal) return this.full(); c.cmd[j] = this.order(j); } }
    if (hit) this.draw(); sync();
  },
  full() { const c = G.c; if (c.w === 1) { c.fin = 1; c.cmd = [this.order(0, 1), this.order(1, 1)]; c.msg = ''; this.draw(); return sync(); } this.wave(); },
  async wave() { const w = G.c.w, run = TV.run; G.st = 'won'; G.c.cmd = [null, null]; G.c.served = this.goal; this.draw(); sync(); if (w === 0) { Snd.fx('dark'); el.stage.classList.add('dim'); if (!(await say('ki_2'))) return; this.ready(1); } else { el.stage.classList.remove('dim'); await wait(1600); if (run === TV.run) stamp('kitchen', 'ki_win'); } },
  miss() { const c = G.c; c.pat--; G.n.crock++; Snd.fx('crash', .7); if (c.pat <= 0) this.fail(); },
  async fail() { const w = G.c.w; G.st = 'lost'; G.c.cmd = [null, null]; this.lamps = Math.min(12, this.lamps + 2); sync(); if (await say('ki_bad')) this.ready(w); },
  tick(dt) { if (G.st !== 'play') return; const c = G.c; let ch = false; for (const j of [0, 1]) { const o = c.cmd[j]; if (!o) continue; o.left -= dt; if (o.left <= 0) { ch = true; c.msg = ''; this.miss(); if (G.st !== 'play') return; c.cmd[j] = this.order(j, c.fin); } } if (ch) { this.draw(); sync(); } },
  solve() { el.stage.classList.remove('dim'); G.st = 'won'; stamp('kitchen', 'ki_win'); },
};

/* ---------- the banquet ---------- */
const SEAT = [[35.2, 64.5, 40], [50.3, 64.5, 40], [65.1, 64.5, 40], [29.4, 98, 43], [50, 98, 43], [71, 98, 43]], ANSWER = { kappa: 0, kasa: 1, roku: 2, yuki: 3, tengu: 4, kozo: 5 };
const seatRules = { yuki: p => p.yuki % 3 === 0, roku: p => p.roku < 3, kasa: p => p.kasa % 3 !== 0, kappa: p => (p.kappa / 3 | 0) === (p.kasa / 3 | 0) && Math.abs(p.kappa - p.kasa) === 1, kozo: p => p.kozo % 3 === p.roku % 3 && p.kozo !== p.roku, tengu: p => (p.tengu / 3 | 0) !== (p.roku / 3 | 0) };
CH.banquet = {
  rules: seatRules, answer: ANSWER,
  async enter() { Snd.music('puzzle'); Snd.amb('wind'); setBg('banquet', true); G.st = 'intro'; if (!(await say('bq_1'))) return; G.st = 'play'; G.c = { s: {}, bad: [], tries: 0 }; this.draw(); sync(); },
  draw() {
    const c = G.c, at = Object.fromEntries(Object.entries(c.s).map(([g, s]) => [s, g]));
    const g = i => { const w = at[i], [x, y, h] = SEAT[i]; return w ? `<img class="diner ${c.bad.includes(w) ? 'bad' : ''} ${c.just === w ? 'pop' : ''}" src="img/${w}.webp" alt="" style="left:${x}%;height:${h}%;bottom:${i < 3 ? 0 : 100 - y}%">` : ''; };
    put(`<div class="clip far" style="left:0;top:0;width:100%;height:64.5%">${[0, 1, 2].map(i => g(i).replace(/height:[\d.]+%/, `height:${SEAT[i][2] / .645}%`)).join('')}</div>${[3, 4, 5].map(g).join('')}`);
    const wait = Object.keys(DATA.guests).filter(k => c.s[k] == null);
    hud(keytag() + stamps() + `<div class="ends"><span style="left:3em">${t('bq_garden')}</span><span style="right:3em">${t('bq_hearth')}</span></div>${wait.length ? `<div class="queue">${wait.map(k => `<figure><img src="img/${k}.webp" alt=""><figcaption>${tx(DATA.guests[k])}</figcaption></figure>`).join('')}</div>` : ''}${c.msg ? `<div class="tip">${c.msg}</div>` : ''}`);
  },
  hint: () => (G.st === 'play' ? 'banquet' : null),
  view(i) { return G.st === 'play' ? { s: G.c.s, bad: G.c.bad, clues: DATA.clues.map((c, k) => (c.side === role(i) ? k : -1)).filter(k => k >= 0) } : {}; },
  async act(i, a) {
    if (G.st !== 'play' || G.busy) return; const c = G.c;
    if (a.k === 'seat' && DATA.guests[a.g]) { c.bad = []; c.msg = ''; c.just = a.g; const s = a.s == null ? null : +a.s; if (s == null || !(s >= 0 && s < 6)) delete c.s[a.g]; else { const old = c.s[a.g]; for (const g in c.s) if (c.s[g] === s && g !== a.g) { if (old != null) c.s[g] = old; else delete c.s[g]; } c.s[a.g] = s; } Snd.fx('shoji', .25); this.draw(); c.just = null; sync(); }
    if (a.k === 'serve') { if (Object.keys(c.s).length < 6) { c.msg = t('bq_first'); this.draw(); return; } c.bad = Object.keys(seatRules).filter(g => !seatRules[g](c.s)); if (!c.bad.length) return this.solve(); c.tries++; c.msg = t('bq_wrong', c.bad.length); Snd.fx('bad'); this.draw(); sync(); if (c.tries === 1 || c.tries === 4) quip('bq_bad'); }
  },
  async solve() { G.c.s = { ...ANSWER }; G.c.bad = []; G.c.msg = ''; this.draw(); G.st = 'won'; Snd.fx('good'); sync(); const run = TV.run; await wait(1500); if (run === TV.run) stamp('banquet', 'bq_win'); },
};

/* ---------- the scroll ---------- */
CH.ink = {
  async enter() { Snd.music('ink'); Snd.amb(null); Snd.preload(['bloom']); setBg('ink0'); G.st = 'intro'; if (!(await say('nk_1'))) return; this.load(0); },
  load(i) { G.st = 'play'; G.c = { i, sl: DATA.ink[i].set.map(() => ({ s: [], ok: 0 })), msg: '' }; live = [{}, {}]; this.draw(); sync(); },
  brush(i) { const b = DATA.ink[G.c.i].brush; return b === 'both' || b === role(i); },
  slot(i) { const c = G.c; if (DATA.ink[c.i].brush === 'both') { if (cid(0) !== cid(1)) return role(i) === 'L' ? 0 : 1; } return c.sl.findIndex(x => !x.ok); },
  draw() { const c = G.c, q = DATA.ink[c.i]; hud(`<div class="verse"><p>${tx(q)}</p>${c.msg ? `<p class="no">${c.msg}</p>` : ''}</div><div class="frames">${c.sl.map((s, k) => `<div class="frame ${s.ok ? 'ok' : ''}">${s.ok ? `<b>${DATA.glyph[s.g].k}</b>` : strokes(s.s)}</div>`).join('')}</div>`); },
  hint: () => (G.st === 'play' ? 'ink' : null),
  view(i) { if (G.st !== 'play') return {}; const c = G.c, q = DATA.ink[c.i], b = this.brush(i), k = this.slot(i); return { i: c.i, brush: b, dict: !b || q.brush === 'both', both: q.brush === 'both', slot: k, done: k < 0 || c.sl[k].ok, two: c.sl.length > 1, msg: c.msg, n: c.sl.filter(x => x.ok).length, u: c.u && c.u[i] || 0 }; },
  live(i, l) { if (G.st !== 'play' || !l.ink || l.i !== G.c.i || !this.brush(i)) return; const k = this.slot(i); if (k < 0 || l.slot !== k || G.c.sl[k].ok) return; G.c.sl[k].s = clean(l.ink); const f = el.hud.querySelectorAll('.frame')[k]; if (f) f.innerHTML = strokes(G.c.sl[k].s); },
  async act(i, a) {
    const c = G.c; if (G.st !== 'play' || a.k !== 'done' || a.i !== c.i || !this.brush(i)) return; const k = this.slot(i); if (k < 0 || c.sl[k].ok) return; const s = clean(a.ink), q = DATA.ink[c.i];
    const opts = q.any ? q.set.filter(g => !c.sl.some(x => x.ok && x.g === g)) : [q.set[k]]; let r = null, hit = null; for (const g of opts) { r = Ink.match(s, g); if (r.ok) { hit = g; break; } }
    c.u = c.u || [0, 0];
    if (hit) { c.sl[k] = { s: [], ok: 1, g: hit }; c.msg = ''; c.u[i]++; Snd.fx('good'); this.draw(); sync(); if (c.sl.every(x => x.ok)) this.bloom(); }
    else { G.n.ink++; c.sl[k].s = []; c.u[i]++; c.msg = r && r.best ? t('nk_no', tx(DATA.glyph[r.best]), tx(DATA.oops[r.best])) : t('nk_blank'); Snd.fx('bad', .6); this.draw(); sync(); }
  },
  async bloom() {
    const run = TV.run, i = G.c.i; G.st = 'won'; sync(); await wait(900); if (run !== TV.run) return; Snd.fx('bloom'); setBg('ink' + (i + 1)); const b = el.bg[bgi]; b.classList.add('bloom'); hud(''); await wait(3600); b.classList.remove('bloom'); if (run !== TV.run) return;
    if (i + 1 >= DATA.ink.length) return stamp('ink', 'nk_win'); if (i === 1 && !(await say('nk_swap'))) return; this.load(i + 1);
  },
  solve() { G.c.sl = DATA.ink[G.c.i].set.map(g => ({ s: [], ok: 1, g })); this.draw(); this.bloom(); },
};
const clean = s => (Array.isArray(s) ? s : []).slice(0, 24).map(k => (Array.isArray(k) ? k : []).slice(0, 160).map(p => [Math.max(-5, Math.min(105, +p[0] || 0)), Math.max(-5, Math.min(105, +p[1] || 0))]));

/* ---------- the last night ---------- */
const HIDE = [[22, 46], [37, 56], [53, 50], [68, 48], [86, 56], [60, 68], [12, 58], [44, 66], [78, 66], [30, 70]];
CH.final = {
  async enter() { Snd.music('corridor'); Snd.amb('wind'); setBg('desk', true); put(sceneTV('desk')); G.st = 'intro'; if (!(await say('fi_bill'))) return; this.bill(); },
  bill() { G.st = 'bill'; G.c = { v: [0, 0] }; hud(this.billHtml()); sync(); },
  items() { const n = G.n, b = DATA.bill, o = [['room', 4444], ['bath', 1886], ['cucumber', 90], ['dinner', 9600], ['tofu', 440]]; const r = o.map(([k, v]) => [tx(b[k]), v]); const add = (k, q, v) => { if (q) r.push([tx(b[k]).replace('{0}', q), q * v]); }; add('hints', n.hints, 800); add('chest', n.chest, 300); add('loops', n.loops, 444); add('crock', n.crock, 250); add('ink', n.ink, 120); add('skips', n.skips, 2000); r.push([tx(b.smile), 0]); return r; },
  billHtml() { return `<div class="bill"><h2>${t('bill')}</h2><dl>${this.items().map(([a, b]) => `<dt>${a}</dt><dd>${b} ¥</dd>`).join('')}</dl><p><b>${t('bill_total')}</b><b>${t('bill_one')}</b></p></div>`; },
  hint: () => ({ bill: 'bill', shadows: 'shadows', hunt: 'hunt', who: 'kettle', word: 'word' })[G.st] || null,
  view(i) {
    const c = G.c; if (G.st === 'bill') return { v: c.v[i] }; if (G.st === 'shadows') { const q = c.q[i]; return { r: c.r, qi: q.q, o: q.o, v: c.v[i], show: c.show ? q.real : null }; }
    if (G.st === 'hunt') return { n: c.n }; if (G.st === 'who') return { v: c.v[i], diff: c.diff, no: c.no }; if (G.st === 'word') return { ok: c.ok[i], miss: c.miss[i], tip: c.miss[i] >= 2 ? [[...G.word].length, [...G.word][0]] : null }; return {};
  },
  act(i, a) { const f = { bill: 'aBill', shadows: 'aShadow', who: 'aWho', word: 'aWord' }[G.st]; if (f && !G.busy) this[f](i, a); },
  async aBill(i, a) {
    const c = G.c; if (a.k !== 'v' || !['me', 'you', 'none'].includes(a.v) || c.v[i]) return; c.v[i] = a.v; sync(); if (!both(c.v)) return; const run = TV.run; G.st = 'reveal'; sync(); await wait(700); if (run !== TV.run) return;
    const w = j => (c.v[j] === 'none' ? t('bill_none') : t('bill_a', esc(nm(c.v[j] === 'me' ? j : other(j))))); hud(`<div class="chose">${[0, 1].map(j => `<div class="card done c${j}"><small>${t('bill_chose', esc(nm(j)))}</small><b>${w(j)}</b>${crest(G.p[j].crest)}</div>`).join('')}</div>`); Snd.fx('gong'); await wait(3200); if (run !== TV.run) return;
    if (c.v[0] === 'none' && c.v[1] === 'none') return this.shadows(true); if (await say('fi_bbad')) this.bill();
  },
  async shadows(first) {
    if (first) { Snd.music('showdown'); if (!(await say('fi_bok'))) return; const run = TV.run; Snd.fx('dark'); await veil(true); if (run !== TV.run) return; put(''); hud(''); setBg('shadows'); el.veil.classList.remove('on'); if (!(await say('fi_sh'))) return; this.try = 0; }
    this.try++; this.deck = [0, 1].map(() => shuffle([0, 1, 2, 3, 4])); this.score = 0; this.round(0);
  },
  round(r) { G.st = 'shadows'; G.c = { r, v: [null, null], q: [0, 1].map(i => { const q = this.deck[i][r], real = G.p[other(i)].a[q]; return { q, real, o: shuffle([real, ...shuffle([0, 1, 2, 3].filter(x => x !== real)).slice(0, 2)]) }; }) }; hud(`<div class="shn">${['一', '二', '三'].map(k => `<b>${k}</b>`).join('')}</div><div class="tip">${t('sh_round', r + 1)}. ${t('sh_quiet')}</div>`); sync(); },
  async aShadow(i, a) {
    const c = G.c; if (a.k !== 'v' || a.r !== c.r || c.v[i] != null || !(a.v >= 0 && a.v < 3)) return; c.v[i] = +a.v; sync(); if (c.v[0] == null || c.v[1] == null) return; const run = TV.run; c.show = 1; sync();
    const ok = [0, 1].map(j => c.q[j].o[c.v[j]] === c.q[j].real); this.score += ok[0] + ok[1]; Snd.fx(ok[0] && ok[1] ? 'good' : 'giggle');
    hud(`<div class="chose">${[0, 1].map(j => `<div class="card done ${ok[j] ? 'yes' : 'noo'}"><small>${t(ok[j] ? 'sh_yes' : 'sh_no', esc(nm(j)), esc(nm(other(j))))}</small><span>${t('sh_said', esc(nm(other(j))))}:</span><b class="ans">${tx(DATA.card[c.q[j].q].a[c.q[j].real])}</b></div>`).join('')}</div>`);
    await wait(5200); if (run !== TV.run) return; if (c.r < 2) return this.round(c.r + 1);
    if (this.score >= (this.try > 1 ? 3 : 4) || this.try > 2) { hud(''); G.st = 'x'; if (await say('fi_sok')) this.hunt(true); } else { hud(''); G.st = 'x'; if (await say('fi_sbad')) this.shadows(); }
  },
  async hunt(first) {
    if (first) { const run = TV.run; await veil(true); if (run !== TV.run) return; setBg('hall'); hud(''); Snd.fx('giggle'); el.veil.classList.remove('on'); Snd.preload(['giggle', 'whistle']); if (!(await say('fi_hunt'))) return; }
    G.st = 'hunt'; G.c = { n: 0 }; this.h = { x: 50, y: 55, tx: 22, ty: 46, m: 0, t: 0 }; live = [{ x: 35, y: 60 }, { x: 65, y: 60 }]; if (G.L) live.reverse(); rings(true); el.rings.classList.add('big');
    put('<div class="gloom"></div><div class="prey"><img class="a" src="img/fox.webp" alt=""><img class="b" src="img/tanuki.webp" alt=""><img class="c" src="img/fox.webp" alt=""></div><div class="meter"><i></i></div>'); this.hh(); sync(); clearInterval(this.iv); this.iv = setInterval(() => this.frame(), 33);
  },
  hh() { hud(`<div class="tip">${t('hu_how2')}</div><div class="count">${[1, 2, 3].map(k => `<i class="${G.c.n >= k ? 'on' : ''}">狐</i>`).join('')}</div>`); },
  frame() {
    if (G.ch !== 'final' || G.st !== 'hunt') return clearInterval(this.iv); if (G.pz) return; const h = this.h, dt = .033, n = G.c.n, L = live[G.L], M = live[other(G.L)], one = cid(0) === cid(1);
    const d = r => Math.hypot(r.x - h.x, (r.y - h.y) * .5625), dl = d(L), dm = d(M), R = 8.5, on = dl < R && (dm < R || one && dl < R * .8) || one && dm < R * .8; h.t += dt;
    const stay = [4.2, 3.4, 2.6][n] || 3; if (!on && h.t > stay) { h.t = 0; const s = HIDE.filter(p => Math.hypot(p[0] - h.x, p[1] - h.y) > 14); [h.tx, h.ty] = s[rnd(s.length)]; if (Math.random() < .5) Snd.fx('giggle', .35); }
    const sp = on ? .25 : 1.5 + n * .5; h.x += (h.tx - h.x) * Math.min(1, sp * dt); h.y += (h.ty - h.y) * Math.min(1, sp * dt); h.m = Math.max(0, Math.min(1, h.m + (on ? dt / 1.7 : -dt / 2.2)));
    const p = $('.prey', el.scene), vis = x => Math.max(0, Math.min(1, (13 - x) / 6)); p.style.transform = `translate(${h.x + (on ? Math.random() * .5 : 0)}em,${h.y * .5625}em) translate(-50%,-50%)`; p.children[0].style.opacity = vis(dl) * .9; p.children[1].style.opacity = on ? 0 : vis(dm) * .8; p.children[2].style.opacity = on ? .35 + h.m * .65 : 0;
    const m = $('.meter i', el.scene); m.parentNode.style.transform = `translate(${h.x}em,${h.y * .5625 - 8}em) translate(-50%,0)`; m.parentNode.style.opacity = h.m > .02 ? 1 : 0; m.style.transform = `scaleX(${h.m})`;
    if (h.m >= 1) { h.m = 0; h.t = 99; G.c.n++; Snd.fx(G.c.n < 3 ? 'giggle' : 'gong'); this.hh(); sync(); if (G.c.n >= 3) this.reveal(); }
  },
  async reveal() { this.out = []; clearInterval(this.iv); G.st = 'film'; rings(false); el.rings.classList.remove('big'); sync(); const run = TV.run; await veil(true); if (run !== TV.run) return; put(''); hud(''); Snd.music(null); el.veil.classList.remove('on'); G.busy = 1; sync(); await film('reveal', true); if (run !== TV.run) return; G.busy = 0; if (!(await say('fi_rev', 'fi_who'))) return; filmOff(); setBg('book'); Snd.music('puzzle'); this.who(); },
  who(no) { G.st = 'who'; G.c = { v: [0, 0], no }; hud(`<div class="sus"><h2>${t('who_q')}</h2><p>${t('who_sub')}</p><div>${DATA.suspects.map(s => `<figure class="${(this.out || []).includes(s) ? 'out' : ''}"><img src="img/x_${s}.webp" alt=""><figcaption>${tx(DATA.suspectName[s])}</figcaption></figure>`).join('')}</div></div>`); sync(); },
  async aWho(i, a) { const c = G.c; if (a.k !== 'v' || !DATA.suspects.includes(a.v)) return; c.v[i] = a.v; c.diff = 0; if (cid(0) === cid(1)) c.v = [a.v, a.v]; if (!both(c.v)) return sync(); if (c.v[0] !== c.v[1]) { c.v = [0, 0]; c.diff = 1; Snd.fx('bad', .5); return sync(); } if (a.v !== 'kettle') { (this.out = this.out || []).push(a.v); Snd.fx('bad'); G.st = 'x'; if (await say('fi_wbad')) this.who(a.v); return; } this.free(); },
  async free() { const run = TV.run; G.st = 'x'; sync(); Snd.fx('whistle'); hud('<div class="pop"><img src="img/kettle.webp" alt=""></div>'); setBg('hall'); Snd.music('theme'); await wait(3600); if (run !== TV.run) return; if (!(await say('fi_free'))) return; this.word(); },
  word() { G.st = 'word'; G.c = { ok: [0, 0], miss: [0, 0] }; this.wd(); sync(); },
  wd() { hud(`<div class="pop small"><img src="img/kettle.webp" alt=""></div><div class="note"><h2>${t('word_q')}</h2><p>${t('word_sub')}</p><p class="two">${[0, 1].map(i => `<span class="${G.c.ok[i] ? 'on' : ''}">${crest(G.p[i].crest)}${esc(nm(i))}</span>`).join('')}</p></div>`); },
  async aWord(i, a) { const c = G.c; if (a.k !== 'say' || c.ok[i]) return; if (same(a.w, G.word)) { c.ok[i] = 1; if (cid(0) === cid(1)) c.ok = [1, 1]; Snd.fx('good'); this.wd(); sync(); if (both(c.ok)) this.out2(); } else { c.miss[i]++; Snd.fx('bad', .6); sync(); } },
  async out2() { const run = TV.run; G.st = 'x'; Snd.music('dawn', false); await wait(1200); if (run !== TV.run) return; if (await say('fi_word')) go('end'); },
  solve() { if (G.st === 'bill') return this.shadows(true); if (G.st === 'shadows') { G.st = 'x'; hud(''); return this.hunt(true); } if (G.st === 'hunt') return this.reveal(); if (G.st === 'who') return this.free(); if (G.st === 'word') return this.out2(); },
};
function same(a, b) { a = norm(a); b = norm(b); if (!a) return false; if (a === b) return true; if (b.length < 5) return false; const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 0; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length] <= 1; }
TV.same = same;

/* ---------- sunrise ---------- */
CH.end = {
  async enter() {
    Store.set(SAVE, ''); Snd.amb(null); if (!G.when) G.when = Date.now(); const run = TV.run; setBg('dawn', false, true); G.busy = 1; sync(); await film('dawn', false); if (run !== TV.run) return; G.busy = 0; const m = Math.round(G.ms / 60000), s = m + G.n.hints * 2 + G.n.skips * 8; G.st = 'page'; G.c = { m, h: G.n.hints, r: s < 45 ? 0 : s < 70 ? 1 : s < 100 ? 2 : 3, when: G.when, word: G.word }; filmOff(); sync();
    const c = G.c; hud(`<div class="page"><p class="ck">四号室</p><h1>${t('end_h')}</h1><p class="names">${[0, 1].map(i => `<span>${crest(G.p[i].crest)}${esc(nm(i))}</span>`).join('')}</p><p>${t('end_sub')}</p><dl><dt>${t('end_time')}</dt><dd>${m} min</dd><dt>${t('end_hints')}</dt><dd>${c.h}</dd><dt>${t('end_word')}</dt><dd>${esc(G.word)}</dd></dl><p class="rank">“${t('rank')[c.r]}”</p><p class="seals">${DATA.order.map(k => seal(DATA.stampKanji[k])).join('')}${seal('釜')}</p></div>`); await wait(6000); if (run === TV.run) quip('end');
  },
  view() { return G.st === 'page' ? { ...G.c, names: [nm(0), nm(1)], crests: G.p.map(p => p.crest) } : {}; },
  act(i, a) { if (a.k === 'again') again(); },
};
// "Continue" on the guest book page
for (const k of DATA.order) { const c = CH[k], act = c.act, h = c.hint, v = c.view; c.act = function (i, a) { if (G.st === 'book') { if (a.k === 'next' && bookGo) bookGo(); return; } return act.call(this, i, a); }; c.view = function (i) { return G.st === 'book' ? { got: G.c.got } : v.call(this, i); }; c.hint = () => (G.st === 'book' ? null : h()); }
})();
