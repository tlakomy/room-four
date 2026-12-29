// One Web Audio mix for the TV: music (looping, ducked under speech), effects and voice.
(() => {
'use strict';
const S = { ac: null, buf: new Map(), cur: null, curName: null, want: null, vo: null, voDone: null };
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
  try { const b = await load(url.m(name), false); if (S.curName !== name) return; S.cur = src(b, S.mus, loop !== false, 0); ramp(S.cur.g, 1, 1.8); } catch { if (S.curName === name) S.curName = null; }
}
async function fx(name, gain) { if (!S.ac) return; try { src(await load(url.s(name)), S.fx, false, gain); } catch {} }
async function amb(name) { if (S.amb) { const a = S.amb; S.amb = null; ramp(a.g, 0, 1); setTimeout(() => { try { a.n.stop(); } catch {} }, 1100); } S.ambName = name; if (!name || !S.ac) return; try { const b = await load(url.s(name)); if (S.ambName === name && !S.amb) S.amb = src(b, S.fx, true, .7); } catch {} }
// Speaks a line; resolves when it ends (or after ms if there is no sound).
function say(lang, id, ms) {
  stopVo(false);
  return new Promise(done => {
    let over = false; const fin = () => { if (over) return; over = true; clearTimeout(t); S.vo = null; if (S.ac) ramp(S.mus, .55, .6); done(); };
    const tmo = () => { if (S.held) { t = setTimeout(tmo, 600); return; } fin(); }; let t = setTimeout(tmo, ms); S.voDone = fin;
    if (!S.ac || S.ac.state !== 'running') return;
    load(`audio/vo/${lang}/${id}.mp3`, false).then(b => { if (over) return; clearTimeout(t); ramp(S.mus, .2, .25); S.vo = src(b, S.v); S.vo.n.onended = fin; t = setTimeout(tmo, b.duration * 1000 + 1500); }).catch(() => {});
  });
}
function stopVo(call = true) { const v = S.vo, d = S.voDone; S.vo = null; S.voDone = null; if (v) { v.n.onended = null; try { v.n.stop(); } catch {} } if (d && call) d(); else if (d) d(); }
function pause(on) { if (S.ac) { try { on ? S.ac.suspend() : S.ac.resume(); } catch {} } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.ac && S.ac.state !== 'running' && !S.held) S.ac.resume().catch(() => {}); });
window.Snd = { start, music, fx, amb, say, stopVo, pause(on) { S.held = on; pause(on); }, preload(list) { if (S.ac) list.forEach(n => load(url.s(n)).catch(() => {})); }, get ok() { return !!S.ac && S.ac.state === 'running'; } };
})();
