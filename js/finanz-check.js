var TOPICS = ['krankenkasse', 'vermoegen', 'rente', 'bu', 'immobilien'];
// Videos: Datei in den Ordner videos/ legen und hier den Namen eintragen, z. B. 'videos/krankenkasse.mp4'.
// Pro Thema und Sprache möglich: { de: '...', ar: '...', en: '...' } oder ein Name für alle Sprachen.
var VIDEOS = {
  allgemein: '', // ganzheitliches Video, läuft immer oben auf dieser Seite
  krankenkasse: '', vermoegen: '', rente: '', bu: '', immobilien: '',
  reviews: ['', '', '', '']
};
// Fotos für die Galerie: Datei in img/ legen und Namen eintragen, z. B. 'img/team-1.jpg'. Leere Plätze werden ausgeblendet.
var PHOTOS = ['', '', '', ''];
var CAL = 'https://calendly.com/karimelmaimouny/30-60mins';
var T = {
de: {
  topicName: { krankenkasse: 'Krankenversicherung', vermoegen: 'Vermögensaufbau', rente: 'Rente', bu: 'Einkommenssicherung', immobilien: 'Immobilien' },
  top: 'Kostenloser Finanz-Check · Arabisch · Deutsch · Englisch · Jetzt Termine frei',
  h1: 'In Deutschland:',
  h2: {
    allgemein: "Bring deine Finanzen in Deutschland in Ordnung, Schritt für Schritt.",
    krankenkasse: 'Zahl nicht länger zu viel für deine Krankenversicherung.',
    vermoegen: 'Lass dein Geld für dich arbeiten statt auf dem Konto.',
    rente: 'Kenne deine Rentenlücke, bevor es zu spät ist.',
    bu: 'Sichere dein Einkommen ab, bevor du es brauchst.',
    immobilien: 'Komm Schritt für Schritt zur eigenen Wohnung.'
  },
  videoPh: 'Video von Karim folgt',
  cta: 'Kostenlosen Termin sichern',
  rating: '4,9 Google-Bewertung',
  meta: '1.000+ Beratungsgespräche · 3 Sprachen',
  intro: 'Du hast in Deutschland viel erreicht: Studium, Anerkennung, ein gutes Gehalt. Aber das deutsche Finanzsystem hat dir niemand erklärt. In 30 Minuten gehen wir mit dir Krankenversicherung, Vermögensaufbau, Rente und Absicherung durch, auf Arabisch, Deutsch oder Englisch.',
  pH: 'Du verdienst gut. Aber dein Geld hat keinen Plan. Das ist das Problem.',
  pLead: 'Typische Anzeichen:',
  symptoms: [
    'Dein Gehalt kommt jeden Monat, aber am Jahresende ist kaum etwas übrig.',
    'Dein Erspartes liegt auf dem Girokonto und verliert jedes Jahr an Wert.',
    'Du weißt nicht, ob du in der gesetzlichen oder privaten Krankenversicherung besser aufgehoben bist.',
    'Deine Renteninformation liegt ungeöffnet in der Schublade.',
    'Du hast Verträge, die dir jemand verkauft hat, und weißt nicht genau, wofür.',
    'Du bist nicht nachlässig. Dir hat nur nie jemand das System erklärt.'
  ],
  sEyebrow: 'Die 4 Säulen',
  sH: 'Deine Finanzen stehen auf vier Säulen.',
  sLead: 'Wir gehen alle vier mit dir durch und sagen dir, welche du zuerst angehen solltest.',
  vcap: 'Kundenvideo folgt',
  pillars: [
    ['Deine Krankenversicherung', 'Du zahlst jeden Monat einen hohen Beitrag, hast aber nie verglichen, ob gesetzlich oder privat für dich und deine Familie besser passt. Und diese Entscheidung lässt sich später oft nicht mehr rückgängig machen.'],
    ['Dein Vermögensaufbau', 'Dein Erspartes liegt auf dem Konto oder in Verträgen, die du nicht verstehst. Die Inflation nimmt dir jedes Jahr ein Stück davon weg.'],
    ['Deine Rente', 'Die gesetzliche Rente ersetzt nur einen Teil deines Gehalts. Als Expat fehlen dir zusätzlich Beitragsjahre. Wie groß deine Lücke ist, weißt du nicht.'],
    ['Deine Absicherung', 'Dein Einkommen ist dein wichtigstes Vermögen. Wenn du krank wirst und nicht mehr arbeiten kannst, zahlt der Staat nur wenig. Bist du dafür abgesichert?']
  ],
  cH: 'Was die 30 Minuten wirklich abdecken',
  covers: [
    'Wir schauen auf deine Finanzen wie ein Profi, damit dein Geld dorthin geht, wo es wirklich etwas bringt.',
    'Gesetzlich oder privat: Wir rechnen beides mit deinem Gehalt durch, heute und im Alter.',
    'Deine Rentenlücke in Euro, netto und mit Inflation gerechnet.',
    'Ob deine Arbeitskraft richtig abgesichert ist, mit einem klaren Ja oder Nein.',
    'Wie viel du monatlich investieren kannst und in welchem Rahmen.',
    'Welche deiner bestehenden Verträge sinnvoll sind und welche nicht.',
    'Am Ende bekommst du alles schriftlich als PDF und entscheidest in Ruhe.'
  ],
  photoPh: 'Foto folgt',
  statH: 'Über 1.000 Gespräche mit Menschen wie dir.',
  statText: 'Ärzte, Ingenieure und Lehrer, die sich in Deutschland ein neues Leben aufgebaut haben. Unser Team in Heidelberg betreut über 10 Mio. € Vermögen und spricht deine Sprache: Arabisch, Deutsch oder Englisch.',
  objQ: '„Ich habe keine Zeit dafür“',
  objH: '30 Minuten. Per Video. Auch am Wochenende.',
  objText: 'Du musst nirgendwo hinfahren und nichts vorbereiten. Wir beraten täglich von 10 bis 18 Uhr, auch samstags und sonntags, von überall in Deutschland oder persönlich in Heidelberg.',
  dH: 'Freie Termine in den nächsten Tagen',
  dLead: 'Wir beraten täglich von 10 bis 18 Uhr. Kostenlos, 30 Minuten. Termine buchst du mindestens 2 Tage im Voraus. Das ist gerade frei:',
  today: 'Heute', tomorrow: 'Morgen', open: 'Termin wählen', full: 'Vorlauf 48 Std.', left0: 'Nicht online buchbar',
  bH: 'Wähle unten deinen Termin',
  bLead: 'Such dir einen Termin für ein kurzes Gespräch mit unserem Team aus. Wir schauen gemeinsam, wo du stehst und was du zuerst angehen solltest.',
  w1: 'Formular ausfüllen', w2: 'Termin wählen',
  back: '← Zurück',
  wTitle: 'Kostenloser Finanz-Check',
  wLead: 'Wir freuen uns auf das Gespräch mit dir. Trag dich kurz ein und wähle dann deinen Termin.',
  phPh: 'Telefonnummer', first: 'Vorname *', last: 'Nachname *',
  consent: 'Ich willige ein, dass Yalla Finanzen (Linda Polatschek und Karim Adel) mich telefonisch, per WhatsApp oder per E-Mail kontaktiert, um meinen kostenlosen Finanz-Check zu vereinbaren und durchzuführen. Meine Angaben werden dafür in einem Kundensystem (monday.com) gespeichert. Ich kann diese Einwilligung jederzeit widerrufen. Mehr dazu in der',
  priv: 'Datenschutzerklärung',
  continue: 'Weiter',
  thanks: 'Danke, %n! Wähle jetzt deinen Termin. Findest du keinen passenden, melden wir uns innerhalb von 24 Stunden bei dir.',
  calLink: 'Kalender lädt nicht? Hier direkt deinen Termin wählen',
 rNote: 'Die Bewertungen stammen aus unserem Google-Unternehmensprofil (teils gekürzt oder übersetzt) und von Menschen, die wir beraten haben. Ob jede Bewertung auf Google von einer Kundin oder einem Kunden stammt, prüfen wir nicht technisch.',
 calGateText: 'Der Kalender kommt von Calendly (USA). Erst wenn du ihn lädst, werden Daten wie deine IP-Adresse, dein Name und deine E-Mail an Calendly übertragen, und Calendly kann Cookies setzen. Mehr dazu in der',
 calGateBtn: 'Kalender laden',
  cbLink: 'Keine Zeit, einen Termin zu wählen? Wir rufen dich zurück',
  cbTitle: 'Lieber zurückrufen lassen?',
  cbLead: 'Hinterlass deine Nummer und wähl, was dich interessiert. Unser Team meldet sich bei dir und vereinbart den Termin mit dir.',
  cbTopics: 'Was interessiert dich? (mehrere möglich)',
  cbTopicList: ['Krankenversicherung', 'Vermögensaufbau', 'Rente', 'Absicherung', 'Immobilie'],
  cbWhen: 'Wann erreichen wir dich am besten?',
  cbTimes: ['Vormittags', 'Nachmittags', 'Abends', 'Egal'],
  cbConsent: 'Ich bitte Yalla Finanzen (Linda Polatschek und Karim Adel), mich telefonisch oder per WhatsApp zu kontaktieren, um einen Termin für meinen kostenlosen Finanz-Check zu vereinbaren. Meine Angaben werden dafür in einem Kundensystem (monday.com) gespeichert. Ich kann diese Einwilligung jederzeit widerrufen. Mehr dazu in der',
  cbErr: 'Bitte wähle mindestens ein Thema aus.',
  cbSubmit: 'Rückruf anfordern',
  cbThanks: 'Danke, %n! Unser Team meldet sich innerhalb von 24 Stunden bei dir (täglich 10–18 Uhr).',
  rEyebrow: 'Verlass dich nicht nur auf uns',
  rH: 'Das sagen unsere Kunden',
  rLead: 'Echte Google-Bewertungen von Menschen in deiner Situation.',
  rSrc: 'Google-Bewertung',
  reviews: [
    ['Als arabischer Arzt in Deutschland war ich unsicher, wie ich PKV, Altersvorsorge und Vermögensaufbau sinnvoll verbinden kann. Besonders wichtig war mir, dass meine familiären Verpflichtungen und meine internationale Lebenssituation berücksichtigt werden. Die Beratung war verständlich strukturiert und ohne Druck. Heute weiß ich genau, welche Schritte ich als Nächstes gehen muss.', 'Ali Z.', 'Arzt, Tübingen'],
    ['Vor der Beratung hatte ich verschiedene Sparverträge, aber keinen klaren Plan. Karim hat mit mir meine Ziele, meinen monatlichen Spielraum und meine Risikobereitschaft analysiert. Jetzt habe ich eine verständliche Strategie für Rücklagen, den langfristigen Vermögensaufbau und meine finanzielle Zukunft in Deutschland.', 'Moneeb A.', 'Ingenieur, Stuttgart'],
    ['Ich wollte in Deutschland eine Immobilie kaufen, wusste aber nicht, wie viel Eigenkapital sinnvoll ist […]. Die Beratung hat mir geholfen, die […] Absicherung und langfristige Belastung realistisch einzuschätzen. Es war super, mit Karim zu arbeiten. Ich kann ihn nur weiterempfehlen.', 'Habiba T.', 'Lehrerin, München'],
    ['Als Expat war es für mich besonders hilfreich, dass die komplexen deutschen Finanz- und Versicherungsthemen verständlich erklärt wurden. Auch die Kommunikation auf Arabisch, Englisch und Deutsch hat vieles einfacher gemacht. Ich hatte zum ersten Mal das Gefühl, meine finanziellen Entscheidungen wirklich zu verstehen.', 'Ahmed H.', 'Tischtennis-Bundesligaspieler, Mannheim']
  ],
  faqs: [
    ['Kostet der Finanz-Check etwas?', 'Nein. Die 30 Minuten sind kostenlos.'],
    ['Wie verdienst du dein Geld?', 'Wenn du dich nach dem Gespräch für einen Vertrag entscheidest, zahlt die Gesellschaft eine Provision. Davon werden Linda Polatschek, die dich berät, und Karim Adel für die Kontaktanbahnung vergütet. Die Beratung selbst kostet dich nichts, und ob du abschließt, entscheidest du allein.'],
    ['Muss ich etwas abschließen?', 'Nein. Du bekommst deinen Plan als PDF und entscheidest in Ruhe, ob und mit wem du ihn umsetzt.'],
    ['Ist mein Deutsch gut genug?', 'Wir sprechen Arabisch, Deutsch und Englisch. Du wählst die Sprache.'],
    ['Geht das auch online?', 'Ja, per Video von überall in Deutschland oder persönlich in unserem Büro in Heidelberg.']
  ],
  fH: 'Bereit, deine Finanzen in Ordnung zu bringen?',
  fText: '30 Minuten. Kostenlos.\nAuf Arabisch, Deutsch oder Englisch.',
  imp: 'Impressum', dat: 'Datenschutz', erst: 'Erstinformation',
  locale: 'de-DE'
},
ar: {
  topicName: { krankenkasse: 'التأمين الصحي', vermoegen: 'بناء الثروة', rente: 'تأمين المعاش', bu: 'تأمين الدخل', immobilien: 'العقارات' },
  top: 'فحص مالي ببلاش · عربي · ألماني · إنجليزي · فيه مواعيد فاضية دلوقتي',
  h1: 'في ألمانيا:',
  h2: {
    allgemein: "رتّب فلوسك في ألمانيا خطوة بخطوة.",
    krankenkasse: 'بطّل تدفع زيادة في تأمينك الصحي.',
    vermoegen: 'خلّي فلوسك تشتغل عشانك بدل ما تفضل قاعدة في الحساب.',
    rente: 'اعرف فجوة معاشك قبل ما يفوت الأوان.',
    bu: 'أمّن دخلك قبل ما تحتاجه.',
    immobilien: 'خطوة بخطوة لشقتك.'
  },
  videoPh: 'فيديو كريم قريب',
  cta: 'احجز ميعادك ببلاش',
  rating: '4,9 تقييم على Google',
  meta: '+1.000 جلسة استشارة · 3 لغات',
  intro: 'عملت حاجات كتير في ألمانيا: الدراسة، معادلة شهادتك، مرتب كويس. بس محدش شرحلك النظام المالي الألماني. في 30 دقيقة بنراجع معاك التأمين الصحي وبناء الثروة والمعاش وتأمين الدخل، بالعربي أو الألماني أو الإنجليزي.',
  pH: 'دخلك كويس. بس فلوسك من غير خطة. ودي المشكلة.',
  pLead: 'علامات بتتكرر كتير:',
  symptoms: [
    'المرتب بينزل كل شهر، بس آخر السنة مبيفضلش منه غير شوية.',
    'فلوسك قاعدة في الحساب الجاري وبتخسر من قيمتها كل سنة.',
    'مش عارف التأمين الصحي الحكومي ولا الخاص أحسن ليك.',
    'جواب المعاش بتاعك لسه مقفول في الدرج.',
    'عندك عقود حد باعهالك، ومش عارف بالظبط ليه.',
    'إنت مش مقصّر. بس محدش شرحلك النظام قبل كده.'
  ],
  sEyebrow: 'الأعمدة الأربعة',
  sH: 'فلوسك قايمة على أربع أعمدة.',
  sLead: 'بنراجع الأربعة معاك ونقولك تبدأ بأنهي واحد الأول.',
  vcap: 'فيديو عميل قريب',
  pillars: [
    ['تأمينك الصحي', 'بتدفع كل شهر قسط عالي، بس عمرك ما قارنت الحكومي ولا الخاص أنسب ليك ولعيلتك. والقرار ده غالبًا مينفعش ترجع فيه بعدين.'],
    ['بناء ثروتك', 'فلوسك قاعدة في الحساب أو في عقود مش فاهمها. والتضخم بياخد منها حتة كل سنة.'],
    ['معاشك', 'المعاش الحكومي بيغطي جزء بس من مرتبك. وكأجنبي ناقصك سنين اشتراك كمان. ومش عارف الفجوة عندك قد إيه.'],
    ['تأمين دخلك', 'دخلك هو أهم حاجة عندك. لو تعبت ومبقتش قادر تشتغل، الدولة بتدفع حاجة بسيطة بس. إنت متأمّن؟']
  ],
  cH: 'الـ 30 دقيقة بتغطي إيه بالظبط',
  covers: [
    'بنبص على فلوسك بعين المحترف، عشان فلوسك تروح للمكان اللي يفيدك بجد.',
    'حكومي ولا خاص: بنحسب الاتنين بمرتبك، النهارده ووقت المعاش.',
    'فجوة معاشك باليورو، صافي ومحسوبة مع التضخم.',
    'إنت متأمّن صح لو مقدرتش تشتغل؟ بإجابة واضحة: آه ولا لأ.',
    'تقدر تستثمر قد إيه كل شهر وبأنهي شكل.',
    'أنهي عقود من اللي عندك مفيدة وأنهي لأ.',
    'وفي الآخر بتاخد كل حاجة مكتوبة PDF وتقرر على راحتك.'
  ],
  photoPh: 'صورة قريب',
  statH: 'أكتر من 1.000 جلسة مع ناس زيك.',
  statText: 'دكاترة ومهندسين ومدرسين بنوا حياة جديدة في ألمانيا. فريقنا في هايدلبرغ بيتابع أكتر من 10 مليون يورو أصول وبيتكلم لغتك: عربي أو ألماني أو إنجليزي.',
  objQ: '«معنديش وقت للكلام ده»',
  objH: '30 دقيقة. بالفيديو. حتى في الويك إند.',
  objText: 'مش محتاج تروح أي مكان ولا تحضّر أي حاجة. بنستشير كل يوم من 10 لـ 18، حتى السبت والحد، من أي مكان في ألمانيا أو وش لوش في هايدلبرغ.',
  dH: 'مواعيد فاضية في الأيام الجاية',
  dLead: 'بنستشير كل يوم من 10 لـ 18. ببلاش، 30 دقيقة. المواعيد بتتحجز قبلها بيومين على الأقل. الفاضي دلوقتي:',
  today: 'النهارده', tomorrow: 'بكرة', open: 'اختار ميعاد', full: 'مهلة 48 ساعة', left0: 'مش متاح للحجز أونلاين',
  bH: 'اختار ميعادك تحت',
  bLead: 'اختار ميعاد لمكالمة قصيرة مع فريقنا. بنشوف سوا إنت فين ولازم تبدأ بإيه الأول.',
  w1: 'املا الفورم', w2: 'اختار الميعاد',
  back: '→ رجوع',
  wTitle: 'فحص مالي ببلاش',
  wLead: 'يسعدنا نتكلم معاك. اكتب بياناتك بسرعة وبعدين اختار ميعادك.',
  phPh: 'رقم التليفون', first: 'الاسم الأول *', last: 'اسم العيلة *',
  consent: 'موافق إن YallaFinanzen (ليندا بولاتشيك وكريم عادل) يكلموني في التليفون أو واتساب أو الإيميل عشان نحدد ميعاد الفحص المالي المجاني ونعمله. بياناتي بتتحفظ عشان كده في نظام لإدارة العملاء (monday.com). أقدر ألغي الموافقة دي في أي وقت. أكتر في',
  priv: 'سياسة الخصوصية',
  continue: 'كمّل',
  thanks: 'شكرًا يا %n! اختار ميعادك دلوقتي. لو ملقتش ميعاد مناسب، هنكلمك خلال 24 ساعة.',
  calLink: 'التقويم مش ظاهر؟ اختار ميعادك من هنا على طول',
 rNote: 'التقييمات من صفحتنا على Google (بعضها متختصر أو مترجم) ومن ناس عملنالهم استشارة. إحنا مش بنتأكد تقنيًا إن كل تقييم على Google جاي من عميل عندنا.',
 calGateText: 'التقويم من Calendly (أمريكا). لما يتحمّل بس، بيانات زي عنوان الـ IP واسمك وإيميلك بتتبعت لـ Calendly، وCalendly ممكن يحط كوكيز. أكتر في',
 calGateBtn: 'حمّل التقويم',
  cbLink: 'معندكش وقت تختار ميعاد؟ إحنا نكلمك',
  cbTitle: 'تحب إحنا نكلمك؟',
  cbLead: 'سيب رقمك واختار اللي يهمك. فريقنا هيكلمك عشان نحدد الميعاد سوا.',
  cbTopics: 'إيه اللي يهمك؟ (ينفع تختار أكتر من واحد)',
  cbTopicList: ['التأمين الصحي', 'بناء الثروة', 'تأمين المعاش', 'تأمين الدخل', 'العقار'],
  cbWhen: 'إمتى يناسبك نكلمك؟',
  cbTimes: ['الصبح', 'بعد الضهر', 'بالليل', 'أي وقت'],
  cbConsent: 'عاوز YallaFinanzen (ليندا بولاتشيك وكريم عادل) يكلموني في التليفون أو واتساب عشان نحدد ميعاد للفحص المالي المجاني. بياناتي بتتحفظ عشان كده في نظام لإدارة العملاء (monday.com). أقدر ألغي الموافقة دي في أي وقت. أكتر في',
  cbErr: 'اختار موضوع واحد على الأقل لو سمحت.',
  cbSubmit: 'اطلب مكالمة',
  cbThanks: 'شكرًا يا %n! فريقنا هيكلمك خلال 24 ساعة (كل يوم من 10 لـ 18).',
  rEyebrow: 'متصدقش كلامنا وبس',
  rH: 'عملاءنا بيقولوا إيه',
  rLead: 'تقييمات حقيقية على Google من ناس في نفس وضعك.',
  rSrc: 'تقييم Google · مترجم من الألماني',
  reviews: [
    ['كدكتور عربي في ألمانيا مكنتش متأكد إزاي أجمع بين التأمين الصحي الخاص والمعاش وبناء الثروة صح. كان مهم عندي إن التزاماتي العائلية ووضعي الدولي يتحطوا في الاعتبار. الاستشارة كانت واضحة ومنظمة ومن غير أي ضغط. النهارده عارف بالظبط خطوتي الجاية إيه.', 'Ali Z.', 'دكتور، توبينغن'],
    ['قبل الاستشارة كان عندي عقود ادخار مختلفة، بس من غير خطة واضحة. كريم حلّل معايا أهدافي والمبلغ اللي أقدر أوفره كل شهر وأنا مستعد أخاطر قد إيه. دلوقتي عندي استراتيجية واضحة للاحتياطي وبناء الثروة على المدى الطويل ومستقبلي المالي في ألمانيا.', 'Moneeb A.', 'مهندس، شتوتغارت'],
    ['كنت عاوزة أشتري عقار في ألمانيا، بس مكنتش عارفة رأس المال الخاص المناسب قد إيه […]. الاستشارة ساعدتني أقيّم […] التأمين والعبء على المدى الطويل بشكل واقعي. الشغل مع كريم كان حلو جدًا، وأنصح بيه جدًا.', 'Habiba T.', 'مدرّسة، ميونخ'],
    ['كأجنبي كان مفيد جدًا ليا إن مواضيع الفلوس والتأمين الألمانية المعقدة تتشرح بطريقة مفهومة. وكمان الكلام بالعربي والإنجليزي والألماني سهّل حاجات كتير. لأول مرة حسيت إني فاهم قراراتي المالية بجد.', 'Ahmed H.', 'لاعب تنس طاولة في الدوري الألماني، مانهايم']
  ],
  faqs: [
    ['الفحص المالي بفلوس؟', 'لأ. الـ 30 دقيقة ببلاش.'],
    ['إنتوا بتكسبوا منين؟', 'لو قررت بعد الجلسة تمضي عقد، الشركة بتدفع عمولة، وبياخد منها ليندا بولاتشيك اللي بتقدّملك الاستشارة، وكريم عادل عشان التواصل الأولاني. الاستشارة نفسها مش بتكلفك حاجة، وقرار الإمضا ليك إنت لوحدك.'],
    ['لازم أمضي على حاجة؟', 'لأ. بتاخد خطتك PDF وتقرر على راحتك هتنفّذها ولا لأ ومع مين.'],
    ['الألماني بتاعي كويس كفاية؟', 'بنتكلم عربي وألماني وإنجليزي. إنت اللي تختار اللغة.'],
    ['ينفع الجلسة تبقى أونلاين؟', 'آه، بالفيديو من أي مكان في ألمانيا، أو وش لوش في مكتبنا في هايدلبرغ.']
  ],
  fH: 'جاهز ترتّب فلوسك؟',
  fText: '30 دقيقة. ببلاش.\nبالعربي أو الألماني أو الإنجليزي.',
  imp: 'بيانات الناشر', dat: 'الخصوصية', erst: 'معلومات أولية',
  locale: 'ar'
},
en: {
  topicName: { krankenkasse: 'Health insurance', vermoegen: 'Wealth building', rente: 'Retirement', bu: 'Income protection', immobilien: 'Property' },
  top: 'Free finance check · Arabic · German · English · Slots open now',
  h1: 'In Germany:',
  h2: {
    allgemein: "Get your finances in Germany in order, step by step.",
    krankenkasse: 'Stop paying too much for your health insurance.',
    vermoegen: 'Make your money work for you instead of sitting in your account.',
    rente: 'Know your pension gap before it is too late.',
    bu: 'Protect your income before you need it.',
    immobilien: 'Step by step to your own home.'
  },
  videoPh: 'Video from Karim coming soon',
  cta: 'Book your free call',
  rating: '4.9 Google rating',
  meta: '1,000+ consultations · 3 languages',
  intro: 'You have achieved a lot in Germany: your degree, your recognition, a good salary. But nobody ever explained the German financial system to you. In 30 minutes we go through health insurance, wealth building, retirement and protection with you, in Arabic, German or English.',
  pH: 'You earn well. But your money has no plan. That is the problem.',
  pLead: 'Typical signs:',
  symptoms: [
    'Your salary arrives every month, but by the end of the year hardly anything is left.',
    'Your savings sit in your current account and lose value every year.',
    'You don’t know whether public or private health insurance is better for you.',
    'Your pension statement is still unopened in a drawer.',
    'You have contracts someone sold you, and you are not quite sure what they are for.',
    'You are not careless. Nobody ever explained the system to you.'
  ],
  sEyebrow: 'The 4 pillars',
  sH: 'Your finances stand on four pillars.',
  sLead: 'We go through all four with you, then tell you which one to tackle first.',
  vcap: 'Client video coming soon',
  pillars: [
    ['Your health insurance', 'You pay a high premium every month but have never compared whether public or private fits you and your family better. And that decision often cannot be undone later.'],
    ['Your wealth building', 'Your savings sit in your account or in contracts you don’t understand. Inflation takes a piece of it every year.'],
    ['Your retirement', 'The state pension replaces only part of your salary. As an expat you are also missing contribution years. You don’t know how big your gap is.'],
    ['Your protection', 'Your income is your most valuable asset. If you get ill and can no longer work, the state pays very little. Are you covered?']
  ],
  cH: 'What the 30 minutes actually cover',
  covers: [
    'We look at your finances the way a professional does, so your money goes where it actually makes a difference.',
    'Public or private: we run both with your salary, today and in retirement.',
    'Your pension gap in euros, net and adjusted for inflation.',
    'Whether your ability to work is properly protected, with a clear yes or no.',
    'How much you can invest each month and in which wrapper.',
    'Which of your existing contracts make sense and which don’t.',
    'At the end you get everything in writing as a PDF and decide in your own time.'
  ],
  photoPh: 'Photo coming soon',
  statH: 'More than 1,000 conversations with people like you.',
  statText: 'Doctors, engineers and teachers who have built a new life in Germany. Our team in Heidelberg manages over €10M in assets and speaks your language: Arabic, German or English.',
  objQ: '“I don’t have time for this”',
  objH: '30 minutes. By video. Even at the weekend.',
  objText: 'You don’t have to go anywhere or prepare anything. We advise every day from 10 am to 6 pm, Saturdays and Sundays too, from anywhere in Germany or in person in Heidelberg.',
  dH: 'Open slots in the next few days',
  dLead: 'We advise every day from 10 am to 6 pm. Free, 30 minutes. Slots are booked at least 2 days ahead. Here is what is open right now:',
  today: 'Today', tomorrow: 'Tomorrow', open: 'Pick a time', full: '48 h notice', left0: 'Not bookable online',
  bH: 'Pick a time below',
  bLead: 'Choose a slot for a short call with our team. Together we look at where you stand and what to tackle first.',
  w1: 'Fill out the form', w2: 'Book your call',
  back: '← Back',
  wTitle: 'Free finance check',
  wLead: 'We look forward to speaking with you. Add your details, then pick your time.',
  phPh: 'Phone number', first: 'First name *', last: 'Last name *',
  consent: 'I agree that Yalla Finanzen (Linda Polatschek and Karim Adel) may contact me by phone, WhatsApp or email to arrange and carry out my free finance check. My details are stored for this purpose in a customer system (monday.com). I can withdraw this consent at any time. More in the',
  priv: 'privacy policy',
  continue: 'Continue',
  thanks: 'Thank you, %n! Now pick your time. If none suits you, we will get back to you within 24 hours.',
  calLink: 'Calendar not loading? Pick your time here',
 rNote: 'The reviews come from our Google Business Profile (some shortened or translated) and from people we advised. We do not technically verify whether every review on Google comes from a client.',
 calGateText: 'The calendar is provided by Calendly (USA). Only when you load it are data such as your IP address, name and email sent to Calendly, and Calendly may set cookies. More in the',
 calGateBtn: 'Load calendar',
  cbLink: 'No time to pick a slot? We will call you back',
  cbTitle: 'Prefer a call back?',
  cbLead: 'Leave your number and choose what interests you. Our team will get in touch and set up the appointment with you.',
  cbTopics: 'What interests you? (choose any)',
  cbTopicList: ['Health insurance', 'Wealth building', 'Retirement', 'Protection', 'Property'],
  cbWhen: 'When is the best time to reach you?',
  cbTimes: ['Morning', 'Afternoon', 'Evening', 'Any time'],
  cbConsent: 'I ask Yalla Finanzen (Linda Polatschek and Karim Adel) to contact me by phone or WhatsApp to arrange an appointment for my free finance check. My details are stored for this purpose in a customer system (monday.com). I can withdraw this consent at any time. More in the',
  cbErr: 'Please choose at least one topic.',
  cbSubmit: 'Request a call back',
  cbThanks: 'Thank you, %n! Our team will get in touch within 24 hours (daily 10 am–6 pm).',
  rEyebrow: 'Don’t take our word for it',
  rH: 'What our clients say',
  rLead: 'Real Google reviews from people in your situation.',
  rSrc: 'Google review · translated from German',
  reviews: [
    ['As an Arab doctor in Germany, I wasn’t sure how to combine private health insurance, retirement planning and building wealth in a sensible way. It mattered to me that my family obligations and my international situation were taken into account. The consultation was clearly structured and without pressure. Today I know exactly what my next steps are.', 'Ali Z.', 'Doctor, Tübingen'],
    ['Before the consultation I had several savings contracts but no clear plan. Karim went through my goals, my monthly budget and my risk tolerance with me. Now I have a clear strategy for my reserves, long-term wealth building and my financial future in Germany.', 'Moneeb A.', 'Engineer, Stuttgart'],
    ['I wanted to buy property in Germany but didn’t know how much equity made sense […]. The consultation helped me realistically assess the […] protection and long-term costs. Working with Karim was great. I can only recommend him.', 'Habiba T.', 'Teacher, Munich'],
    ['As an expat, it was especially helpful that the complex German finance and insurance topics were explained clearly. Being able to communicate in Arabic, English and German also made many things easier. For the first time I felt I really understood my financial decisions.', 'Ahmed H.', 'Table tennis Bundesliga player, Mannheim']
  ],
  faqs: [
    ['Does the finance check cost anything?', 'No. The 30 minutes are free.'],
    ['How do you make money?', 'If you decide to sign a contract after the call, the provider pays a commission. It goes to Linda Polatschek, who advises you, and to Karim Adel for the initial contact. The advice itself costs you nothing, and whether you sign is entirely your decision.'],
    ['Do I have to sign anything?', 'No. You get your plan as a PDF and decide in your own time whether, and with whom, to put it into action.'],
    ['Is my German good enough?', 'We speak Arabic, German and English. You choose the language.'],
    ['Can we do it online?', 'Yes, by video from anywhere in Germany, or in person at our office in Heidelberg.']
  ],
  fH: 'Ready to get your finances in order?',
  fText: '30 minutes. Free.\nIn Arabic, German or English.',
  imp: 'Legal notice', dat: 'Privacy', erst: 'Initial information',
  locale: 'en-GB'
}
};

