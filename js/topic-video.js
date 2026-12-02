/* Themen-Video oben auf den Themenseiten (startet automatisch, ohne Ton) und
   Kunden-Videobewertungen. Ein Video pro Thema und Sprache.
   Solange kein Video eingetragen ist, bleibt der Platz unsichtbar.
   Neues Video: Datei nach /videos/ legen und unten den Pfad eintragen,
   z. B. kv: { ar: '/videos/kv-ar.mp4', de: '', en: '' }. */
(function () {
  var VIDEOS = {
    kv:       { ar: '', de: '', en: '' },
    vermoegen:{ ar: '', de: '', en: '' },
    rente:    { ar: '', de: '', en: '' },
    bu:       { ar: '', de: '', en: '' },
    kinder:   { ar: '', de: '', en: '' },
    zulagen:  { ar: '', de: '', en: '' }
  };
  /* Kunden-Videobewertungen (für alle Themenseiten), z. B.
     { src: '/videos/review-ali.mp4', name: 'Ali Z.' }. Leer = nur Text-Bewertungen. */
  var REVIEWS = [];
  var MAP = {
    'krankenversicherung': 'kv', 'health-insurance': 'kv',
    'vermoegensaufbau': 'vermoegen', 'investing': 'vermoegen',
    'altersvorsorge': 'rente', 'retirement-planning': 'rente',
    'berufsunfaehigkeit': 'bu', 'income-protection': 'bu',
    'kindervorsorge': 'kinder', 'child-savings': 'kinder',
    'staatliche-zulagen': 'zulagen', 'state-subsidies': 'zulagen'
  };
  var p = location.pathname, lang = /^\/ar\//.test(p) ? 'ar' : (/^\/en\//.test(p) ? 'en' : 'de');
  var rbox = document.getElementById('rvids');
  if (rbox && REVIEWS.length) {
    REVIEWS.forEach(function (r) {
      var fig = document.createElement('figure'), v = document.createElement('video');
      v.src = r.src + '#t=0.1'; v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.setAttribute('playsinline', '');
      fig.appendChild(v);
      if (r.name) { var c = document.createElement('figcaption'); c.textContent = r.name; c.dir = 'ltr'; fig.appendChild(c); }
      rbox.appendChild(fig);
    });
    rbox.hidden = false;
  }
  var box = document.getElementById('tvid');
  if (!box) return;
  var key = null;
  Object.keys(MAP).forEach(function (k) { if (p.indexOf('/' + k + '-heidelberg') !== -1) key = MAP[k]; });
  var v = key && VIDEOS[key];
  var src = v && (v[lang] || v.ar || v.en || v.de);
  if (!src) return;
  var el = document.createElement('video');
  el.src = src; el.controls = true; el.muted = true; el.autoplay = true; el.loop = true;
  el.playsInline = true; el.preload = 'auto';
  el.setAttribute('muted', ''); el.setAttribute('playsinline', ''); el.setAttribute('autoplay', '');
  box.appendChild(el); box.hidden = false;
  var pr = el.play && el.play(); if (pr && pr.catch) pr.catch(function () {});
})();
