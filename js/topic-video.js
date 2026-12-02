/* Themen-Video oben auf den Ratgeber-Seiten. Ein Video pro Thema und Sprache.
   Solange kein Video eingetragen ist, bleibt der Platz unsichtbar.
   Neues Video: Datei nach /videos/ legen und unten den Pfad eintragen. */
(function () {
  var VIDEOS = {
    kv:       { ar: '', de: '', en: '' },
    vermoegen:{ ar: '', de: '', en: '' },
    rente:    { ar: '', de: '', en: '' },
    bu:       { ar: '', de: '', en: '' },
    kinder:   { ar: '', de: '', en: '' },
    zulagen:  { ar: '', de: '', en: '' }
  };
  var MAP = {
    'krankenversicherung': 'kv', 'health-insurance': 'kv',
    'vermoegensaufbau': 'vermoegen', 'investing': 'vermoegen',
    'altersvorsorge': 'rente', 'retirement-planning': 'rente',
    'berufsunfaehigkeit': 'bu', 'income-protection': 'bu',
    'kindervorsorge': 'kinder', 'child-savings': 'kinder',
    'staatliche-zulagen': 'zulagen', 'state-subsidies': 'zulagen'
  };
  var box = document.getElementById('tvid');
  if (!box) return;
  var p = location.pathname, lang = /^\/ar\//.test(p) ? 'ar' : (/^\/en\//.test(p) ? 'en' : 'de');
  var key = null;
  Object.keys(MAP).forEach(function (k) { if (p.indexOf('/' + k + '-heidelberg') !== -1) key = MAP[k]; });
  var v = key && VIDEOS[key];
  var src = v && (v[lang] || v.ar || v.en || v.de);
  if (!src) return;
  var el = document.createElement('video');
  el.src = src + '#t=0.1'; el.controls = true; el.playsInline = true; el.preload = 'metadata';
  el.setAttribute('playsinline', '');
  el.style.cssText = 'display:block;width:100%;max-height:70vh;border-radius:16px;background:#193329;margin:18px 0 6px';
  box.appendChild(el); box.hidden = false;
})();