var params = new URLSearchParams(location.search);
var lang = (params.get('lang') || '').toLowerCase();
if (!T[lang]) lang = /^ar/i.test(navigator.language || '') ? 'ar' : 'de';
var thema = TOPICS.indexOf(params.get('thema')) >= 0 ? params.get('thema') : 'allgemein';
var t = T[lang];

document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
if (lang === 'ar') document.body.classList.add('ar');
document.title = t.wTitle + ' – Yalla Finanzen';

function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

document.querySelectorAll('[data-t]').forEach(function (el) {
  var v = t[el.getAttribute('data-t')];
  if (v && typeof v === 'object') v = v[thema];
  el.innerHTML = esc(v || '').replace(/\n/g, '<br>');
});
// Platzhalter dienen zugleich als Beschriftung für Screenreader
document.querySelectorAll('[data-ph]').forEach(function (el) { el.placeholder = t[el.getAttribute('data-ph')]; el.setAttribute('aria-label', t[el.getAttribute('data-ph')].replace(/\s*\*$/, '')); });
document.querySelectorAll('[data-lang]').forEach(function (a) {
  var l = a.getAttribute('data-lang');
  a.href = '?thema=' + thema + '&lang=' + l;
  if (l === lang) a.classList.add('on');
});
document.querySelectorAll('[data-home]').forEach(function (a) { a.href = 'index.html?thema=' + thema + '&lang=' + lang; });

