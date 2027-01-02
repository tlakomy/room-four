// One Web Audio mix for the TV: music (looping, ducked under speech), effects and voice.
(() => {
'use strict';
const S = { ac: null, buf: new Map(), cur: null, curName: null, want: null, vo: null, voDone: null };
const log = (ev, type, name, dur) => { if (window.SndLog) window.SndLog.push({ t: performance.now(), ev, type, name, dur }); };
const url = { m: n => `audio/m/${n}.mp3`, s: n => `audio/s/${n}.mp3` };
function start() {
  if (S.ac) { if (S.ac.state !== 'running') S.ac.resume().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  try { S.ac = new AC(); } catch { return; }
  S.mus = S.ac.createGain(); S.mus.gain.value = .55; S.mus.connect(S.ac.destination);
  S.fx = S.ac.createGain(); S.fx.gain.value = .8; S.fx.connect(S.ac.destination);
  S.v = S.ac.createGain(); S.v.gain.value = 1; S.v.connect(S.ac.destination);
  S.ac.resume().catch(() => {}); if (S.want) { const w = S.want; S.want = null; music(w); }
}
function load(u, keep) {
  if (S.buf.has(u)) return S.buf.get(u);
  const p = fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, no) => { const q = S.ac.decodeAudioData(b, ok, no); if (q && q.catch) q.catch(() => {}); }));
  if (keep !== false) S.buf.set(u, p); p.catch(() => S.buf.delete(u)); return p;
}
function src(b, out, loop, gain) { const n = S.ac.createBufferSource(), g = S.ac.createGain(); n.buffer = b; n.loop = !!loop; g.gain.value = gain == null ? 1 : gain; n.connect(g); g.connect(out); n.start(); return { n, g }; }
const ramp = (g, v, t) => { const now = S.ac.currentTime; try { g.gain.cancelScheduledValues(now); g.gain.setValueAtTime(g.gain.value, now); g.gain.linearRampToValueAtTime(v, now + t); } catch {} };
async function music(name, loop) {
  S.want = name; if (!S.ac) return; if (S.curName === name) return; S.curName = name;
  const old = S.cur; S.cur = null; if (old) { ramp(old.g, 0, 1.6); setTimeout(() => { try { old.n.stop(); } catch {} }, 1800); }
  if (!name) return;
  try { const b = await load(url.m(name), false); if (S.curName !== name) return; S.cur = src(b, S.mus, loop !== false, 0); S.at = S.ac.currentTime; log('start', 'music', name, b.duration); ramp(S.cur.g, 1, 1.8); } catch { if (S.curName === name) S.curName = null; }
}
// An effect that took over a second to load is dropped rather than played late.
async function fx(name, gain) { if (!S.ac) return null; const at = performance.now(); try { const b = await load(url.s(name)); if (performance.now() - at > 1200 && !/^film_/.test(name)) return null; const h = src(b, S.fx, false, gain); log('start', 'fx', name, b.duration); h.n.onended = () => log('end', 'fx', name); return { stop() { ramp(h.g, 0, .25); setTimeout(() => { try { h.n.stop(); } catch {} }, 300); } }; } catch { return null; } }
// A film soundtrack, a line, or a voice recorded on a phone ({ d }), from a given second. pos() says where it is.
async function clip(u, o = {}) {
  if (!S.ac) return null; let b; try { b = typeof u === 'string' ? await load(url.s(u), o.keep) : Ear.unpack(S.ac, u.d); } catch { return null; } const from = (typeof o.from === 'function' ? o.from() : o.from) || 0; if (from == null || from >= b.duration || (o.stale && o.stale())) return null;
  const n = S.ac.createBufferSource(), g = S.ac.createGain(), at = S.ac.currentTime + .02; n.buffer = b; g.gain.value = o.gain == null ? 1 : o.gain; n.connect(g); g.connect(S.v); n.start(at, Math.max(0, from)); let ok; const end = new Promise(r => { ok = r; }), t = setInterval(() => { if (!S.held && S.ac.currentTime > at + b.duration - from + .5) fin(); }, 300), fin = () => { clearInterval(t); ok(); };
  n.onended = fin; log('start', 'clip', typeof u === 'string' ? u : 'voice', b.duration); return { dur: b.duration, end, pos: () => S.ac.currentTime - at + from, stop() { try { g.gain.setTargetAtTime(0, S.ac.currentTime, .05); n.stop(S.ac.currentTime + .25); } catch {} fin(); } };
}
async function amb(name) { if (S.amb) { const a = S.amb; S.amb = null; ramp(a.g, 0, 1); setTimeout(() => { try { a.n.stop(); } catch {} }, 1100); } S.ambName = name; if (!name || !S.ac) return; try { const b = await load(url.s(name)); if (S.ambName === name && !S.amb) S.amb = src(b, S.fx, true, .7); } catch {} }
// Speaks a line; resolves when it ends (or after ms if there is no sound).
// a small music-box note, for the glow-worms
function tone(f, gain) { if (!S.ac) return; const at = S.ac.currentTime; for (const [m, v] of [[1, .5], [2, .2], [4, .07]]) { const o = S.ac.createOscillator(), g = S.ac.createGain(); o.frequency.value = f * m; o.type = 'sine'; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v * (gain || 1), at + .012); g.gain.exponentialRampToValueAtTime(.0005, at + 1.1 / m + .25); o.connect(g); g.connect(S.fx); o.start(at); o.stop(at + 1.6); } }
// a small woolly cry: [up 0 / down 1 / level 2, seconds, pause] for every sound; null stops it
let crying = null;
function cry(l) {
  if (crying) { const c = crying; crying = null; try { ramp(c.out, 0, .08); setTimeout(() => c.o.forEach(o => { try { o.stop(); } catch {} }), 200); } catch {} } if (!l || !S.ac || S.ac.state !== 'running') return;
  const out = S.ac.createGain(), o = []; out.gain.value = 1; out.connect(S.fx); let at = S.ac.currentTime + .03;
  for (const [c, d, gap] of l) {
    // a soft, hooting "wah": mostly triangle, a little reed, and a filter that opens like a mouth
    const g = S.ac.createGain(), lp = S.ac.createBiquadFilter(), v = S.ac.createOscillator(), vg = S.ac.createGain(), f0 = c === 0 ? 300 : c === 1 ? 600 : 425, f1 = c === 0 ? 600 : c === 1 ? 300 : 425; v.frequency.value = 6; vg.gain.value = 5; v.connect(vg);
    lp.type = 'lowpass'; lp.Q.value = 2; lp.frequency.setValueAtTime(600, at); lp.frequency.linearRampToValueAtTime(1700, at + .11); lp.frequency.linearRampToValueAtTime(900, at + d);
    for (const [type, k] of [['triangle', .75], ['sawtooth', .16]]) { const n = S.ac.createOscillator(), ng = S.ac.createGain(); n.type = type; n.frequency.setValueAtTime(f0, at); n.frequency.linearRampToValueAtTime(f1, at + d * .92); vg.connect(n.frequency); ng.gain.value = k; n.connect(ng); ng.connect(lp); n.start(at); n.stop(at + d + .02); o.push(n); }
    lp.connect(g); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.62, at + .05); g.gain.setValueAtTime(.62, at + d - .08); g.gain.linearRampToValueAtTime(0, at + d); g.connect(out); v.start(at); v.stop(at + d + .02); o.push(v); at += d + gap;
  }
  crying = { out, o };
}
const vkey = (l, id) => `audio/vo/${l}/${id}.mp3`, voices = [];
function voice(l, id) { const k = vkey(l, id); if (!S.buf.has(k)) { voices.push(k); while (voices.length > 14) S.buf.delete(voices.shift()); } return load(k); }
function say(lang, id, ms, onStart) {
  stopVo();
  return new Promise(done => {
    let over = false, t = 0, node = null, end = 0, left = ms;
    const fin = () => { if (over) return; over = true; clearInterval(t); if (S.voDone === fin) S.voDone = null; if (node) { node.n.onended = null; try { node.n.stop(); } catch {} if (S.vo === node) S.vo = null; } if (S.ac) { ramp(S.mus, .55, .6); ramp(S.fx, .8, .4); } done(); };
    // Safety net only. While paused nothing counts down; once the voice plays, its own clock decides.
    t = setInterval(() => { if (S.held) return; if (node ? S.ac.currentTime > end + 1 : (left -= 200) <= 0) fin(); }, 200); S.voDone = fin;
    if (!S.ac) { if (onStart) onStart(); return; }
    // a line that begins while paused waits for the game to go on; without any sound allowed, the subtitle alone runs
    const ready = async () => { for (let n = 0; !over; ) { if (!S.held) { if (S.ac.state === 'running') return true; if (n === 0) S.ac.resume().catch(() => {}); if (++n > 12) return false; } await new Promise(k => setTimeout(k, 80)); } return false; };
    Promise.all([voice(lang, id), ready()]).then(([b, run]) => { if (over) return; if (!run) { if (onStart) onStart(); return; } ramp(S.mus, .2, .25); ramp(S.fx, .3, .2); node = S.vo = src(b, S.v); end = S.ac.currentTime + b.duration; log('start', 'vo', id, b.duration); if (onStart) onStart(); node.n.onended = () => { log('end', 'vo', id); fin(); }; }).catch(() => { if (!over && onStart) onStart(); });
  });
}
function stopVo() { const d = S.voDone; S.voDone = null; if (S.vo) log('cut', 'vo', ''); if (d) d(); }
function pause(on) { if (S.ac) { try { on ? S.ac.suspend() : S.ac.resume(); } catch {} } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.ac && S.ac.state !== 'running' && !S.held) S.ac.resume().catch(() => {}); });
window.Snd = { start, music, fx, clip, tone, cry, amb, say, stopVo, pause(on) { S.held = on; pause(on); }, voices(l, ids) { if (S.ac) ids.forEach(id => voice(l, id).catch(() => {})); }, preload(list) { if (S.ac) list.forEach(n => load(url.s(n)).catch(() => {})); }, // seconds since the current piece of music began, or null when nothing plays
  get mtime() { return S.ac && S.cur && S.ac.state === 'running' ? S.ac.currentTime - S.at : null; }, get ok() { return !!S.ac && S.ac.state === 'running'; } };
})();
