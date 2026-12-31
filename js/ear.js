// The private sound of one phone: a soundtrack only its owner hears, kept in step with the film on the TV,
// and a small recorder for the last scene. Nothing recorded leaves the room: it goes to the TV's page and is forgotten when that page closes.
(() => {
'use strict';
const E = { ac: null, buf: new Map(), cur: null, amp: null };
let keep = null;
// a silent looping clip and the "playback" session type let an iPhone play even with its ring switch on silent
const SILENT = (() => { const n = 4000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, s) => [...s].forEach((c, i) => { b[o + i] = c.charCodeAt(0); }); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); let s = ''; b.forEach(x => { s += String.fromCharCode(x); }); return 'data:audio/wav;base64,' + btoa(s); })();
// has to be called from a tap
function start() {
  try { if (!mic && navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
  if (!keep) { keep = document.createElement('audio'); keep.loop = true; keep.setAttribute('playsinline', ''); keep.src = SILENT; }
  const p = keep.play(); if (p && p.catch) p.catch(() => {});
  if (!E.ac) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; E.ac = new AC(); E.out = E.ac.createGain(); E.out.connect(E.ac.destination); }
  if (E.ac.state !== 'running') E.ac.resume().catch(() => {});
}
document.addEventListener('pointerdown', () => { if (E.ac && E.ac.state !== 'running' && !E.held) start(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && E.ac && E.ac.state !== 'running' && !E.held) start(); });
function load(u) {
  if (E.buf.has(u)) return E.buf.get(u);
  const p = fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, no) => { if (!E.ac) return no(0); const q = E.ac.decodeAudioData(b, ok, no); if (q && q.catch) q.catch(() => {}); }));
  E.buf.set(u, p); p.catch(() => E.buf.delete(u)); return p;
}
const log = (ev, name, x) => { if (window.EarLog) window.EarLog.push({ t: Date.now(), ev, name, x }); };
function node(b, at, gain) { const n = E.ac.createBufferSource(), g = E.ac.createGain(); n.buffer = b; g.gain.value = gain == null ? 1 : gain; n.connect(g); g.connect(E.out); return { n, g, b }; }
function drop(c, t) { if (!c || !c.h) return; try { c.h.g.gain.setTargetAtTime(0, E.ac.currentTime, .04); c.h.n.stop(E.ac.currentTime + (t || .2)); } catch {} c.h = null; }
// Follows the film: f = { u: file, t0: TV time of the first frame, k: showing number }. pos() gives the film's position in seconds.
async function follow(f, tvNow) {
  if (!f) { if (E.cur) { drop(E.cur); log('stop', E.cur.u); E.cur = null; } return; }
  if (!E.ac) return; const key = f.u + '|' + f.k; let c = E.cur;
  if (!c || c.key !== key) { drop(c); c = E.cur = { key, u: f.u, h: null, t0: f.t0 }; }
  c.t0 = f.t0; let b; try { b = await load(f.u); } catch { return; } if (E.cur !== c || E.held) return;
  const pos = (tvNow() - c.t0) / 1000 + Math.min(.35, E.ac.outputLatency || 0); if (pos > b.duration - .1) return;
  if (c.h) { const now = c.h.from + (E.ac.currentTime - c.h.at), d = now - pos; if (Math.abs(d) < .12) return; drop(c, .12); log('fix', f.u, +d.toFixed(3)); }
  const h = node(b), lead = .05; h.at = E.ac.currentTime + lead; h.from = pos + lead; if (h.from >= 0) h.n.start(h.at, h.from); else { h.n.start(h.at - h.from, 0); }
  c.h = h; log('play', f.u, +pos.toFixed(3));
}
async function play(u, gain, from, len) { if (!E.ac) return null; stop1(); const my = E.tok = {}; try { const b = await load(u); if (E.tok !== my) return null; const h = node(b, 0, gain); h.n.start(0, from || 0, len || b.duration); E.one = h; log('one', u, len || b.duration); return await new Promise(ok => { h.n.onended = () => { if (E.one === h) E.one = null; ok(true); }; }); } catch { return null; } }
function stop1() { E.tok = null; if (E.one) { try { E.one.n.stop(); } catch {} E.one = null; } }
// many short sounds on top of each other: clicks of a telephone dial, sounds of the terrace
function tick(u, at, gain) { if (!E.ac) return; load(u).then(b => { const h = node(b, 0, gain); h.n.start(Math.max(E.ac.currentTime, at || 0)); }).catch(() => {}); }
function hold(on) { E.held = on; if (!E.ac) return; try { on ? E.ac.suspend() : E.ac.resume(); } catch {} if (on && E.cur) { drop(E.cur); } }