document.querySelector('[data-list="symptoms"]').innerHTML = t.symptoms.map(function (s) { return '<p>' + esc(s) + '</p>'; }).join('');
document.querySelector('[data-list="covers"]').innerHTML = t.covers.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
document.querySelector('[data-list="pillars"]').innerHTML = t.pillars.map(function (p, i) {
  return '<div class="card"><div class="num">0' + (i + 1) + '</div><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p></div>';
}).join('');
var playSvg = '<div class="play"><svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l11-6.5z"/></svg></div>';
function vsrc(v) { return v && typeof v === 'object' ? (v[lang] || v.en || v.ar || v.de || '') : (v || ''); }
function vtag(src) { return '<video src="' + esc(src) + '" controls playsinline preload="metadata"></video>'; }
var hv = vsrc(VIDEOS.allgemein);
var hero = document.getElementById('heroVideo');
if (hv) hero.innerHTML = vtag(hv);
else hero.style.display = 'none'; // Platzhalter ausblenden, bis das Video da ist
var rv = VIDEOS.reviews.map(vsrc).filter(Boolean);
var vg = document.querySelector('[data-videos]');
if (rv.length) vg.innerHTML = rv.map(function (v) { return '<div class="vcard">' + vtag(v) + '</div>'; }).join('');
else vg.style.display = 'none';
var ph = PHOTOS.filter(Boolean);
var pg = document.querySelector('[data-photos]');
if (ph.length) pg.innerHTML = ph.map(function (p) { return '<div class="pslot" style="padding:0;overflow:hidden"><img src="' + esc(p) + '" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></div>'; }).join('');
else pg.style.display = 'none';
document.querySelector('[data-reviews]').innerHTML = t.reviews.map(function (r) {
  return '<article class="rcard"><div class="stars">★★★★★</div><blockquote>' + esc(r[0]) + '</blockquote><footer><b>' + esc(r[1]) + '</b><span>' + esc(t.rSrc) + ' · ' + esc(r[2]) + '</span></footer></article>';
}).join('');
document.querySelector('[data-faq]').innerHTML = t.faqs.map(function (f) {
  return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>';
}).join('');

