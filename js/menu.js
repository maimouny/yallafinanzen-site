// Menü mit drei Strichen, fest oben rechts auf jeder Seite (auch beim Scrollen sichtbar).
// Seiten mit eigenem <details class="menu"> (Themenseiten) brauchen das Skript nicht.
(function () {
  if (document.querySelector('details.menu')) return;
  var M = {
    de: { label: 'Menü', home: ['Startseite', '/?lang=de'], topicsH: 'Themen',
      topics: [['Altersvorsorge', '/altersvorsorge-heidelberg/'], ['Krankenversicherung', '/krankenversicherung-heidelberg/'], ['Vermögensaufbau', '/vermoegensaufbau-heidelberg/'], ['Kindervorsorge', '/kindervorsorge-heidelberg/'], ['Berufsunfähigkeit', '/berufsunfaehigkeit-heidelberg/'], ['Zulagen vom Staat', '/staatliche-zulagen-heidelberg/']],
      more: [['So läuft die Beratung ab', '/beratung'], ['Was Kunden sagen', '/#bewertungen'], ['Unser Büro', '/buero/']],
      cta: ['Kostenlosen Termin vereinbaren', '/termin?lang=de'], call: 'Anrufen oder WhatsApp' },
    en: { label: 'Menu', home: ['Home', '/?lang=en'], topicsH: 'Topics',
      topics: [['Retirement planning', '/en/retirement-planning-heidelberg/'], ['Health insurance', '/en/health-insurance-heidelberg/'], ['Investing', '/en/investing-heidelberg/'], ['Saving for your child', '/en/child-savings-heidelberg/'], ['Income protection', '/en/income-protection-heidelberg/'], ['State subsidies', '/en/state-subsidies-heidelberg/']],
      more: [['How the consultation works', '/beratung?lang=en'], ['What clients say', '/?lang=en#bewertungen'], ['Our office', '/en/office/']],
      cta: ['Book a free appointment', '/termin?lang=en'], call: 'Call or WhatsApp' },
    ar: { label: 'القايمة', home: ['الرئيسية', '/?lang=ar'], topicsH: 'المواضيع',
      topics: [['تأمين المعاش', '/ar/retirement-planning-heidelberg/'], ['التأمين الصحي', '/ar/health-insurance-heidelberg/'], ['الاستثمار', '/ar/investing-heidelberg/'], ['مستقبل أطفالك', '/ar/child-savings-heidelberg/'], ['تأمين الدخل', '/ar/income-protection-heidelberg/'], ['فلوس من الدولة', '/ar/state-subsidies-heidelberg/']],
      more: [['الاستشارة ماشية إزاي', '/beratung?lang=ar'], ['العملاء بيقولوا إيه', '/?lang=ar#bewertungen'], ['مكتبنا', '/ar/office/']],
      cta: ['احجز ميعادك ببلاش', '/termin?lang=ar'], call: 'كلمنا أو ابعت واتساب' }
  };
  var css = '' +
    '.ylm-btn{position:fixed;top:7px;right:10px;z-index:9998;width:46px;height:46px;border:0;border-radius:12px;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.ylm-btn i{position:absolute;left:13px;right:13px;height:2.5px;border-radius:2px;background:#193329;transition:transform .2s,opacity .2s}' +
    '.ylm-btn i:nth-child(1){top:15px}.ylm-btn i:nth-child(2){top:22px}.ylm-btn i:nth-child(3){top:29px}' +
    '.ylm-open .ylm-btn i:nth-child(1){transform:translateY(7px) rotate(45deg)}.ylm-open .ylm-btn i:nth-child(2){opacity:0}.ylm-open .ylm-btn i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}' +
    '.ylm-shade{position:fixed;inset:0;background:rgba(25,51,41,.25);z-index:9996;display:none}' +
    '.ylm-panel{position:fixed;top:0;bottom:0;right:0;width:min(86vw,360px);background:#fff;color:#193329;z-index:9997;overflow-y:auto;padding:72px 24px 28px;box-shadow:-8px 0 30px rgba(0,0,0,.12);transform:translateX(105%);transition:transform .25s;box-sizing:border-box;font-family:Poppins,system-ui,sans-serif}' +
    '.ylm-open .ylm-btn i{background:#193329}.ylm-rtl .ylm-btn{right:auto;left:10px}.ylm-rtl .ylm-panel{right:auto;left:0;transform:translateX(-105%)}.ylm-open .ylm-shade{display:block}.ylm-open .ylm-panel{transform:none}' +
    '.ylm-panel[dir=rtl]{font-family:Tajawal,Poppins,system-ui,sans-serif;text-align:right}' +
    '.ylm-panel ul{list-style:none;margin:0 0 6px;padding:0}' +
    '.ylm-panel li a{display:block;padding:11px 0;color:#193329;text-decoration:none;font-weight:700;font-size:16px;border-bottom:1px solid #eeeeee}' +
    '.ylm-h{margin:18px 0 2px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#c63f2c;font-weight:800}' +
    '.ylm-panel[dir=rtl] .ylm-h{letter-spacing:0;font-size:14px}' +
    '.ylm-cta{display:block;text-align:center;margin-top:22px;padding:15px 16px;border-radius:999px;background:linear-gradient(180deg,#ff7a63,#f2614d);color:#fff!important;font-weight:700;text-decoration:none}' +
    '.ylm-call{display:block;margin-top:14px;color:#193329;opacity:.85;font-size:15px}' +
    '.ylm-bar{position:sticky;top:0;z-index:9990;height:60px;background:#fff;border-bottom:1px solid #ececec;box-shadow:0 2px 12px rgba(25,51,41,.06);display:flex;align-items:center;padding:0 20px;box-sizing:border-box}' +
    '.ylm-bar a{display:flex;align-items:center;gap:8px;color:#193329;text-decoration:none;font:800 16px/1 Poppins,system-ui,sans-serif;letter-spacing:.02em;text-transform:uppercase}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  if (!document.querySelector('[data-ylbar]')) {
    var bar = document.createElement('div'); bar.className = 'ylm-bar';
    bar.innerHTML = '<a href="/"><svg width="28" height="19" viewBox="0 0 30 20" aria-hidden="true"><path d="M3 13L8 6L13 13Z" fill="#2b5545"/><path d="M17 13L22 7L27 13Z" fill="#2b5545"/><path d="M8 13L15 2.5L22 13Z" fill="#193329"/><path d="M15 2.5L22 13H15Z" fill="#0f241c"/><rect x="1" y="13" width="28" height="2" fill="#111"/><rect x="1" y="15" width="28" height="2" fill="#dd0000"/><rect x="1" y="17" width="28" height="2" fill="#ffce00"/></svg>Yalla Finanzen</a>';
    document.body.insertBefore(bar, document.body.firstChild);
  }
  var root = document.createElement('div');
  root.innerHTML = '<button type="button" class="ylm-btn" aria-expanded="false"><i></i><i></i><i></i></button><div class="ylm-shade"></div><nav class="ylm-panel"></nav>';
  document.body.appendChild(root);
  var btn = root.querySelector('.ylm-btn'), panel = root.querySelector('.ylm-panel'), shade = root.querySelector('.ylm-shade');

  function lang() {
    var el = document.querySelector('#app [lang]') || document.documentElement;
    var l = (el.getAttribute('lang') || 'de').slice(0, 2);
    return M[l] ? l : 'de';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function li(x) { return '<li><a href="' + esc(x[1]) + '">' + esc(x[0]) + '</a></li>'; }
  function render() {
    var l = lang(), m = M[l];
    panel.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
    root.classList.toggle('ylm-rtl', l === 'ar');
    panel.setAttribute('aria-label', m.label);
    btn.setAttribute('aria-label', m.label);
    panel.innerHTML = '<ul>' + li(m.home) + '</ul><p class="ylm-h">' + esc(m.topicsH) + '</p><ul>' + m.topics.map(li).join('') + '</ul><ul style="margin-top:14px">' + m.more.map(li).join('') + '</ul>' +
      '<a class="ylm-cta" href="' + m.cta[1] + '">' + esc(m.cta[0]) + '</a><a class="ylm-call" href="https://wa.me/491631549878" dir="auto">' + esc(m.call) + ': <bdi dir="ltr">0163 1549878</bdi></a>';
  }
  function toggle(open) {
    if (open) render();
    root.classList.toggle('ylm-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () { toggle(!root.classList.contains('ylm-open')); });
  shade.addEventListener('click', function () { toggle(false); });
  panel.addEventListener('click', function (e) { if (e.target.closest('a')) toggle(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') toggle(false); });
  document.addEventListener('click', function (e) { if (!root.contains(e.target)) setTimeout(render, 80); });
  render();
})();
