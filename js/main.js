(() => {
'use strict';
const V = window.VERSION = '5.0.0';
document.getElementById('ver').textContent = 'v' + V;
const app = document.getElementById('app'), ls = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
window.Store = ls;
const Q = new URLSearchParams(location.search);
let lang = Q.get('lang') || ls.get('r4.lang') || ((navigator.language || '').toLowerCase().startsWith('pl') ? 'pl' : 'en'); if (!TEXT[lang]) lang = 'en';
function chooser() {
  document.body.className = 'choose'; document.documentElement.lang = lang;
  const touch = matchMedia('(pointer:coarse)').matches && Math.min(innerWidth, innerHeight) < 600, t = (k, ...a) => T(lang, k, ...a);
  app.innerHTML = `<main class="chooser"><img class="cbg" src="img/inn.webp" alt=""><div class="cbox"><h1>${t('all')}</h1><p class="ct">${t('all_tag')}</p>
  <div class="cb"><button data-m="${touch ? 'phone' : 'tv'}" class="tagbtn main"><b>${t(touch ? 'im_ph' : 'im_tv')}</b><span>${t(touch ? 'im_ph2' : 'im_tv2')}</span></button><button data-m="${touch ? 'tv' : 'phone'}" class="tagbtn"><b>${t(touch ? 'im_tv' : 'im_ph')}</b><span>${t(touch ? 'im_tv2' : 'im_ph2')}</span></button></div>
  <div class="cl" role="group" aria-label="${t('lang')}"><button data-l="en" aria-pressed="${lang === 'en'}">English</button><button data-l="pl" aria-pressed="${lang === 'pl'}">Polski</button></div></div></main>`;
  app.querySelector('.main').focus();
  app.onclick = e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.l) { lang = b.dataset.l; ls.set('r4.lang', lang); return chooser(); }
    app.onclick = null; if (b.dataset.m === 'tv') { Snd.start(); TV.boot(app, lang); } else Phone.boot(app, lang); };
}
// a TV page that is reloaded goes straight back to being the TV when there is a game to continue
function wasTv() { try { return sessionStorage.getItem('r4.tv') === '1' && !!ls.get('r4.save'); } catch { return false; } }
const m = /^#([A-Za-z]{4})$/.exec(location.hash);
if (m) Phone.boot(app, lang, m[1].toUpperCase());
else if (Q.has('tv') || wasTv()) TV.boot(app, lang);
else chooser();
})();