// 4 Tage ab heute: die ersten 2 wegen 48 Std. Vorlauf nicht online buchbar, ab dem 3. Tag Termin wählen.
// Keine erfundene Knappheit (UWG): Texte nennen den echten Grund. Muss zur Vorlaufzeit in Calendly passen (Minimum notice).
(function () {
  var out = [], d = new Date();
  var now = new Date();
  for (var i = 0; out.length < 4; i++) {
    var day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
    var diff = Math.round((day - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    var label = diff === 0 ? t.today : diff === 1 ? t.tomorrow : day.toLocaleDateString(t.locale, { weekday: 'long' });
    var date = day.toLocaleDateString(t.locale, { day: 'numeric', month: 'long', numberingSystem: 'latn' });
    if (i < 2) out.push('<div class="dcard full"><span class="badge">' + esc(t.full) + '</span><strong>' + esc(label) + ', ' + esc(date) + '</strong><span class="pill">' + esc(t.left0) + '</span></div>');
    else out.push('<a class="dcard" href="#termin"><strong>' + esc(label) + ', ' + esc(date) + '</strong><span class="pill">' + esc(t.open) + '</span></a>');
  }
  document.querySelector('[data-dates]').innerHTML = out.join('');
})();

// Ländervorwahlen wie auf der Startseite
var CC = [['🇩🇪','+49'],['🇦🇹','+43'],['🇨🇭','+41'],['🇪🇬','+20'],['🇲🇦','+212'],['🇩🇿','+213'],['🇹🇳','+216'],['🇸🇾','+963'],['🇯🇴','+962'],['🇱🇧','+961'],['🇮🇶','+964'],['🇵🇸','+970'],['🇸🇦','+966'],['🇦🇪','+971'],['🇹🇷','+90'],['🇬🇧','+44'],['🇫🇷','+33'],['🇳🇱','+31'],['🇺🇸','+1']];
document.querySelectorAll('select[name=cc]').forEach(function (sel) { sel.innerHTML = CC.map(function (c) { return '<option value="' + c[1] + '">' + c[0] + ' ' + c[1] + '</option>'; }).join(''); });

// Rückruf statt Termin
var TOPIC_DE = T.de.cbTopicList, TIMES_DE = T.de.cbTimes;
function chips(sel, list, multi, preset) {
  var box = document.querySelector(sel);
  box.innerHTML = list.map(function (x, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + (preset === i) + '">' + esc(x) + '</button>'; }).join('');
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    if (!multi) box.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' && multi ? 'false' : 'true');
  });
}
function picked(sel) { return Array.prototype.map.call(document.querySelectorAll(sel + ' .chip[aria-pressed="true"]'), function (b) { return +b.getAttribute('data-i'); }); }
var topicPreset = { krankenkasse: 0, vermoegen: 1, rente: 2, bu: 3, immobilien: 4 }[thema];
chips('[data-chips]', t.cbTopicList, true, topicPreset);
chips('[data-times]', t.cbTimes, false, 3);
document.getElementById('cbToggle').addEventListener('click', function () {
  var f = document.getElementById('cbForm'); f.hidden = !f.hidden;
  this.setAttribute('aria-expanded', String(!f.hidden));
});
document.getElementById('cbForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  var f = e.currentTarget, topics = picked('[data-chips]'), err = document.getElementById('cbErr');
  err.hidden = topics.length > 0;
  if (!topics.length || !f.reportValidity()) return;
  var n = f.phone.value.replace(/[^\d+]/g, '');
  var phone = n.charAt(0) === '+' ? n : f.cc.value + n.replace(/^0+/, '');
  var when = picked('[data-times]')[0];
  var data = {
    'form-name': 'rueckruf', name: f.first.value.trim(), telefon: phone,
    themen: topics.map(function (i) { return TOPIC_DE[i]; }).join(', '), wann: TIMES_DE[when === undefined ? 3 : when],
    thema: thema, sprache: lang, einwilligung: T.de.cbConsent + ' Datenschutzerklärung.', datenschutz_stand: '2026-11', zeit: new Date().toISOString()
  };
  if (!await window.ylSubmit(f.querySelector('[type=submit]'), () => window.ylPostLead(data))) return;
  f.hidden = true;
  document.getElementById('cbToggle').hidden = true;
  var th = document.getElementById('cbThanks');
  th.textContent = t.cbThanks.replace('%n', data.name);
  th.hidden = false;
});