/* ---------- recording: 16 kHz, 8-bit mu-law, so any TV can play what any phone recorded ---------- */
let mic = null;
async function micOn() { if (mic) return true; try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch {} try { mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } }); return true; } catch { mic = null; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {} return false; } }
function micOff() { if (mic) mic.getTracks().forEach(t => t.stop()); mic = null; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {} }
async function record(ms, onLevel) {
  if (!mic || !E.ac) return null; const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', ''].find(t => !t || (window.MediaRecorder && MediaRecorder.isTypeSupported(t)));
  const r = new MediaRecorder(mic, type ? { mimeType: type } : {}), parts = []; r.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
  const src = E.ac.createMediaStreamSource(mic), an = E.ac.createAnalyser(), d = new Uint8Array(256); an.fftSize = 256; src.connect(an); const lv = setInterval(() => { an.getByteTimeDomainData(d); let m = 0; for (const x of d) m = Math.max(m, Math.abs(x - 128)); if (onLevel) onLevel(m / 128); }, 70);
  const done = new Promise(ok => { r.onstop = ok; }); r.start(); await new Promise(ok => setTimeout(ok, ms)); r.stop(); await done; clearInterval(lv); src.disconnect();
  const raw = await new Blob(parts, { type: r.mimeType }).arrayBuffer(), b = await new Promise((ok, no) => { const q = E.ac.decodeAudioData(raw, ok, no); if (q && q.catch) q.catch(no); });
  const x = b.getChannelData(0), k = b.sampleRate / 16000, n = Math.min(Math.floor(x.length / k), 16000 * 7), o = new Float32Array(n); let peak = .02;
  for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = Math.floor(i * k); j < Math.min(x.length, Math.floor((i + 1) * k) || 1); j++) { s += x[j]; c++; } o[i] = c ? s / c : 0; peak = Math.max(peak, Math.abs(o[i])); }
  const g = Math.min(12, .85 / peak), u = new Uint8Array(n); for (let i = 0; i < n; i++) { const v = Math.max(-1, Math.min(1, o[i] * g)); u[i] = Math.round((Math.sign(v) * Math.log(1 + 255 * Math.abs(v)) / Math.log(256) + 1) * 127.5); }
  let s = ''; for (let i = 0; i < n; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return { d: btoa(s), loud: peak > .03 };
}
// used by both sides to hear a recording again
function unpack(ac, d) { const s = atob(d), b = ac.createBuffer(1, Math.max(1, s.length), 16000), x = b.getChannelData(0); for (let i = 0; i < s.length; i++) { const v = s.charCodeAt(i) / 127.5 - 1; x[i] = Math.sign(v) * (Math.pow(256, Math.abs(v)) - 1) / 255; } return b; }
function hear(d) { if (!E.ac) return; stop1(); const h = node(unpack(E.ac, d)); h.n.start(); E.one = h; }
window.Ear = { start, load, follow, play, stop: stop1, tick, hold, micOn, micOff, record, unpack, hear, get at() { const c = E.cur; return c && c.h ? c.h.from + (E.ac.currentTime - c.h.at) - Math.min(.35, E.ac.outputLatency || 0) : null; }, get on() { return !!E.ac && E.ac.state === 'running'; }, get time() { return E.ac ? E.ac.currentTime : 0; } };
})();
