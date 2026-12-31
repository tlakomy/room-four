// Room Four live link. The TV opens a room with a 4-letter code; phones connect to it.
//  1. Direct: browser to browser (WebRTC, introduced by the public PeerJS service).
//  2. Relay: if a phone has no direct link after a few seconds it also tries a public MQTT relay.
//     Relay messages are encrypted between the phone and the TV (ECDH + AES-GCM).
// Test switches: ?net=local (tabs of one browser), ?peer=host:port, ?mqtt=ws://host:port
(() => {
'use strict';
const Q = new URLSearchParams(location.search);
const LOCAL = Q.get('net') === 'local';
const PREFIX = 'roomfour-v1-';
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const mkCode = () => Array.from({ length: 4 }, () => LETTERS[Math.random() * LETTERS.length | 0]).join('');
const J = JSON.stringify, noop = () => {};
const ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }, { urls: 'stun:stun.cloudflare.com:3478' }] };
function mkPeer(id) {
  const o = { debug: 0, config: ICE }, p = Q.get('peer');
  if (p) { const [h, port] = p.split(':'); Object.assign(o, { host: h, port: +port, path: '/', secure: false, config: { iceServers: [] } }); }
  return id ? new window.Peer(id, o) : new window.Peer(o);
}

/* ---------- a tiny MQTT 3.1.1 client (QoS 0 is all we need) ---------- */
const enc = new TextEncoder(), dec = new TextDecoder();
const BROKERS = Q.get('mqtt') ? [Q.get('mqtt')] : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
function mqtt(url, topic, onMsg, onUp) {
  let ws, ping, dead = false, up = false, wait = 2000;
  const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const pkt = (type, body) => { const len = []; let n = body.length; do { let d = n % 128; n = n / 128 | 0; if (n) d |= 128; len.push(d); } while (n); return new Uint8Array([type, ...len, ...body]); };
  function open() {
    if (dead) return;
    try { ws = new WebSocket(url, 'mqtt'); } catch { return; }
    ws.binaryType = 'arraybuffer';
    let buf = new Uint8Array(0);
    ws.onopen = () => ws.send(pkt(0x10, [...str('MQTT'), 4, 2, 0, 50, ...str('r4-' + Math.random().toString(36).slice(2, 12))]));
    ws.onmessage = e => {
      const add = new Uint8Array(e.data), b = new Uint8Array(buf.length + add.length); b.set(buf); b.set(add, buf.length); buf = b;
      for (;;) {
        if (buf.length < 2) return;
        let len = 0, mul = 1, i = 1, d;
        do { if (i >= buf.length) return; d = buf[i++]; len += (d & 127) * mul; mul *= 128; } while (d & 128);
        if (buf.length < i + len) return;
        const type = buf[0] >> 4, body = buf.slice(i, i + len); buf = buf.slice(i + len);
        if (type === 2) { if (body[1] !== 0) { ws.close(); return; } ws.send(pkt(0x82, [0, 1, ...str(topic), 0])); }
        else if (type === 9) { up = true; wait = 2000; onUp && onUp(); clearInterval(ping); ping = setInterval(() => { try { ws.send(new Uint8Array([0xC0, 0])); } catch {} }, 25000); }
        else if (type === 3) { const tl = body[0] << 8 | body[1]; try { onMsg(dec.decode(body.slice(2 + tl))); } catch {} }
      }
    };
    ws.onclose = () => { up = false; clearInterval(ping); if (!dead) { setTimeout(open, wait); wait = Math.min(wait * 2, 30000); } };
    ws.onerror = noop;
  }
  open();
  return { get up() { return up; }, pub(t, s) { if (up && ws.readyState === 1) { try { ws.send(pkt(0x30, [...str(t), ...enc.encode(s)])); return true; } catch {} } return false; }, close() { dead = true; clearInterval(ping); try { ws.close(); } catch {} } };
}
const canCrypt = !!(window.crypto && crypto.subtle && window.WebSocket);
const b64 = u => { let s = ''; for (const x of new Uint8Array(u)) s += String.fromCharCode(x); return btoa(s); };
const un64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const genKeys = () => crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveKey']);
const pubOf = async k => b64(await crypto.subtle.exportKey('raw', k.publicKey));
const derive = async (k, pub) => crypto.subtle.deriveKey({ name: 'ECDH', public: await crypto.subtle.importKey('raw', un64(pub), { name: 'ECDH', namedCurve: 'P-256' }, false, []) }, k.privateKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
const seal = async (key, o) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return { i: b64(iv), d: b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(J(o)))) }; };
const unseal = async (key, m) => JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un64(m.i) }, key, un64(m.d))));