document.getElementById('calLoad').addEventListener('click', function () {
 var fr = document.querySelector('#cal iframe');
 fr.src = fr.dataset.src; fr.hidden = false;
 document.querySelector('#cal .cal-gate').hidden = true;
});
document.getElementById('bookForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  var f = e.currentTarget;
  if (!f.reportValidity()) return;
  var n = f.phone.value.replace(/[^\d+]/g, '');
  var phone = n.charAt(0) === '+' ? n : f.cc.value + n.replace(/^0+/, '');
  var first = f.first.value.trim(), last = f.last.value.trim();
  var data = {
    'form-name': 'termin', name: first + ' ' + last, telefon: phone, email: '', thema: thema, guide: '',
    sprache: lang, einwilligung: T.de.consent + ' Datenschutzerklärung.', datenschutz_stand: '2026-11', zeit: new Date().toISOString()
  };
  if (!await window.ylSubmit(f.querySelector('[type=submit]'), () => window.ylPostLead(data))) return;
  // Name nur im eingebetteten Kalender vorausfüllen (lädt erst nach Klick, landet nicht im Browserverlauf).
  // Der Link für einen neuen Tab bekommt keine personenbezogenen Daten.
  var utm = 'utm_source=website&utm_medium=finanz-check&utm_campaign=' + thema + '-' + lang;
  var q = 'name=' + encodeURIComponent(first + ' ' + last) + '&' + utm;
  f.style.display = 'none';
  var th = document.getElementById('thanks');
  th.textContent = t.thanks.replace('%n', first);
  th.style.display = 'block';
  th.style.margin = '20px';
  var cal = document.getElementById('cal');
  cal.querySelector('iframe').dataset.src = CAL + '?embed_type=Inline&primary_color=6610f2&' + q;
  cal.querySelector('a').href = CAL + '?' + utm;
  cal.style.display = 'block';
  document.querySelector('[data-step1]').classList.remove('on');
  document.querySelector('[data-step2]').classList.add('on');
});
