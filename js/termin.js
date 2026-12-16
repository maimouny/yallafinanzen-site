(function () {
  var T = {
    de: {
      title: 'Kostenlosen Termin vereinbaren | Yalla Finanzen',
      q1: 'Zu welchem Thema möchtest du dich beraten lassen?', q1sub: '100 % kostenlos und unverbindlich.', multi: 'Mehrfachauswahl möglich · mit „Weiter“ bestätigen',
      topics: [['kv', 'Private Krankenversicherung'], ['versicherungen', 'Wichtige Versicherungen (Haftpflicht & Co.)'], ['rente', 'Altersvorsorge'], ['vermoegen', 'Vermögensaufbau & ETF'], ['kinder', 'Kindervorsorge'], ['zulagen', 'Zulagen vom Staat'], ['bu', 'Berufsunfähigkeit & Einkommensschutz'], ['immobilien', 'Immobilie bar kaufen & vermieten']],
      q2: 'Wie ist dein beruflicher Status?', jobs: ['Angestellte/r', 'Beamte/r', 'Selbstständige/r', 'Student/in', 'Auszubildende/r'],
      q3: 'Wie heißt du?', first: 'Vorname', last: 'Nachname',
      q4: 'Wie erreichen wir dich?', q4sub: 'Wir nutzen deine Angaben nur, um dich für die Beratung zu kontaktieren. Garantiert kein Spam.',
      email: 'Deine E-Mail-Adresse', phone: 'Deine Telefonnummer',
      consent: 'Ich willige ein, dass Yalla Finanzen (Linda Polatschek und Karim Adel) mich telefonisch, per WhatsApp oder per E-Mail kontaktiert, um meinen kostenlosen Termin zu vereinbaren. Ich kann das jederzeit widerrufen. Mehr in der', priv: 'Datenschutzerklärung.',
      back: 'Zurück', next: 'Weiter', submit: 'Kostenlosen Termin anfragen',
      e1: 'Bitte wähle mindestens ein Thema.', e2: 'Bitte wähle deinen beruflichen Status.', e3: 'Bitte Vor- und Nachnamen angeben.', eMail: 'Bitte gib eine gültige E-Mail-Adresse ein.', ePhone: 'Bitte gib eine gültige Telefonnummer ein.', eConsent: 'Bitte bestätige die Einwilligung.',
      thanks: 'Danke, {n}! Wir melden uns innerhalb von 24 Stunden.', doneSub: 'Du willst nicht warten? Dann such dir direkt einen Termin aus oder schreib uns auf WhatsApp.', cal: 'Direkt kostenlosen Termin wählen', wa: 'Auf WhatsApp schreiben', home: '/?lang=de',
      introSub: 'Ich erkläre dir in einem kurzen Video, worauf es ankommt.', introBtn: 'Kostenlosen Termin vereinbaren', offer: 'Dein Finanz-Plan in 30 Minuten – kostenlos', promiseH: 'Unser Versprechen:', promise: "Im ersten Gespräch unterschreibst du nichts. Hat es dir nichts gebracht? Ein Wort, und wir melden uns nie wieder.", introHint: '100 % kostenlos · dauert nur 1 Minute', soon: 'Video folgt in Kürze'
    },
    en: {
      title: 'Book a free appointment | Yalla Finanzen',
      q1: 'Which topic would you like advice on?', q1sub: '100% free, no obligation.', multi: 'You can pick more than one · confirm with "Next"',
      topics: [['kv', 'Private health insurance'], ['versicherungen', 'Key insurance (liability & more)'], ['rente', 'Retirement planning'], ['vermoegen', 'Investing & ETFs'], ['kinder', 'Saving for your child'], ['zulagen', 'State subsidies'], ['bu', 'Income protection'], ['immobilien', 'Buying property in cash to rent out']],
      q2: 'What is your job status?', jobs: ['Employee', 'Civil servant', 'Self-employed', 'Student', 'Apprentice'],
      q3: 'What is your name?', first: 'First name', last: 'Last name',
      q4: 'How can we reach you?', q4sub: 'We only use your details to contact you about your consultation. No spam, guaranteed.',
      email: 'Your email address', phone: 'Your phone number',
      consent: 'I agree that Yalla Finanzen (Linda Polatschek and Karim Adel) may contact me by phone, WhatsApp or email to arrange my free appointment. I can withdraw this at any time. More in the', priv: 'privacy policy.',
      back: 'Back', next: 'Next', submit: 'Request a free appointment',
      e1: 'Please pick at least one topic.', e2: 'Please pick your job status.', e3: 'Please enter your first and last name.', eMail: 'Please enter a valid email address.', ePhone: 'Please enter a valid phone number.', eConsent: 'Please confirm your consent.',
      thanks: 'Thank you, {n}! We will get back to you within 24 hours.', doneSub: "Don't want to wait? Pick a time right away or message us on WhatsApp.", cal: 'Pick a free appointment now', wa: 'Message us on WhatsApp', home: '/?lang=en',
      introSub: 'In this short video I explain what really matters.', introBtn: 'Book a free appointment', offer: 'Your financial plan in 30 minutes – free', promiseH: 'Our promise:', promise: "You sign nothing in the first call. Didn't help you? One word and we'll never contact you again.", introHint: '100% free · takes just 1 minute', soon: 'Video coming soon'
    },
    ar: {
      title: 'احجز ميعادك ببلاش | YallaFinanzen',
      q1: 'عاوز استشارة في أنهي موضوع؟', q1sub: 'ببلاش 100 % ومن غير أي التزام.', multi: 'تقدر تختار أكتر من حاجة · وبعدين دوس "التالي"',
      topics: [['kv', 'التأمين الصحي الخاص'], ['versicherungen', 'أهم التأمينات (المسؤولية الشخصية وغيرها)'], ['rente', 'تأمين المعاش'], ['vermoegen', 'الاستثمار والـ ETF'], ['kinder', 'استثمار لمستقبل أطفالك'], ['zulagen', 'فلوس من الدولة'], ['bu', 'تأمين الدخل'], ['immobilien', 'تشتري شقة كاش وتأجّرها']],
      q2: 'إنت شغال إيه؟', jobs: ['موظف', 'موظف حكومي (Beamter)', 'شغال حر', 'طالب', 'بتتعلم مهنة (Ausbildung)'],
      q3: 'اسمك إيه؟', first: 'الاسم الأول', last: 'اسم العيلة',
      q4: 'نوصلك إزاي؟', q4sub: 'بنستخدم بياناتك بس عشان نكلمك عن الاستشارة. من غير أي سبام.',
      email: 'الإيميل بتاعك', phone: 'رقم تليفونك',
      consent: 'موافق إن YallaFinanzen (ليندا بولاتشيك وكريم عادل) يكلموني في التليفون أو واتساب أو الإيميل عشان نحدد ميعادي المجاني. أقدر ألغي الموافقة دي في أي وقت. أكتر في', priv: 'سياسة الخصوصية.',
      back: 'رجوع', next: 'التالي', submit: 'اطلب ميعادك ببلاش',
      e1: 'اختار موضوع واحد على الأقل.', e2: 'اختار إنت شغال إيه.', e3: 'اكتب اسمك الأول واسم العيلة.', eMail: 'اكتب إيميل صح.', ePhone: 'اكتب رقم تليفون صح.', eConsent: 'لازم توافق الأول.',
      thanks: 'شكرًا يا {n}! هنكلمك خلال 24 ساعة.', doneSub: 'مش عاوز تستنى؟ اختار ميعادك على طول أو ابعتلنا واتساب.', cal: 'اختار ميعادك ببلاش دلوقتي', wa: 'ابعتلنا واتساب', home: '/?lang=ar',
      introSub: 'بشرحلك في فيديو قصير إيه أهم حاجة.', introBtn: 'احجز ميعادك ببلاش', offer: 'خطتك المالية في 30 دقيقة – ببلاش', promiseH: 'وعدنا ليك:', promise: "في أول مكالمة مش هتمضي على أي حاجة. ولو محستش إنها فادتك، قول كلمة واحدة ومش هنكلمك تاني خالص.", introHint: 'ببلاش 100 % · بياخد دقيقة واحدة بس', soon: 'الفيديو جاي قريب'
    }
  };
  // Themen-Videos: Pfad pro Sprache eintragen, z. B. bu: { ar: '/videos/bu-ar.mp4', de: '', en: '' }. Fehlt eine Sprache, kommt ar, dann en, dann de.
  // Freie Termine diese Woche (gleiche Zahl wie WEEK_SLOTS in index.html)
  var WEEK_SLOTS = 6;
  var TOPIC_VIDEOS = { bu: {}, kv: {}, rente: {}, vermoegen: {}, kinder: {}, zulagen: {}, immobilien: {} };
  var CC = [['🇩🇪','+49'],['🇦🇹','+43'],['🇨🇭','+41'],['🇪🇬','+20'],['🇲🇦','+212'],['🇩🇿','+213'],['🇹🇳','+216'],['🇸🇾','+963'],['🇯🇴','+962'],['🇱🇧','+961'],['🇮🇶','+964'],['🇵🇸','+970'],['🇸🇦','+966'],['🇦🇪','+971'],['🇹🇷','+90'],['🇬🇧','+44'],['🇫🇷','+33'],['🇳🇱','+31'],['🇺🇸','+1']];
  var q = new URLSearchParams(location.search);
  var lang = (q.get('lang') || 'ar').toLowerCase(); // Standard: Arabisch
  if (!T[lang]) lang = 'ar';
  var t = T[lang], step = 1, topics = {}, job = null;
  var pre = { krankenkasse: 'kv', kv: 'kv', etf: 'vermoegen' }[q.get('thema')] || q.get('thema');
  if (pre && t.topics.some(function (x) { return x[0] === pre; })) topics[pre] = true;

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.className = 'lang-' + lang;
  document.title = t.title;
  document.querySelector('[data-home]').href = t.home;
  document.querySelectorAll('[data-l]').forEach(function (a) {
    var p = new URLSearchParams(location.search); p.set('lang', a.dataset.l); a.href = '?' + p.toString();
    if (a.dataset.l === lang) a.setAttribute('aria-current', 'true');
  });
  document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t[el.dataset.t]; });
  document.querySelectorAll('[data-slots]').forEach(function (el) { el.textContent = ({ de: 'Diese Woche noch %n Termine frei', ar: 'فاضل %n مواعيد بس الأسبوع ده', en: 'Only %n slots left this week' })[lang].replace('%n', WEEK_SLOTS); });
  document.querySelectorAll('[data-ph]').forEach(function (el) { el.placeholder = t[el.dataset.ph]; el.setAttribute('aria-label', t[el.dataset.ph]); });
  var sel = document.getElementById('cc');
  CC.forEach(function (c) { var o = document.createElement('option'); o.value = c[1]; o.textContent = c[0] + ' ' + c[1]; sel.appendChild(o); });

  var intro = !!(pre && topics[pre]);
  if (intro) {
    document.getElementById('introH').textContent = t.topics.filter(function (x) { return x[0] === pre; })[0][1];
    var vs = TOPIC_VIDEOS[pre] || {}, src = vs[lang] || vs.ar || vs.en || vs.de || '';
    var box = document.getElementById('vid');
    if (src) {
      // Kein Titelbild: erstes Bild aus dem Video, Play in der Mitte startet mit Ton
      box.innerHTML = '<video playsinline preload="auto"></video><button type="button" class="play" aria-label="Play"></button>';
      var v0 = box.firstChild; v0.src = src + '#t=0.1';
      box.lastChild.addEventListener('click', function () { v0.controls = true; box.classList.add('playing'); v0.play(); });
      v0.addEventListener('play', function () { box.classList.add('playing'); v0.controls = true; });
    }
    else { box.innerHTML = '<span class="play" aria-hidden="true"></span><span class="soon"></span>'; box.lastChild.textContent = t.soon; }
    document.getElementById('introGo').addEventListener('click', function () { var v = box.querySelector('video'); if (v) v.pause(); go(1); });
  }

  function letter(i) { return String.fromCharCode(65 + i); }
  function optBtn(label, i, pressed, onClick) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'opt';
    b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    b.innerHTML = '<b>' + letter(i) + '</b><span></span>'; b.lastChild.textContent = label;
    b.addEventListener('click', onClick); return b;
  }
  var tWrap = document.getElementById('topics');
  t.topics.forEach(function (x, i) {
    tWrap.appendChild(optBtn(x[1], i, topics[x[0]], function () {
      topics[x[0]] = !topics[x[0]]; this.setAttribute('aria-pressed', topics[x[0]] ? 'true' : 'false'); err('');
    }));
  });
  var jWrap = document.getElementById('jobs');
  t.jobs.forEach(function (x, i) {
    jWrap.appendChild(optBtn(x, i, false, function () {
      job = i; jWrap.querySelectorAll('.opt').forEach(function (o, k) { o.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      err(''); setTimeout(function () { go(3); }, 180);
    }));
  });

  var errEl = document.getElementById('err'), next = document.getElementById('next'), back = document.getElementById('back');
  function err(m) { errEl.textContent = m || ''; }
  function go(n) {
    step = n; err('');
    document.querySelectorAll('.fn-step').forEach(function (s) { s.classList.toggle('on', +s.dataset.step === n); });
    document.getElementById('bar').style.width = Math.min(n, 4) * 25 + '%';
    document.querySelector('.fn-bar').style.display = n === 0 ? 'none' : '';
    back.style.visibility = (n === 1 && !intro) ? 'hidden' : 'visible';
    next.textContent = n === 4 ? t.submit : t.next;
    document.getElementById('nav').style.display = (n === 5 || n === 0) ? 'none' : 'flex';
    window.scrollTo(0, 0);
    var f = document.querySelector('.fn-step.on input'); if (f && n > 2) setTimeout(function () { f.focus(); }, 50);
  }
  function chosenTopics() { return t.topics.filter(function (x) { return topics[x[0]]; }); }
  back.addEventListener('click', function () { if (next.disabled) return; if (step > 1 || (step === 1 && intro)) go(step - 1); });
  next.addEventListener('click', async function () {
    if (step === 1) { if (!chosenTopics().length) return err(t.e1); return go(2); }
    if (step === 2) { if (job === null) return err(t.e2); return go(3); }
    var first = document.getElementById('first').value.trim(), last = document.getElementById('last').value.trim();
    if (step === 3) { if (first.length < 2 || last.length < 2) return err(t.e3); return go(4); }
    var email = document.getElementById('email').value.trim();
    var phone = document.getElementById('phone').value.replace(/[^\d]/g, '').replace(/^0+/, '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return err(t.eMail);
    if (phone.length < 6) return err(t.ePhone);
    if (!document.getElementById('consent').checked) return err(t.eConsent);
    var data = {
      'form-name': 'termin', name: first + ' ' + last, telefon: sel.value + phone, email: email,
      thema: chosenTopics().map(function (x) { return T.de.topics.filter(function (d) { return d[0] === x[0]; })[0][1]; }).join(', '),
      beruf: T.de.jobs[job], sprache: lang, einwilligung: t.consent + ' ' + t.priv,
      datenschutz_stand: '2026-11', zeit: new Date().toISOString()
    };
    var cal = document.getElementById('cal');
    cal.href = 'https://calendly.com/karimelmaimouny/30-60mins';
    document.getElementById('thanks').textContent = t.thanks.replace('{n}', first);
    if (await window.ylSubmit(next, () => window.ylPostLead(data))) go(5);
  });
  ['first', 'last', 'email', 'phone'].forEach(function (id) {
    document.getElementById(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); next.click(); } });
  });
  go(intro ? 0 : 1);
  document.documentElement.classList.remove('yl-pre');
})();