/* ---------- TV ---------- */
// cb.act(id, action), cb.live(id, data), cb.join(id), cb.change()
function host(keepCode, cb) {
  const H = { code: keepCode || mkCode(), st: 'wait', map: new Map() };
  const get = id => { let c = H.map.get(id); if (!c) { c = { id, last: 0, seen: 0, send: noop, state: null }; H.map.set(id, c); } return c; };
  function recv(m, via, send) {
    if (!m || typeof m !== 'object' || m.t !== 'h' || typeof m.id !== 'string' || !m.id) return;
    const id = m.id.slice(0, 24), c = get(id), fresh = Date.now() - c.seen > 8000;
    c.seen = Date.now(); if (typeof m.c === 'number') { c.echo = m.c; c.eat = c.seen; }
    if (via === 'p2p' || c.via !== 'p2p' || Date.now() - (c.direct || 0) > 5000) { c.send = send; c.via = via; }
    if (via === 'p2p') c.direct = Date.now();
    if (fresh) cb.join(id);
    for (const a of Array.isArray(m.a) ? m.a.slice(0, 60) : []) if (a && a.n > c.last) { c.last = a.n; cb.act(id, a); }
    if (m.l && typeof m.l === 'object' && !(m.ln < c.ln)) { c.ln = m.ln; cb.live(id, m.l); }
    if ((m.a && m.a.length) || fresh || m.q) flush(c);
  }
  function flush(c) { if (c.state) { const w = Date.now(); c.send({ t: 's', g: c.state, ack: c.last, e: c.echo, w, d: w - (c.eat || w) }); } }
  if (LOCAL) {
    const bc = new BroadcastChannel('roomfour');
    bc.onmessage = e => { const m = e.data; if (m.to === 'tv' && m.code === H.code) recv(m.m, 'p2p', s => bc.postMessage({ to: m.m.id, m: JSON.parse(J(s)) })); };
    setTimeout(() => { H.st = 'on'; cb.change(); }, 50);
  } else {
    let relays = [];
    const relay = async () => {
      if (!canCrypt) return;
      const keys = await genKeys(), pub = await pubOf(keys), ks = new Map(), code = H.code;
      relays.forEach(r => r.close());
      relays = BROKERS.map(u => { const q = mqtt(u, 'roomfour/v1/' + code + '/tv', async s => {
        const m = JSON.parse(s), id = String(m.id || '').slice(0, 24); if (!id) return;
        if (m.pub) { ks.set(id, await derive(keys, m.pub)); q.pub('roomfour/v1/' + code + '/p/' + id, J({ pub })); return; }
        const key = ks.get(id); if (!key) { q.pub('roomfour/v1/' + code + '/p/' + id, J({ again: 1 })); return; }
        const o = await unseal(key, m); if (o.id !== id) return;
        recv(o, 'relay', async st => q.pub('roomfour/v1/' + code + '/p/' + id, J(await seal(key, st))));
      }, () => { if (H.st !== 'on') { H.st = 'on'; cb.change(); } }); return q; });
    };
    const open = () => {
      H.st = 'wait'; let peer;
      try { peer = mkPeer(PREFIX + H.code); } catch { H.st = 'off'; cb.change(); return; }
      peer.on('open', () => { H.st = 'on'; cb.change(); });
      peer.on('connection', conn => { conn.on('data', m => recv(m, 'p2p', s => { if (conn.open) { try { conn.send(s); } catch {} } })); conn.on('error', noop); });
      peer.on('disconnected', () => { setTimeout(() => { try { if (!peer.destroyed) peer.reconnect(); } catch {} }, 2000); });
      peer.on('error', e => {
        const type = e && e.type;
        if (type === 'unavailable-id') { try { peer.destroy(); } catch {}
          // A reload can find its own old room still registered for a little while: wait for it instead of changing the code.
          if (keepCode && (H.tries = (H.tries || 0) + 1) < 12) setTimeout(open, 5000); else { H.code = mkCode(); relay(); open(); } cb.change(); }
        else if (/network|server-error|socket|browser-incompatible/.test(type)) { if (!relays.some(r => r.up)) { H.st = 'off'; cb.change(); } setTimeout(() => { try { if (peer.destroyed) open(); else if (peer.disconnected) peer.reconnect(); } catch {} }, 4000); }
      });
    };
    if (window.Peer && window.RTCPeerConnection) open(); else H.st = 'off';
    relay();
  }
  setInterval(() => { for (const c of H.map.values()) if (Date.now() - c.seen < 20000) flush(c); }, 2000);
  return { get code() { return H.code; }, status: () => H.st, push(fn) { for (const c of H.map.values()) { c.state = fn(c.id); flush(c); } }, on: id => { const c = H.map.get(id); return !!c && Date.now() - c.seen < 8000; }, via: id => (H.map.get(id) || {}).via };
}

/* ---------- phone ---------- */
// cb.state(g), cb.change()
function join(code, id, cb) {
  const C = { st: 'wait', q: [], n: 0, l: null, ln: 0, seen: 0, dirty: false, direct: 0 }, outs = {}, t0 = Date.now(); let gone = false;
  const pack = () => ({ t: 'h', id, a: C.q.slice(0, 40), l: C.l, ln: C.ln, c: Date.now() });
  // the difference between the TV's clock and this one, from the quickest answers of the last minute
  const clock = []; let off = 0;
  function tick(m) { const now = Date.now(), rtt = now - m.e - (m.d || 0); if (!(rtt >= 0 && rtt < 5000)) return; clock.push({ at: now, rtt, off: m.w + rtt / 2 - now }); while (clock.length > 40 || (clock.length > 1 && now - clock[0].at > 60000)) clock.shift(); off = clock.reduce((b, x) => (x.rtt < b.rtt ? x : b)).off; }
  const best = () => (Date.now() - C.direct < 5000 && outs.p2p) || outs.relay || outs.p2p;
  function got(m, via) {
    if (!m || m.t !== 's') return;
    C.seen = Date.now(); if (via === 'p2p') C.direct = Date.now(); if (typeof m.e === 'number' && typeof m.w === 'number') tick(m);
    if (m.ack) C.q = C.q.filter(a => a.n > m.ack);
    if (C.st !== 'on') { C.st = 'on'; cb.change(); }
    cb.state(m.g);
  }
  const push = () => { const f = best(); if (f) f(pack()); };
  if (LOCAL) {
    const bc = new BroadcastChannel('roomfour'); bc.onmessage = e => { if (e.data.to === id) got(e.data.m, 'p2p'); };
    outs.p2p = m => bc.postMessage({ to: 'tv', code, m: JSON.parse(J(m)) });
  } else {
    let peer, conn, timer, relays = [], relayOn = false;
    const again = ms => { clearTimeout(timer); if (!gone) timer = setTimeout(boot, ms); };
    function boot() {
      if (gone || Date.now() - C.direct < 6000) return;
      try { peer && peer.destroy(); } catch {}
      try { peer = mkPeer(); } catch { return again(5000); }
      const mine = peer;
      peer.on('open', () => { if (mine !== peer) return; conn = peer.connect(PREFIX + code, { reliable: true }); const cn = conn;
        cn.on('open', () => { outs.p2p = m => { if (cn.open) { try { cn.send(m); } catch {} } }; outs.p2p({ ...pack(), q: 1 }); });
        cn.on('data', m => got(m, 'p2p')); cn.on('close', () => { if (cn === conn) again(1500); }); cn.on('error', noop); again(14000); });
      peer.on('error', e => { if (mine !== peer) return; if (e && e.type === 'peer-unavailable' && C.st !== 'on') { C.st = 'nocode'; cb.change(); } again(4000); });
    }
    if (window.Peer && window.RTCPeerConnection) boot();
    async function relay() {
      if (relayOn || !canCrypt) return; relayOn = true;
      const keys = await genKeys(), pub = await pubOf(keys), T = 'roomfour/v1/' + code;
      relays = BROKERS.map(u => { let key = null, hello; const q = mqtt(u, T + '/p/' + id, async s => {
        const m = JSON.parse(s);
        if (m.pub) { key = await derive(keys, m.pub); outs.relay = async o => { if (key) { try { q.pub(T + '/tv', J({ id, ...(await seal(key, o)) })); } catch {} } }; outs.relay({ ...pack(), q: 1 }); return; }
        if (m.again) { key = null; return; }
        if (key) got(await unseal(key, m), 'relay');
      }, () => { clearInterval(hello); const hi = () => { if (!key) q.pub(T + '/tv', J({ id, pub })); }; hi(); hello = setInterval(hi, 2500); }); return q; });
    }
    setInterval(() => { if (!gone && Date.now() - C.direct > 7000 && Date.now() - t0 > 6000) { relay(); if (Date.now() - C.direct > 20000 && !timer) again(500); } }, 1000);
    C.close = () => { gone = true; clearTimeout(timer); try { peer.destroy(); } catch {} relays.forEach(r => r.close()); };
  }
  const beat = setInterval(() => { if (gone) return; if (C.st === 'on' && Date.now() - C.seen > 9000) { C.st = 'wait'; cb.change(); } push(); }, 1500);
  let lt = 0, lp = 0; if (LOCAL) setTimeout(push, 60);
  return {
    status: () => C.st, waited: () => Date.now() - t0, tvNow: () => Date.now() + off, synced: () => clock.length, ask() { const f = best(); if (f) f({ ...pack(), q: 1 }); },
    act(a) { a.n = C.n = Math.max(C.n + 1, Date.now()); C.q.push(a); push(); },
    live(l) { C.l = l; C.ln++; const gap = Date.now() - C.direct < 5000 ? 45 : 110; clearTimeout(lt); const w = Math.max(0, lp + gap - Date.now()); lt = setTimeout(() => { lp = Date.now(); push(); }, w); },
    leave() { gone = true; clearInterval(beat); C.close && C.close(); }
  };
}
window.Net = { host, join, mkCode };
})();
