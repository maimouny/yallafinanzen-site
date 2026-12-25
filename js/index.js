/* Karim 2026-12-15 (Hormozi): jeder Knopf der Startseite führt erst auf eine Themenseite, auf der das Video stumm läuft;
   der Knopf unter dem Video führt dann in den Funnel (/termin). Ohne Thema: Vermögensaufbau. */
function ylPage(thema, lang) {
  var P = {
    kv: ['/krankenversicherung-heidelberg/', '/ar/health-insurance-heidelberg/', '/en/health-insurance-heidelberg/'],
    vermoegen: ['/vermoegensaufbau-heidelberg/', '/ar/investing-heidelberg/', '/en/investing-heidelberg/'],
    rente: ['/altersvorsorge-heidelberg/', '/ar/retirement-planning-heidelberg/', '/en/retirement-planning-heidelberg/'],
    bu: ['/berufsunfaehigkeit-heidelberg/', '/ar/income-protection-heidelberg/', '/en/income-protection-heidelberg/'],
    versicherungen: ['/versicherungen-heidelberg/', '/ar/insurance-heidelberg/', '/en/insurance-heidelberg/']
  };
  var row = P[thema] || P.vermoegen;
  return row[{ de: 0, ar: 1, en: 2 }[lang] || 0];
}
window.YL_TPL = "\n<div dir=\"{{dir}}\" lang=\"{{lang}}\" style=\"background: #ffffff; color: #193329; font-family: {{font}}; box-sizing: border-box;\">\n\n<a class=\"promo\" href=\"{{checkUrl}}\" style=\"display: flex; flex-wrap: nowrap; align-items: center; justify-content: center; gap: 8px; padding: 4px 16px; background: #ffffff; color: #193329; border-bottom: 1px solid #ececec; text-decoration: none; font-size: 12px; line-height: 1.4; text-align: center; white-space: nowrap; overflow: hidden;\">\n<span style=\"padding: 1px 8px; border-radius: 999px; background: #f2614d; color: #ffffff; font-size: 10px; font-weight: 700; flex: none;\">{{t.promoTag}}</span>\n<span style=\"overflow: hidden; text-overflow: ellipsis;\"><strong style=\"font-weight: 700;\">{{t.promoBold}}</strong><span class=\"promo-rest\"> {{t.promoRest}}</span></span>\n<svg width=\"16\" height=\"10\" viewBox=\"0 0 26 14\" fill=\"none\" stroke=\"#f2614d\" style=\"flex: none;\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"transform: {{arrowFlip}};\"><path d=\"M1 7h23\"></path><path d=\"M18 1l6 6-6 6\"></path></svg>\n</a>\n\n<header data-ylbar style=\"position: sticky; top: 0; z-index: 50; background: #ffffff; color: #193329; border-bottom: 1px solid #ececec; box-shadow: 0 2px 12px rgba(25,51,41,0.06);\">\n<div class=\"hdr-in\" style=\"max-width: 1200px; margin: 0 auto; min-height: 60px; padding: 8px 32px; padding-inline-end: 72px; display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 10px; box-sizing: border-box;\">\n<a href=\"#top\" style=\"display: flex; align-items: center; gap: 8px; text-decoration: none; color: #193329; flex: none;\">\n<svg width=\"28\" height=\"19\" viewBox=\"0 0 30 20\" aria-hidden=\"true\"><path d=\"M3 13L8 6L13 13Z\" fill=\"#2b5545\"/><path d=\"M17 13L22 7L27 13Z\" fill=\"#2b5545\"/><path d=\"M8 13L15 2.5L22 13Z\" fill=\"#193329\"/><path d=\"M15 2.5L22 13H15Z\" fill=\"#0f241c\"/><rect x=\"1\" y=\"13\" width=\"28\" height=\"2\" fill=\"#111\"/><rect x=\"1\" y=\"15\" width=\"28\" height=\"2\" fill=\"#dd0000\"/><rect x=\"1\" y=\"17\" width=\"28\" height=\"2\" fill=\"#ffce00\"/></svg>\n<span class=\"hdr-brand\" style=\"font-weight: 800; font-size: 16px; letter-spacing: 0.02em; text-transform: uppercase;\">Yalla Finanzen</span>\n</a>\n<nav class=\"nav-links\" aria-label=\"{{t.navTopicsLabel}}\" style=\"display: flex; flex-wrap: wrap; gap: 6px; font-size: 15px; font-weight: 600;\">\n<sc-for list=\"{{navTopics}}\" as=\"nt\" hint-placeholder-count=\"6\">\n<button type=\"button\" onClick=\"{{nt.pick}}\" aria-pressed=\"{{nt.pressed}}\" style=\"{{nt.style}}\">{{nt.label}}</button>\n</sc-for>\n</nav>\n<div style=\"display: flex; align-items: center; gap: 12px; flex-wrap: wrap;\">\n<div role=\"group\" aria-label=\"Sprache\" style=\"display: flex; gap: 2px; padding: 3px; border-radius: 999px; border: 1px solid #e1e3e6;\">\n<sc-for list=\"{{langs}}\" as=\"l\" hint-placeholder-count=\"3\">\n<button type=\"button\" onClick=\"{{l.pick}}\" aria-pressed=\"{{l.pressed}}\" style=\"{{l.style}}\">{{l.label}}</button>\n</sc-for>\n</div>\n<a class=\"nav-cta\" href=\"{{checkUrl}}\" style=\"display: inline-flex; align-items: center; min-height: 44px; padding: 0 22px; border-radius: 999px; background: #f2614d; color: #ffffff; font-weight: 600; font-size: 15px; text-decoration: none;\">{{t.ctaShort}}</a>\n</div>\n</div>\n</header>\n\n<nav class=\"topic-bar\" aria-label=\"{{t.navTopicsLabel}}\" style=\"background: #ffffff; border-bottom: 1px solid #ececec; padding: 10px 16px; gap: 8px; overflow-x: auto; white-space: nowrap;\">\n<sc-for list=\"{{navTopics}}\" as=\"nt\" hint-placeholder-count=\"6\">\n<button type=\"button\" onClick=\"{{nt.pick}}\" aria-pressed=\"{{nt.pressed}}\" style=\"{{nt.chip}}\">{{nt.label}}</button>\n</sc-for>\n</nav>\n\n<section id=\"top\" class=\"hero-green\" style=\"position: relative; background: radial-gradient(ellipse 80% 60% at 50% 100%, #2a5443 0%, rgba(42,84,67,0) 75%), #193329; color: #ffffff; overflow: hidden;\">\n<div style=\"max-width: 1280px; margin: 0 auto; padding: 0 24px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; min-height: 520px; direction: ltr;\">\n<div class=\"cutout cut-left\" style=\"flex: 0 0 340px; align-items: flex-end; justify-content: center;\"><img src=\"img/karim.webp\" alt=\"{{t.cutLeft}}\" style=\"display: block; height: 410px; width: auto;\"></div>\n<div class=\"hero-text\" dir=\"{{dir}}\" style=\"flex: 1 1 560px; min-width: 0; padding: 72px 0 88px; display: flex; flex-direction: column; align-items: center; gap: 24px; text-align: center;\">\n<h1 style=\"margin: 0; max-width: 760px; font-weight: 800; font-size: clamp(34px, 4.4vw, 56px); line-height: 1.12; text-transform: {{upper}}; letter-spacing: -0.01em;\">{{t.h1}}</h1>\n<p style=\"margin: 0; max-width: 520px; font-size: 18px; line-height: 1.5; color: rgba(255,255,255,.88);\">{{t.sub}}</p>\n<div class=\"offer\" style=\"width: 100%; max-width: 460px; box-sizing: border-box; padding: 14px 18px; border: 1px solid rgba(255,255,255,.22); border-radius: 16px; background: rgba(255,255,255,.07); text-align: start;\"><strong style=\"display: block; font-size: 16px; line-height: 1.35; color: #ffffff; margin-bottom: 6px;\">{{offerH}}</strong><sc-for list=\"{{offerItems}}\" as=\"oi\" hint-placeholder-count=\"3\"><span style=\"display: flex; gap: 8px; font-size: 14px; line-height: 1.5; color: rgba(255,255,255,.85); margin-top: 4px;\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f2614d\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" style=\"flex: none; margin-top: 3px;\"><path d=\"M5 12l5 5L20 7\"/></svg><span>{{oi}}</span></span></sc-for></div>\n<a class=\"hero-cta\" href=\"{{checkUrl}}\" style=\"display: inline-flex; align-items: center; justify-content: center; min-height: 64px; min-width: 300px; box-sizing: border-box; padding: 0 40px; border-radius: 999px; background: #f2614d; color: #ffffff; font-weight: 700; font-size: 16px; letter-spacing: 0.02em; text-transform: {{upper}}; text-decoration: none;\">{{t.cta}}</a>\n<a class=\"hero-cta2\" href=\"{{t.heroSecondHref}}\" style=\"display: inline-flex; align-items: center; gap: 8px; min-height: 48px; padding: 0 26px; border-radius: 999px; border: 1.5px solid rgba(255,255,255,.55); color: #ffffff; font-weight: 600; font-size: 15px; text-decoration: none; background: rgba(255,255,255,.06);\">{{t.heroSecond}} <span aria-hidden=\"true\" style=\"display: inline-block; transform: {{arrowFlip}};\">&rarr;</span></a>\n<span style=\"font-size: 14px; color: rgba(255,255,255,.75);\">{{t.reassure}}</span>\n\n<div class=\"mobile-photo\" style=\"width: 100%; margin-top: 8px; align-items: flex-end; justify-content: center; direction: ltr; background: radial-gradient(closest-side at 50% 60%, rgba(255,255,255,.2), rgba(255,255,255,0));\"><img src=\"img/karim.webp\" alt=\"{{t.cutLeft}}\" width=\"700\" height=\"935\" style=\"display: block; height: 380px; width: auto;\"></div>\n</div>\n<div class=\"cutout cut-right\" style=\"flex: 0 0 340px; align-items: flex-end; justify-content: center;\"><img src=\"img/linda.webp\" alt=\"{{t.cutRight}}\" style=\"display: block; height: 360px; width: auto;\"></div>\n</div>\n</section>\n\n<section aria-label=\"{{t.statsLabel}}\" style=\"border-top: 1px solid #e6e7ec; background: #ffffff;\">\n<div class=\"stats\" style=\"max-width: 1200px; margin: 0 auto; padding: 28px 32px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px;\">\n<sc-for list=\"{{t.stats}}\" as=\"s\" hint-placeholder-count=\"4\">\n<div style=\"{{statStyle}}\">\n<span class=\"stat-num\" style=\"font-weight: 700; font-size: 34px; line-height: 1.1; color: #f2614d;\">{{s.num}}</span>\n<span style=\"font-size: 12px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: #4b5b54; overflow-wrap: anywhere;\">{{s.label}}</span>\n</div>\n</sc-for>\n</div>\n</section>\n\n<section id=\"karim-video\" style=\"display: {{homeVidDisplay}}; background: #ffffff; padding: 48px 24px 0;\">\n<div style=\"max-width: 860px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center;\">\n<span style=\"{{eyebrow}}\">{{t.homeVidTag}}</span>\n<video src=\"{{homeVidSrc}}#t=0.1\" controls playsinline preload=\"metadata\" style=\"display: block; width: 100%; max-height: 80vh; border-radius: 6px; background: #193329;\"></video>\n</div>\n</section>\n\n<section id=\"invest-guide\" style=\"display: {{gdBoxDisplay}}; background: #ffffff; color: #193329; padding: 40px 24px; border-top: 1px solid #e8e8e8; border-bottom: 1px solid #e8e8e8;\">\n<div dir=\"{{dir}}\" style=\"width: 100%; max-width: 1100px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 20px 32px;\">\n<img src=\"{{hlCover}}\" alt=\"{{t.hlTitle}}\" loading=\"lazy\" width=\"400\" height=\"600\" style=\"flex: 0 0 auto; width: 130px; height: auto; aspect-ratio: 2 / 3; border-radius: 3px 8px 8px 3px; box-shadow: 0 2px 4px rgba(0,0,0,.18), 10px 14px 28px rgba(25,51,41,.28); transform: perspective(700px) rotateY(-12deg); transform-origin: left center;\"> <div style=\"flex: 1 1 420px; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; text-align: start;\">\n<span style=\"{{eyebrow}}\">{{t.hlTag}}</span>\n<strong style=\"font-size: clamp(20px, 2.4vw, 28px); font-weight: 800; line-height: 1.25;\">{{t.hlTitle}}</strong>\n<span style=\"font-size: 16px; line-height: 1.5; color: #4b5b54;\">{{t.hlNote}}</span>\n</div>\n<button type=\"button\" onClick=\"{{hlOpenFn}}\" style=\"flex: none; display: {{hlBtnDisplay}}; align-items: center; justify-content: center; min-height: 56px; padding: 0 28px; border-radius: 999px; border: none; background: #f2614d; color: #ffffff; font: inherit; font-weight: 700; font-size: 16px; cursor: pointer;\">{{t.igBtn}}</button>\n<form method=post style=\"display: {{hlFormDisplay}}; flex: 1 1 100%; flex-direction: column; gap: 12px; padding: 20px; border-radius: 6px; background: #ffffff; color: #193329;\">\n<strong style=\"font-size: 16px; font-weight: 700;\">{{t.gdTitle}}</strong>\n<label style=\"display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 600;\">{{t.cbName}}<input type=\"text\" name=\"name\" required autocomplete=\"given-name\" style=\"{{inputStyle}}\"></label>\n<label style=\"display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 600;\">{{t.bkPhone}}<span dir=\"ltr\" style=\"display: flex; gap: 8px;\"><select name=\"cc\" aria-label=\"{{t.ccLabel}}\" style=\"{{inputStyle}} flex: none; width: 112px; padding: 0 8px;\"><sc-for list=\"{{countryCodes}}\" as=\"cc\" hint-placeholder-count=\"16\"><option value=\"{{cc.code}}\">{{cc.label}}</option></sc-for></select><input type=\"tel\" name=\"phone\" required autocomplete=\"tel-national\" inputmode=\"tel\" placeholder=\"163 1234567\" style=\"{{inputStyle}} flex: 1 1 auto; min-width: 0;\"></span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; line-height: 1.5; color: #4b5b54;\"><input type=\"checkbox\" name=\"consent\" required style=\"margin-top: 3px; width: 18px; height: 18px; flex: none;\"><span>{{t.gdConsent}} <a href=\"datenschutz.html\" target=\"_blank\">{{t.bkPrivLink}}</a></span></label>\n<button type=\"button\" onClick=\"{{hlSubmit}}\" style=\"min-height: 52px; border-radius: 999px; border: none; background: #f2614d; color: #ffffff; font: inherit; font-weight: 700; font-size: 15px; cursor: pointer;\">{{t.gdSubmitLabel}}</button>\n</form>\n<p role=\"status\" style=\"display: {{hlThanksDisplay}}; flex: 1 1 100%; margin: 0; font-size: 15px; line-height: 1.5; font-weight: 600;\">{{hlThanks}}</p>\n<a href=\"{{hlPdf}}\" target=\"_blank\" rel=\"noopener\" download style=\"display: {{hlDlDisplay}}; align-items: center; justify-content: center; min-height: 56px; padding: 0 28px; border-radius: 999px; background: #f2614d; color: #ffffff; font-weight: 700; font-size: 16px; text-decoration: none;\">{{t.gdDownload}}</a>\n</div>\n</section>\n\n<section id=\"themen\" style=\"background: #ffffff; padding: 88px 32px;\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 40px;\">\n<div style=\"display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center;\">\n<span style=\"{{eyebrow}}\">{{t.themesTag}}</span>\n<h2 style=\"{{h2}}\"><span style=\"color: #193329;\">{{t.themesBlue}}</span> {{t.themesRest}}</h2>\n</div>\n<div style=\"width: 100%; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 16px;\">\n<sc-for list=\"{{themes}}\" as=\"c\" hint-placeholder-count=\"5\">\n<a href=\"{{c.href}}\" style=\"display: flex; flex-direction: column; gap: 8px; padding: 22px 22px 20px; border: 1px solid #e9e6df; border-radius: 18px; background: #ffffff; color: #193329; text-decoration: none;\">\n<div style=\"display: flex; align-items: center; justify-content: space-between; gap: 12px;\"><img src=\"{{c.icon}}\" width=\"34\" height=\"34\" alt=\"\" style=\"display: block;\"><span aria-hidden=\"true\" style=\"font-weight: 700; font-size: 14px; line-height: 1; color: rgba(25,51,41,0.35); direction: ltr; unicode-bidi: isolate;\">{{c.num}}</span></div>\n<h3 style=\"margin: 6px 0 0; font-size: 20px; font-weight: 700; color: #193329; line-height: 1.3; hyphens: auto; -webkit-hyphens: auto; overflow-wrap: break-word;\">{{c.title}}</h3>\n<p style=\"margin: 0; font-size: 15px; line-height: 1.55; color: #4b5b54;\">{{c.text}}</p>\n<ul style=\"margin: 0; padding-inline-start: 20px; font-size: 14.5px; line-height: 1.6; color: #193329; display: {{c.listDisplay}};\">\n<sc-for list=\"{{c.items}}\" as=\"it\" hint-placeholder-count=\"4\"><li>{{it}}</li></sc-for>\n</ul>\n<span style=\"margin-top: auto; padding-top: 6px; font-weight: 700; font-size: 14.5px; color: #f2614d; text-decoration: underline; text-underline-offset: 4px;\">{{c.more}} <span aria-hidden=\"true\" style=\"display: inline-block; transform: {{arrowFlip}};\">&rarr;</span></span>\n</a>\n</sc-for>\n</div>\n</div>\n</section>\n\n<section id=\"arbeitsweise\" style=\"background: #ffffff; padding: 88px 32px;\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 40px;\">\n<div style=\"max-width: 780px; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center;\">\n<span style=\"{{eyebrow}}\">{{t.howTag}}</span>\n<sc-for list=\"{{howParas}}\" as=\"p\" hint-placeholder-count=\"2\"><p style=\"margin: 0; font-size: 17px; line-height: 1.65;\"><sc-for list=\"{{p}}\" as=\"pt\" hint-placeholder-count=\"3\"><span style=\"{{pt.style}}\">{{pt.t}}</span></sc-for></p></sc-for>\n<details class=\"more-box\" style=\"width: 100%; text-align: center;\"><summary style=\"display: inline-flex; align-items: center; gap: 6px; cursor: pointer; color: #f2614d; font-weight: 700; font-size: 16px; text-decoration: underline; text-underline-offset: 5px;\">{{t.howMore}} <span class=\"chev\" aria-hidden=\"true\" style=\"display: inline-block; transition: transform .25s;\">&darr;</span></summary><div style=\"margin-top: 16px; display: flex; flex-direction: column; gap: 14px; text-align: center;\"><sc-for list=\"{{t.howMoreText}}\" as=\"mp\" hint-placeholder-count=\"2\"><p style=\"margin: 0; font-size: 16px; line-height: 1.65; color: #193329;\">{{mp}}</p></sc-for></div></details>\n</div>\n<div style=\"width: 100%; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 20px;\">\n<div style=\"background: #ffffff; border-radius: 6px; padding: 28px 24px; display: flex; flex-direction: column; gap: 10px; text-align: center; align-items: center;\">\n<span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: {{upper}}; color: #4b5b54;\">{{t.followTag}}</span>\n<div style=\"display: flex; gap: 12px; justify-content: center;\">\n<sc-for list=\"{{socials}}\" as=\"so\" hint-placeholder-count=\"3\">\n<a href=\"{{so.href}}\" target=\"_blank\" rel=\"noopener\" aria-label=\"{{so.name}}\" style=\"width: 48px; height: 48px; border-radius: 999px; background: #f2614d; color: #ffffff; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 15px; text-decoration: none;\">{{so.short}}</a>\n</sc-for>\n</div>\n<span style=\"font-size: 15px; line-height: 1.5; color: #4b5b54;\">{{t.followText}}</span>\n</div>\n<sc-for list=\"{{facts}}\" as=\"f\" hint-placeholder-count=\"3\">\n<div style=\"background: #ffffff; border-radius: 6px; padding: 28px 24px; display: flex; flex-direction: column; gap: 6px; text-align: center; align-items: center;\">\n<span style=\"font-weight: 800; font-size: 36px; line-height: 1.1; color: #f2614d; direction: ltr; unicode-bidi: isolate;\">{{f.num}}</span>\n<span style=\"font-size: 16px; font-weight: 700;\">{{f.label}}</span>\n<span style=\"font-size: 14px; line-height: 1.5; color: #4b5b54;\">{{f.sub}}</span>\n</div>\n</sc-for>\n</div>\n</div>\n</section>\n\n<section id=\"bewertungen\" style=\"background: #ffffff; padding: 88px 32px;\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 40px;\">\n<h2 style=\"{{h2}} text-align: center;\"><span style=\"color: #193329;\">{{t.revBlue}}</span> {{t.revRest}}</h2>\n<div style=\"display: flex; align-items: center; gap: 12px; flex-wrap: wrap; justify-content: center; text-align: center;\"><div style=\"display: inline-flex; align-items: center; gap: 14px; flex-wrap: wrap; justify-content: center; background: #ffffff; border: 1px solid #e8e8e8; border-radius: 22px; padding: 14px 22px;\"><span aria-hidden=\"true\" style=\"color: #f2a516; font-size: 24px; letter-spacing: 2px;\">\u2605\u2605\u2605\u2605\u2605</span><span style=\"font-size: 15px; color: #4b5b54;\"><strong style=\"color: #193329;\">{{t.revCount}}</strong> {{t.revSwipe}}</span></div></div>\n<div id=\"revTrack\" class=\"rev-track\" dir=\"{{dir}}\" style=\"width: 100%; display: flex; align-items: flex-start; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 4px 4px 16px; box-sizing: border-box; -webkit-overflow-scrolling: touch;\">\n<sc-for list=\"{{reviewsV}}\" as=\"r\" hint-placeholder-count=\"4\">\n<figure class=\"rev-card\" style=\"flex: 0 0 min(86%, 400px); scroll-snap-align: center; box-sizing: border-box; margin: 0; background: #ffffff; border: 1px solid #e8e8e8; border-radius: 22px; padding: 26px; display: flex; flex-direction: column; gap: 16px; cursor: pointer;\">\n<figcaption style=\"display: flex; align-items: center; gap: 14px;\"><span aria-hidden=\"true\" style=\"flex: none; width: 52px; height: 52px; border-radius: 999px; background: linear-gradient(135deg, #f7896f, #f2614d); color: #ffffff; font-weight: 700; font-size: 20px; display: inline-flex; align-items: center; justify-content: center;\">{{r.initial}}</span><span style=\"display: flex; flex-direction: column; gap: 2px; min-width: 0;\"><strong style=\"font-weight: 700; font-size: 16px; color: #193329;\">{{r.name}}</strong><span aria-hidden=\"true\" style=\"color: #f2a516; font-size: 16px; letter-spacing: 2px; line-height: 1.2;\">\u2605\u2605\u2605\u2605\u2605</span><span style=\"font-size: 13px; color: #4b5b54;\">{{r.role}}</span></span></figcaption>\n<blockquote class=\"rev-text\" style=\"margin: 0; font-size: 16px; line-height: 1.6; color: #444a55;\">{{r.quote}}</blockquote>\n<span class=\"rev-more\" style=\"font-size: 14px; font-weight: 700; color: #f2614d;\">{{t.revReadMore}}</span>\n</figure>\n</sc-for>\n</div>\n<div aria-hidden=\"true\" style=\"width: 200px; height: 4px; border-radius: 4px; background: #e8e8e8; position: relative; overflow: hidden; direction: ltr;\"><span id=\"revBar\" style=\"position: absolute; top: 0; bottom: 0; left: 0; width: 25%; border-radius: 4px; background: #f2614d;\"></span></div>\n<div style=\"display: flex; gap: 12px;\"><button type=\"button\" aria-label=\"{{t.revPrevLabel}}\" onClick=\"{{revPrev}}\" style=\"width: 48px; height: 48px; border-radius: 999px; border: 2px solid #f2614d; background: #ffffff; color: #f2614d; font-size: 20px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;\"><span aria-hidden=\"true\" style=\"display: inline-block; transform: {{arrowFlip}};\">&larr;</span></button><button type=\"button\" aria-label=\"{{t.revNextLabel}}\" onClick=\"{{revNext}}\" style=\"width: 48px; height: 48px; border-radius: 999px; border: 2px solid #f2614d; background: #ffffff; color: #f2614d; font-size: 20px; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;\"><span aria-hidden=\"true\" style=\"display: inline-block; transform: {{arrowFlip}};\">&rarr;</span></button></div>\n<a href=\"{{revUrl}}\" target=\"_blank\" rel=\"noopener\" style=\"display: {{revLinkDisplay}}; font-weight: 600; font-size: 16px;\">{{t.revLink}}</a>\n<p style=\"margin: 0; max-width: 720px; font-size: 14px; line-height: 1.5; color: #4b5b54;\">{{t.revNote}}</p>\n</div>\n</section>\n\n<section id=\"vorteile\" style=\"background: #ffffff; color: #193329; padding: 88px 32px;\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 40px;\">\n<div style=\"display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center;\">\n<span style=\"{{eyebrow}}\">{{t.uspTag}}</span>\n<h2 style=\"{{h2}} color: #193329;\"><span style=\"color: #f2614d;\">{{t.uspBlue}}</span> {{t.uspRest}}</h2>\n</div>\n<div style=\"width: 100%; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 20px;\">\n<sc-for list=\"{{t.usps}}\" as=\"u\" hint-placeholder-count=\"4\">\n<div style=\"display: flex; flex-direction: column; gap: 12px; padding: 28px; border-radius: 6px; background: #ffffff; border: 1px solid #e8e8e8; border-radius: 20px;\">\n<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#f2614d\"></circle><path d=\"M9.5 16.5l4.5 4.5 8.5-9\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>\n<h3 style=\"margin: 0; font-size: 20px; font-weight: 700; line-height: 1.3; color: #193329;\">{{u.title}}</h3>\n<p style=\"margin: 0; font-size: 16px; line-height: 1.55; color: #4b5b54;\">{{u.text}}</p>\n</div>\n</sc-for>\n</div>\n<a href=\"{{checkUrl}}\" style=\"{{ctaStyle}}\">{{t.cta}}</a>\n</div>\n</section>\n\n<section id=\"ablauf\" style=\"background: #ffffff; padding: 88px 32px;\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 40px;\">\n<h2 style=\"{{h2}} text-align: center;\"><span style=\"color: #193329;\">{{t.stepsBlue}}</span> {{t.stepsRest}}</h2>\n<ol style=\"list-style: none; margin: 0; padding: 0; width: 100%; display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 32px;\">\n<sc-for list=\"{{t.steps}}\" as=\"s\" hint-placeholder-count=\"5\">\n<li style=\"display: flex; flex-direction: column; gap: 10px;\">\n<span aria-hidden=\"true\" style=\"font-weight: 800; font-size: 56px; line-height: 1; color: #193329;\">{{s.num}}</span>\n<h3 style=\"margin: 0; font-size: 21px; font-weight: 700;\">{{s.title}}</h3>\n<p style=\"margin: 0; font-size: 16px; line-height: 1.55; color: #4b5b54;\">{{s.text}}</p>\n</li>\n</sc-for>\n</ol>\n<a href=\"{{checkUrl}}\" style=\"{{ctaStyle}}\">{{t.cta}}</a>\n<a href=\"{{t.heroSecondHref}}\" style=\"font-weight: 700; font-size: 16px; color: #193329;\">{{t.stepsMore}} <span aria-hidden=\"true\" style=\"display: inline-block; transform: {{arrowFlip}};\">&rarr;</span></a>\n</div>\n</section>\n\n<section id=\"video\" style=\"background: #ffffff; padding: 40px 32px 96px;\">\n<div style=\"max-width: 960px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 28px; text-align: center;\">\n<h2 style=\"margin: 0; font-weight: 800; font-size: clamp(26px, 3vw, 36px); line-height: 1.15; text-transform: {{upper}};\"><span style=\"color: #193329;\">{{t.vidBlue}}</span> {{t.vidRest}}</h2>\n<div role=\"tablist\" aria-label=\"{{t.vidBlue}}\" style=\"display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;\">\n<sc-for list=\"{{topicTabs}}\" as=\"tb\" hint-placeholder-count=\"6\">\n<button type=\"button\" role=\"tab\" aria-selected=\"{{tb.selected}}\" onClick=\"{{tb.pick}}\" style=\"{{tb.style}}\">{{tb.label}}</button>\n</sc-for>\n</div>\n<video src=\"{{vidSrc}}\" controls playsinline preload=\"metadata\" style=\"display: {{vidDisplay}}; width: 100%; aspect-ratio: 16 / 9; border: 4px solid #193329; background: #000000;\"></video>\n<div style=\"position: relative; width: 100%; aspect-ratio: 16 / 9; border: 4px solid #193329; background: #1b1c2c; display: {{vidPhDisplay}}; flex-direction: column; align-items: center; justify-content: center; gap: 18px; padding: 24px; box-sizing: border-box; color: #c9ccd6;\">\n<button type=\"button\" aria-label=\"{{t.play}}\" style=\"width: 80px; height: 80px; border-radius: 999px; border: none; background: #193329; display: flex; align-items: center; justify-content: center; cursor: pointer;\">\n<svg width=\"30\" height=\"30\" viewBox=\"0 0 24 24\" fill=\"#ffffff\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\"></path></svg>\n</button>\n<span style=\"font-size: 15px; line-height: 1.5; max-width: 480px;\">{{cur.ph}}</span>\n</div>\n<p style=\"margin: 0; max-width: 640px; font-size: 16px; line-height: 1.6;\"><strong style=\"font-weight: 700;\">{{cur.label}}:</strong> {{cur.text}}</p>\n<div id=\"guide-box\" style=\"display: {{gdBoxDisplay}}; width: 100%; max-width: 760px; box-sizing: border-box; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px; padding: 20px 24px; background: #f6f7f8; border-radius: 6px; text-align: start;\"> <img src=\"{{gdCover}}\" alt=\"{{cur.guide}}\" loading=\"lazy\" width=\"400\" height=\"600\" style=\"flex: 0 0 auto; width: 96px; height: auto; aspect-ratio: 2 / 3; border-radius: 3px 8px 8px 3px; box-shadow: 0 2px 4px rgba(0,0,0,.18), 10px 14px 28px rgba(25,51,41,.28); transform: perspective(700px) rotateY(-12deg); transform-origin: left center;\">\n<div style=\"flex: 1 1 320px; display: flex; flex-direction: column; gap: 4px;\">\n<span style=\"font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: {{upper}}; color: #193329;\">{{t.guideTag}}</span>\n<strong style=\"font-size: 17px; font-weight: 700; line-height: 1.35;\">{{cur.guide}}</strong>\n<span style=\"font-size: 14px; color: #4b5b54;\">{{t.guideNote}}</span>\n</div>\n<button type=\"button\" onClick=\"{{gdOpen}}\" aria-expanded=\"{{gdExpanded}}\" style=\"flex: none; display: {{gdBtnDisplay}}; align-items: center; justify-content: center; min-height: 52px; padding: 0 24px; border-radius: 999px; border: 2px solid #f2614d; background: #f2614d; color: #ffffff; font: inherit; font-weight: 700; font-size: 15px; cursor: pointer;\">{{t.guideBtn}}</button>\n<form method=post style=\"display: {{gdFormDisplay}}; flex: 1 1 100%; flex-direction: column; gap: 12px; padding-top: 16px; border-top: 1px solid #d5d6dc;\">\n<strong style=\"font-size: 16px; font-weight: 700;\">{{t.gdTitle}}</strong>\n<label style=\"display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 600;\">{{t.cbName}}<input type=\"text\" name=\"name\" required autocomplete=\"given-name\" style=\"{{inputStyle}}\"></label>\n<label style=\"display: flex; flex-direction: column; gap: 6px; font-size: 14px; font-weight: 600;\">{{t.bkPhone}}<span dir=\"ltr\" style=\"display: flex; gap: 8px;\"><select name=\"cc\" aria-label=\"{{t.ccLabel}}\" style=\"{{inputStyle}} flex: none; width: 112px; padding: 0 8px;\"><sc-for list=\"{{countryCodes}}\" as=\"cc\" hint-placeholder-count=\"16\"><option value=\"{{cc.code}}\">{{cc.label}}</option></sc-for></select><input type=\"tel\" name=\"phone\" required autocomplete=\"tel-national\" inputmode=\"tel\" placeholder=\"163 1234567\" style=\"{{inputStyle}} flex: 1 1 auto; min-width: 0;\"></span></label>\n<label style=\"display: flex; gap: 10px; align-items: flex-start; font-size: 14px; line-height: 1.5; color: #4b5b54;\"><input type=\"checkbox\" name=\"consent\" required style=\"margin-top: 3px; width: 18px; height: 18px; flex: none;\"><span>{{t.gdConsent}} <a href=\"datenschutz.html\" target=\"_blank\">{{t.bkPrivLink}}</a></span></label>\n<button type=\"button\" onClick=\"{{gdSubmit}}\" style=\"min-height: 52px; border-radius: 999px; border: none; background: #f2614d; color: #ffffff; font: inherit; font-weight: 700; font-size: 15px; cursor: pointer;\">{{t.gdSubmitLabel}}</button>\n</form>\n<p role=\"status\" style=\"display: {{gdThanksDisplay}}; flex: 1 1 100%; margin: 0; font-size: 15px; line-height: 1.5; font-weight: 600; color: #193329;\">{{gdThanks}}</p>\n<a href=\"{{gdPdf}}\" target=\"_blank\" rel=\"noopener\" download style=\"display: {{gdDlDisplay}}; align-items: center; justify-content: center; min-height: 52px; padding: 0 28px; border-radius: 999px; background: #f2614d; color: #ffffff; font-weight: 700; font-size: 16px; text-decoration: none;\">{{t.gdDownload}}</a>\n</div>\n<a href=\"{{checkUrl}}\" style=\"display: inline-flex; align-items: center; justify-content: center; min-height: 60px; padding: 0 36px; border-radius: 999px; background: #f2614d; color: #ffffff; font-weight: 700; font-size: 16px; letter-spacing: 0.02em; text-transform: {{upper}}; text-decoration: none;\">{{t.cta}}</a>\n</div>\n</section>\n\n<section id=\"angebot\" style=\"background: #ffffff; padding: 88px 32px;\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 40px;\">\n<div style=\"display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center;\">\n<span style=\"{{eyebrow}}\">{{t.offerTag}}</span>\n<h2 style=\"{{h2}}\"><span style=\"color: #193329;\">{{t.offerBlue}}</span> {{t.offerRest}}</h2>\n</div>\n<div style=\"width: 100%; display: flex; flex-wrap: wrap; justify-content: center; gap: 20px;\">\n<sc-for list=\"{{t.offer}}\" as=\"o\" hint-placeholder-count=\"6\">\n<div style=\"flex: 0 1 340px; min-width: 240px; box-sizing: border-box; background: #ffffff; border: 1px solid #e6e7ec; border-radius: 6px; padding: 28px; display: flex; flex-direction: column; gap: 12px;\">\n<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\" aria-hidden=\"true\"><circle cx=\"16\" cy=\"16\" r=\"16\" fill=\"#193329\"></circle><path d=\"M9.5 16.5l4.5 4.5 8.5-9\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>\n<h3 style=\"margin: 0; font-size: 18px; font-weight: 700; line-height: 1.3;\">{{o.title}}</h3>\n<p style=\"margin: 0; font-size: 16px; line-height: 1.55; color: #4b5b54;\">{{o.text}}</p>\n</div>\n</sc-for>\n</div>\n<div style=\"width: 100%; display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px;\">\n<div style=\"{{forStyle}} border-color: #193329;\">\n<h3 style=\"margin: 0; font-size: 15px; font-weight: 700; letter-spacing: 0.06em; text-transform: {{upper}}; color: #193329;\">{{t.forTitle}}</h3>\n<p style=\"margin: 0; font-size: 16px; line-height: 1.55;\">{{t.forText}}</p>\n</div>\n<div style=\"{{forStyle}} border-color: #193329;\">\n<h3 style=\"margin: 0; font-size: 15px; font-weight: 700; letter-spacing: 0.06em; text-transform: {{upper}};\">{{t.notTitle}}</h3>\n<p style=\"margin: 0; font-size: 16px; line-height: 1.55;\">{{t.notText}}</p>\n</div>\n</div>\n<a href=\"{{checkUrl}}\" style=\"{{ctaStyle}}\">{{t.cta}}</a>\n</div>\n</section>\n\n<section id=\"ueber-mich\" style=\"background: #ffffff; padding: 88px 32px;\">\n<div style=\"max-width: 1100px; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; gap: 56px;\">\n<div style=\"flex: 1 1 320px; max-width: 440px; margin: 0 auto; border: 4px solid #193329; background: #f6f7f8; display: flex; justify-content: center; align-items: flex-end; height: 460px; overflow: hidden; box-sizing: border-box;\">\n<img src=\"img/karim.webp\" alt=\"{{t.cutLeft}}\" style=\"display: block; height: 420px; width: auto; max-width: 100%; object-fit: contain; object-position: bottom center;\">\n</div>\n<div style=\"flex: 1 1 420px; display: flex; flex-direction: column; gap: 18px;\">\n<span style=\"{{eyebrow}} align-self: flex-start;\">{{t.aboutTag}}</span>\n<h2 style=\"{{h2}}\">{{t.aboutPre}} <span style=\"color: #193329;\">{{t.aboutName}}</span></h2>\n<sc-for list=\"{{t.story}}\" as=\"p\" hint-placeholder-count=\"2\">\n<p style=\"margin: 0; font-size: 16px; line-height: 1.65;\">{{p.text}}</p>\n</sc-for>\n<p style=\"margin: 0; font-size: 16px; line-height: 1.65; font-weight: 700;\">{{t.teamLine}}</p>\n<a href=\"https://www.instagram.com/yallafinanzen/\" target=\"_blank\" rel=\"noopener\" style=\"align-self: flex-start; font-weight: 700; font-size: 16px; color: #193329;\">{{t.igLink}} <span aria-hidden=\"true\" style=\"display: inline-block; transform: {{arrowFlip}};\">&rarr;</span></a>\n</div>\n</div>\n</section>\n\n<section id=\"termin\" style=\"background: #ffffff; padding: 88px 32px;\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 36px;\">\n<div style=\"display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center;\">\n\n<h2 style=\"{{h2}}\"><span style=\"color: #193329;\">{{t.termBlue}}</span> {{t.termRest}}</h2>\n</div>\n<div style=\"width: 100%; display: flex; flex-wrap: wrap; gap: 28px; align-items: flex-start;\">\n<div style=\"flex: 2 1 460px; display: flex; flex-direction: column; gap: 10px; min-width: 0;\">\n<div style=\"display: flex; flex-direction: column; align-items: center; gap: 14px; background: #ffffff; border: 4px solid #193329; padding: 32px; box-sizing: border-box; text-align: center; width: 100%; max-width: 560px;\"><h3 style=\"margin: 0; font-size: 24px; font-weight: 800; line-height: 1.3;\">{{t.funnelTitle}}</h3><p style=\"margin: 0; font-size: 15px; line-height: 1.6; color: #4b5b54;\">{{t.funnelText}}</p><a href=\"{{checkUrl}}\" style=\"display: inline-flex; align-items: center; justify-content: center; min-height: 56px; padding: 0 32px; border-radius: 999px; background: #f2614d; color: #ffffff; font-size: 17px; font-weight: 700; text-decoration: none;\">{{t.funnelBtn}}</a><span style=\"font-size: 13px; color: #4b5b54;\">{{t.reassure}}</span></div>\n<div style=\"display: none; flex-direction: column; gap: 10px;\">\n<p role=\"status\" style=\"margin: 0; font-size: 16px; line-height: 1.5; font-weight: 600;\">{{bkThanks}}</p>\n<span style=\"font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: {{upper}}; color: #193329;\">{{t.bkStep2}}</span>\n<div style=\"display: {{calGateDisplay}}; flex-direction: column; gap: 12px; padding: 20px; background: #ffffff; border: 4px solid #193329; box-sizing: border-box;\">\n<p style=\"margin: 0; font-size: 14px; line-height: 1.5; color: #4b5b54;\">{{t.calGateText}} <a href=\"datenschutz.html\" target=\"_blank\">{{t.bkPrivLink}}</a></p>\n<button type=\"button\" onClick=\"{{calLoad}}\" style=\"min-height: 52px; border-radius: 999px; border: none; background: #f2614d; color: #ffffff; font: inherit; font-weight: 700; font-size: 16px; cursor: pointer;\">{{t.calGateBtn}}</button>\n</div>\n<div style=\"display: {{calFrameDisplay}}; background: #ffffff; border: 4px solid #193329; box-sizing: border-box;\">\n<iframe src=\"{{calSrc}}\" title=\"{{t.calTitle}}\" loading=\"lazy\" style=\"display: block; width: 100%; height: 700px; border: 0;\"></iframe>\n</div>\n<a href=\"{{calLinkUrl}}\" target=\"_blank\" rel=\"noopener\" style=\"display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 8px 20px; text-align: center; box-sizing: border-box; border-radius: 999px; border: 2px solid #193329; color: #193329; font-weight: 700; font-size: 15px; text-decoration: none;\">{{t.calLink}}</a>\n</div>\n</div>\n<div style=\"flex: 1 1 300px; display: flex; flex-direction: column; gap: 20px;\">\n<figure style=\"margin: 0; background: #ffffff; border: 1px solid #e6e7ec; border-radius: 6px; padding: 24px; display: flex; flex-direction: column; gap: 12px;\">\n<span aria-hidden=\"true\" style=\"color: #f2a516; font-size: 17px; letter-spacing: 3px;\">\u2605\u2605\u2605\u2605\u2605</span>\n<blockquote style=\"margin: 0; font-size: 16px; line-height: 1.6;\">{{top.quote}}</blockquote>\n<figcaption style=\"font-size: 14px;\"><strong>{{top.name}}</strong> \u00b7 {{top.role}}</figcaption>\n</figure>\n\n<div style=\"display: flex; flex-direction: column; gap: 10px;\">\n<span style=\"font-size: 15px; color: #4b5b54;\">{{t.waText}}</span>\n<a href=\"https://wa.me/491631549878\" style=\"display: inline-flex; align-items: center; justify-content: center; min-height: 52px; border-radius: 999px; border: 2px solid #193329; color: #193329; font-weight: 700; font-size: 15px; text-decoration: none;\">{{t.waBtn}}</a>\n</div>\n<div style=\"background: #ffffff; border: 1px solid #e6e7ec; border-radius: 6px; padding: 24px; display: flex; flex-direction: column; gap: 14px;\">\n<h3 style=\"margin: 0; font-size: 17px; font-weight: 700;\">{{t.cbTitle}}</h3>\n<p style=\"margin: 0; font-size: 15px; line-height: 1.5; color: #4b5b54;\">{{t.telText}}</p>\n<a href=\"tel:+491631549878\" dir=\"ltr\" style=\"display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; border-radius: 999px; background: #1a1b2c; color: #ffffff; font-weight: 700; font-size: 16px; text-decoration: none;\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z\"></path></svg>{{t.telNum}}</a>\n<span style=\"font-size: 14px; color: #4b5b54; text-align: center;\">{{t.telHours}}</span>\n</div>\n</div>\n</div>\n</div>\n</section>\n\n<section id=\"faq\" style=\"background: #ffffff; padding: 88px 32px;\">\n<div style=\"max-width: 860px; margin: 0 auto; display: flex; flex-direction: column; gap: 36px;\">\n<h2 style=\"{{h2}} text-align: center;\">{{t.faqPre}} <span style=\"color: #193329;\">{{t.faqBlue}}</span></h2>\n<div style=\"display: flex; flex-direction: column;\">\n<sc-for list=\"{{t.faqs}}\" as=\"f\" hint-placeholder-count=\"6\">\n<details style=\"border-bottom: 2px dotted #193329; padding: 22px 0;\">\n<summary style=\"display: flex; justify-content: space-between; align-items: center; gap: 16px; font-size: 18px; font-weight: 700;\">{{f.q}}<span class=\"faq-plus\" aria-hidden=\"true\" style=\"flex: none; font-size: 28px; font-weight: 400; line-height: 1; color: #193329; transition: transform .2s;\">+</span></summary>\n<p style=\"margin: 14px 0 0; font-size: 16px; line-height: 1.6; color: #4b5b54;\">{{f.a}}</p>\n</details>\n</sc-for>\n</div>\n<p id=\"guide\" style=\"display: {{gdBoxDisplay}}; margin: 0; text-align: center; font-size: 16px; color: #4b5b54;\">{{t.guideText}} <a href=\"#guide-box\" onClick=\"{{gdOpen}}\" style=\"font-weight: 700;\">{{t.guideLink}} {{cur.guide}}</a></p>\n<div style=\"display: flex; justify-content: center;\"><a href=\"{{checkUrl}}\" style=\"{{ctaStyle}}\">{{t.cta}}</a></div>\n</div>\n</section>\n\n<footer class=\"site-footer\" style=\"background: #1b1c2c; color: #c9ccd6; padding: 48px 32px;\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 24px; font-size: 14px; line-height: 1.6;\">\n<div style=\"display: flex; flex-direction: column; gap: 10px;\">\n<span style=\"display: flex; align-items: center; gap: 10px; color: #ffffff;\"><svg width=\"26\" height=\"18\" viewBox=\"0 0 30 20\" aria-hidden=\"true\"><path d=\"M3 13L8 6L13 13Z\" fill=\"#f3efe6\"/><path d=\"M17 13L22 7L27 13Z\" fill=\"#f3efe6\"/><path d=\"M8 13L15 2.5L22 13Z\" fill=\"#ffffff\"/><path d=\"M15 2.5L22 13H15Z\" fill=\"#e2ddd2\"/><rect x=\"1\" y=\"13\" width=\"28\" height=\"2\" fill=\"#111\"/><rect x=\"1\" y=\"15\" width=\"28\" height=\"2\" fill=\"#dd0000\"/><rect x=\"1\" y=\"17\" width=\"28\" height=\"2\" fill=\"#ffce00\"/></svg><strong style=\"font-weight: 800; letter-spacing: 0.02em; text-transform: uppercase;\">Yalla Finanzen</strong></span>\n<span>{{t.footAddr}}</span>\n<span dir=\"ltr\"><a href=\"tel:+491631549878\" style=\"color: #ffffff;\">0163 1549878</a> \u00b7 <a href=\"mailto:karimelmaimouny@gmail.com\" style=\"color: #ffffff;\">karimelmaimouny@gmail.com</a></span>\n<span>{{t.footReg}}</span>\n<span>{{t.footGuides}}: <a href=\"{{t.fg1h}}\" style=\"color: #ffffff;\">{{t.fg1}}</a> \u00b7 <a href=\"{{t.fg2h}}\" style=\"color: #ffffff;\">{{t.fg2}}</a> \u00b7 <a href=\"{{t.fg3h}}\" style=\"color: #ffffff;\">{{t.fg3}}</a> \u00b7 <a href=\"{{t.fg4h}}\" style=\"color: #ffffff;\">{{t.fg4}}</a></span>\n</div>\n<nav aria-label=\"Rechtliches\" style=\"display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start;\">\n<a href=\"impressum.html\" style=\"color: #ffffff;\">{{t.footImp}}</a>\n<a href=\"datenschutz.html\" style=\"color: #ffffff;\">{{t.footPriv}}</a>\n<a href=\"erstinformation.html\" style=\"color: #ffffff;\">{{t.footInfo}}</a>\n</nav>\n</div>\n</footer>\n\n\n\n<div class=\"sticky-cta\" style=\"position: fixed; left: 0; right: 0; bottom: 0; padding: 12px 16px; background: #ffffff; border-top: 1px solid #e6e7ec; z-index: 19;\">\n<a href=\"{{checkUrl}}\" style=\"flex: 1; display: flex; align-items: center; justify-content: center; min-height: 52px; border-radius: 999px; background: #f2614d; color: #ffffff; font-weight: 700; font-size: 16px; text-decoration: none;\">{{t.ctaShort}}</a>\n</div>\n\n</div>\n";
// Kleine Laufzeit, die den Entwurf ohne Design-Werkzeug im Browser darstellt.
var ylHandlers = [];
var ylComp = null;
var ylQueued = false;

function DCLogic(props) { this.props = props || {}; this.state = {}; }
DCLogic.prototype.setState = function (o) { Object.assign(this.state, o); ylSchedule(); };

function ylGet(scope, p) {
  return p.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
}
function ylEsc(v) {
  if (v == null) return '';
  return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function ylSubst(str, scope) {
  return str
    .replace(/onClick="\{\{([^}]+)\}\}"/g, function (m, p) { ylHandlers.push(ylGet(scope, p.trim())); return 'data-yl-click="' + (ylHandlers.length - 1) + '"'; })
    .replace(/\{\{([^}]+)\}\}/g, function (m, p) { return ylEsc(ylGet(scope, p.trim())); });
}
function ylRender(str, scope) {
  var out = '', i = 0;
  for (;;) {
    var s = str.indexOf('<sc-for', i);
    if (s < 0) { out += ylSubst(str.slice(i), scope); break; }
    out += ylSubst(str.slice(i, s), scope);
    var tagEnd = str.indexOf('>', s), tag = str.slice(s, tagEnd + 1);
    var list = tag.match(/list="\{\{([^}]+)\}\}"/)[1].trim(), as = tag.match(/as="([^"]+)"/)[1];
    var depth = 1, j = tagEnd + 1;
    while (depth) {
      var o = str.indexOf('<sc-for', j), c = str.indexOf('</sc-for>', j);
      if (o >= 0 && o < c) { depth++; j = o + 7; } else { depth--; j = c + 9; }
    }
    var inner = str.slice(tagEnd + 1, j - 9);
    (ylGet(scope, list) || []).forEach(function (item) { var sc = Object.create(scope); sc[as] = item; out += ylRender(inner, sc); });
    i = j;
  }
  return out;
}
function ylSchedule() {
  if (ylQueued) return;
  ylQueued = true;
  (window.requestAnimationFrame || setTimeout)(function () { ylQueued = false; ylPaint(); });
}
function ylPaint() {
  var vals = ylComp.renderVals();
  ylHandlers = [];
  var html = ylRender(window.YL_TPL, vals);
  var root = document.getElementById('app');
  morphdom(root, '<div id="app">' + html + '</div>', {
    onBeforeElUpdated: function (from, to) {
      var t = from.tagName;
      // Eingaben der Besucher nicht überschreiben
      if (t === 'INPUT' || t === 'SELECT' || t === 'TEXTAREA') return false;
      if (t === 'DETAILS' && from.open) to.setAttribute('open', '');
      return true;
    }
  });
  if (vals.lang) document.documentElement.lang = vals.lang;
  if (vals.dir) document.documentElement.dir = vals.dir;
}
window.ylSend = function (form, data) {
  data['form-name'] = form;
  data.zeit = new Date().toISOString();
  data.datenschutz_stand = '2026-11'; // Stand der Datenschutzerklärung, für den Einwilligungsnachweis
  // Fehler zeigt lead-send.js als Hinweis mit WhatsApp/Telefon an
  return window.ylPostLead(data);
};
function ylStart(Comp) {
  ylComp = new Comp({});
  try {
    var m = window.location.search.match(/[?&]lang=(de|ar|en)/i);
    ylComp.state.lang = m ? m[1].toLowerCase() : 'ar'; // Standard: Arabisch (Karim 2026-12-01)
  } catch (e) {}
  var root = document.getElementById('app');
  root.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-yl-click]');
    if (!el) return;
    var f = ylHandlers[+el.getAttribute('data-yl-click')];
    if (typeof f !== 'function') return;
    e.preventDefault();
    f({ currentTarget: el, target: e.target, nativeEvent: e, preventDefault: function () {} });
  });
  root.addEventListener('submit', function (e) {
    e.preventDefault();
    var b = e.target.querySelector('[data-yl-click]');
    if (b) b.click();
  });
  ylPaint();
  document.documentElement.classList.remove('yl-pre');
  // Sprungziel aus dem Link: #bewertungen oder ?ziel=bewertungen (Instagram-Link /bewertungen).
  // Mehrmals nachscrollen, weil Bilder/Schrift/Video spaeter laden und die Seite verschieben; stoppt, sobald der Besucher selbst scrollt.
  var zielM = window.location.search.match(/[?&]ziel=([a-z0-9-]+)/i);
  var zielId = zielM ? zielM[1] : window.location.hash.slice(1);
  var target = zielId && document.getElementById(zielId);
  if (target) {
    var userMoved = false;
    var stopAuto = function () { userMoved = true; };
    ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { window.addEventListener(ev, stopAuto, { passive: true, once: true }); });
    var jump = function () { if (!userMoved) { var t = document.getElementById(zielId); if (t) t.scrollIntoView(); } };
    [50, 400, 1200, 2600, 4000].forEach(function (ms) { setTimeout(jump, ms); });
    window.addEventListener('load', jump);
  }
}


// Themen-Videos (Leiste über den Guides): Datei in videos/ legen und Namen eintragen, z. B. 'videos/krankenkasse-ar.mp4'.
// Pro Sprache möglich: { ar: '...', en: '...' }. Leere Themen zeigen keinen Video-Kasten.
// Link zum Google-Unternehmensprofil eintragen; erst dann erscheint "Alle Bewertungen auf Google ansehen".
var GOOGLE_REVIEWS_URL = '';
// Startseite: Video von Karim (Datei in videos/ legen), z. B. 'videos/karim-start.mp4' oder pro Sprache { ar: '...', de: '...', en: '...' }.
// Freie Termine diese Woche (kleiner Coral-Hinweis unter dem Haupt-Button und im Termin-Funnel)
var WEEK_SLOTS = 6;
var HOME_VIDEO = '';
// "Wie wir arbeiten": Kacheln erscheinen erst, wenn ein Wert eingetragen ist (nur echte Zahlen eintragen).
var HOME_FACTS = { years: '10+', clients: '1.200+', provenExpertUrl: '', provenExpertScore: '' };
var SOCIAL_LINKS = { instagram: 'https://www.instagram.com/yallafinanzen/', tiktok: '', facebook: '' };

var TOPIC_VIDEOS = { krankenkasse: '', vermoegen: '', rente: '', bu: '', immobilien: '' };
class Component extends DCLogic {
constructor(props) {
super(props);
// Thema aus dem Link: ?thema=krankenkasse | vermoegen | rente | bu | immobilien
var landing = 5;
try {
var q = (window.location.search + '&' + window.location.hash).toLowerCase();
var m = q.match(/thema=([a-z]+)/);
var map = { krankenkasse: 0, kv: 0, vermoegen: 1, etf: 1, rente: 2, bu: 3, immobilien: 4 };
if (m && map[m[1]] !== undefined) landing = map[m[1]];
} catch (e) {}
this.state = { lang: 'de', topic: landing % 5, landing: landing, bk: 'form', bkName: '', bkEmail: '', lead: null, gdOpen: false, gdDone: {} };
}
renderVals() {
var texts = {
de: {
funnelTitle: 'Dein kostenloser Termin in 1 Minute', funnelText: 'Beantworte ein paar kurze Fragen, dann melde ich mich persönlich bei dir.', funnelBtn: 'Kostenlosen Termin vereinbaren', promoTag: 'NEU', promoBold: 'Finanzberatung jetzt auch auf Arabisch:', promoRest: 'Sichere dir deinen kostenlosen Finanz-Check',
navStart: 'Start', navTopicsLabel: 'Themen', navTopics: ['Krankenkasse', 'Vermögen', 'Rente', 'Einkommenssicherung', 'Immobilien'],
ctaShort: 'Ich bin bereit zu investieren', cta: 'Ich bin bereit zu investieren',
variants: [
{ h1: 'Willst du die optimale Krankenkasse für dich finden?', sub: 'Lass dich von dem Team beraten, das jährlich über 1.000 Menschen bei ihrer Krankenversicherung unterstützt.', cta: 'Ich will in die PKV' },
{ h1: 'Willst du dein Geld vor Inflation schützen?', sub: 'Lass dich von dem Team beraten, das jährlich über 1.000 Menschen bei ihrem Vermögensaufbau unterstützt.', cta: 'Ich bin bereit zu investieren' },
{ h1: 'Möchtest du genau wissen, wie viel Rente du bekommst?', sub: 'Lass dich von dem Team beraten, das jährlich über 1.000 Menschen bei ihrer Altersvorsorge unterstützt.', cta: 'Ich will meine Rentenlücke kennen' },
{ h1: 'Willst du dein Einkommen für mehr Sicherheit absichern?', sub: 'Lass dich von dem Team beraten, das jährlich über 1.000 Menschen bei ihrer Absicherung unterstützt.', cta: 'Ich will mich absichern' },
{ h1: 'Willst du wissen, wie du eine Immobilie kaufst?', sub: 'Lass dich von dem Team beraten, das jährlich über 1.000 Menschen auf dem Weg zur eigenen Immobilie unterstützt.', cta: 'Ich will meine eigene Wohnung' },
{ h1: "Willst du dein Geld in Deutschland schützen und investieren?", sub: "Lass dich von dem Team beraten, das jährlich über 1.000 Menschen bei Absicherung, Vorsorge und Vermögensaufbau unterstützt.", cta: "Ich bin bereit zu investieren" }
],
h1: 'Willst du die optimale Krankenkasse für dich finden?',
sub: 'Lass dich von dem Team beraten, das jährlich über 1.000 Menschen bei ihrer Krankenversicherung unterstützt.',
reassure: 'Kostenlos · 30 Minuten · auf Arabisch, Deutsch oder Englisch',
cutLeft: 'Karim Adel, Gründer von Yalla Finanzen',
cutRight: 'Linda, Co-Founderin und Senior-Beraterin von Yalla Finanzen',
cutMobile: '[Handy: ein gemeinsames freigestelltes Foto, z. B. du und dein Team]',
statsLabel: 'Zahlen',
stats: [
{ num: '1.000+', label: 'Beratungsgespräche' },
{ num: '10 Mio. €+', label: 'Betreutes Vermögen' },
{ num: '4,9 ★', label: 'aus 95+ Google-Bewertungen' },
{ num: '3', label: 'Sprachen' }
],
vidBlue: 'Kurz erklärt:', vidRest: 'deine Finanzthemen',
topics: [
{ label: 'Krankenversicherung', text: 'Die falsche Wahl am Anfang kann dich über die Jahre viel Geld kosten, und der Weg zurück ist oft versperrt. Welche Variante zu dir passt, rechnen wir im Termin durch.', ph: 'Video folgt in Kürze' , guide: 'In 5 Minuten wissen, ob du zu viel für deine Krankenkasse zahlst' },
{ label: 'Vermögensaufbau', text: 'Geld, das nur auf dem Konto liegt, verliert jedes Jahr an Kaufkraft. Wie dein Plan dagegen aussieht, besprechen wir im Termin.', ph: 'Video folgt in Kürze' , guide: 'Raus vom Konto: In 6 Schritten zu deinem ersten ETF-Sparplan' },
{ label: 'Altersvorsorge', text: 'Die gesetzliche Rente ersetzt nur einen Teil deines letzten Gehalts. Wie groß deine Lücke ist und wie du sie schließt, zeigen wir dir im Termin.', ph: 'Video folgt in Kürze' , guide: 'Deine Rentenlücke: Der 10-Minuten-Check' },
{ label: 'Einkommenssicherung', text: 'Wenn du nicht mehr arbeiten kannst, fällt dein Einkommen weg, aber deine Kosten bleiben. Ob du richtig abgesichert bist, prüfen wir im Termin.', ph: 'Video folgt in Kürze' , guide: 'Was dir fehlt, wenn du nicht mehr arbeiten kannst: Der 5-Minuten-Check' },
{ label: 'Immobilien', text: 'Banken prüfen Expats oft strenger, und wer die Regeln nicht kennt, zahlt drauf oder wird abgelehnt. Wie du trotzdem zur eigenen Wohnung kommst, besprechen wir im Termin.', ph: 'Video folgt in Kürze', guide: 'Als Expat zur eigenen Wohnung: Prüf in 10 Minuten, ob du bereit bist' }
],
play: 'Video abspielen',
offerTag: 'Der 30-Min-Finanz-Check', offerBlue: 'Das bekommst du', offerRest: 'in 30 Minuten',
offer: [
{ title: 'Krankenkassen-Check', text: 'Gesetzlich oder privat: Wir rechnen durch, was sich für dich lohnt, bevor du dich festlegst.' },
{ title: 'Dein Vermögens-Fahrplan', text: 'Wie viel du monatlich investierst, wie lange und mit welcher Struktur.' },
{ title: 'BU-Check', text: 'Bist du richtig abgesichert, falls du nicht mehr arbeiten kannst? Ja oder nein.' },
{ title: 'Deine Rentenlücke in Euro', text: 'Berechnet auf dein Gehalt, damit du weißt, was dir im Alter fehlt.' },
{ title: 'Alles schriftlich', text: 'Nach dem Gespräch bekommst du deine Zusammenfassung als PDF.' }
],
forTitle: 'Für wen das ist', forText: 'Ärzte, Ingenieure und Lehrer in Deutschland mit gutem Einkommen, die ihr Geld endlich planen wollen.',
notTitle: 'Für wen das nicht ist', notText: 'Wer schnell reich werden will oder Aktientipps sucht.',
revBlue: 'Echte Stimmen', revRest: 'von Ärzten und Ingenieuren',
reviews: [
{ quote: '„Als arabischer Arzt in Deutschland war ich unsicher, wie ich PKV, Altersvorsorge und Vermögensaufbau sinnvoll verbinden kann. Besonders wichtig war mir, dass meine familiären Verpflichtungen und meine internationale Lebenssituation berücksichtigt werden. Die Beratung war verständlich strukturiert und ohne Druck. Heute weiß ich genau, welche Schritte ich als Nächstes gehen muss.“', name: 'Ali Z.', role: 'Arzt, Tübingen' },
{ quote: '„Vor der Beratung hatte ich verschiedene Sparverträge, aber keinen klaren Plan. Karim hat mit mir meine Ziele, meinen monatlichen Spielraum und meine Risikobereitschaft analysiert. Jetzt habe ich eine verständliche Strategie für Rücklagen, den langfristigen Vermögensaufbau und meine finanzielle Zukunft in Deutschland.“', name: 'Moneeb A.', role: 'Ingenieur, Stuttgart' },
{ quote: '„Ich wollte in Deutschland eine Immobilie kaufen, wusste aber nicht, wie viel Eigenkapital sinnvoll ist […]. Die Beratung hat mir geholfen, die […] Absicherung und langfristige Belastung realistisch einzuschätzen. Es war super, mit Karim zu arbeiten. Ich kann ihn nur weiterempfehlen.“', name: 'Habiba T.', role: 'Lehrerin, München' },
{ quote: '„Als Expat war es für mich besonders hilfreich, dass die komplexen deutschen Finanz- und Versicherungsthemen verständlich erklärt wurden. Auch die Kommunikation auf Arabisch, Englisch und Deutsch hat vieles einfacher gemacht. Ich hatte zum ersten Mal das Gefühl, meine finanziellen Entscheidungen wirklich zu verstehen.“', name: 'Ahmed H.', role: 'Tischtennis-Bundesligaspieler, Mannheim' },
{ quote: "„Meine Erfahrung mit Karim war wirklich besonders. Ich hatte das Gefühl, dass jeder Schritt auf meine Bedürfnisse zugeschnitten war, keine vorgefertigten Floskeln. Ich bin mit einem klareren Blick und einem Plan rausgegangen, dem ich mit Vertrauen folgen kann. Auch nach dem Termin war er immer da und hat freundlich und aufmerksam geantwortet. Ich empfehle ihn von Herzen.“", name: "Ismail B.", role: "Nachricht an Karim" },
{ quote: "„Ich möchte Karim von Herzen danken. Vom ersten Gespräch bis zum Schluss war er für mich da: geduldig, professionell und immer bereit, meine Fragen zu beantworten. Er hat wirklich zugehört und alles um meine Situation herum aufgebaut, keinen Plan von der Stange. Ich habe mich die ganze Zeit sicher und verstanden gefühlt. Ich empfehle Karim jedem, der ehrliche Finanzberatung und echte Unterstützung sucht.“", name: "Mohammed D.", role: "Nachricht an Karim" },
{ quote: "„Guten Abend Karim, vielen Dank für deine Zeit und deine Erfahrung. Ehrlich, das ist keine Werbung, aber ich wollte dir danken, weil du mir wirklich helfen wolltest und die Informationen schön und einfach rüberbringst. Ich wünsche dir viel Erfolg, bis du die größte Investmentfirma hast.“", name: "Ahmed H.", role: "Nachricht an Karim" },
{ quote: "„Ehrlich gesagt war ich skeptisch. Ich habe Karim im Webinar gesehen und dachte, ich probiere es. Er erklärt ohne Umschweife und ohne Druck. Ich verstehe meine Situation jetzt besser, und das reicht mir. Ich empfehle ihn.“", name: "Ahmed B.", role: "Nachricht an Karim" },
{ quote: "„Meine Frau und ich sind sehr glücklich über den respektvollen und professionellen Umgang mit dir, Karim. Du hast uns jeden Schritt mit viel Geduld erklärt. Besonders aufgefallen ist mir: Als du gemerkt hast, dass wir einen vierten Termin brauchen, hast du ihn von dir aus ohne Aufpreis gemacht, obwohl wir nur drei gebucht hatten. Man hat Glück, wenn man einen so hervorragenden Berater findet, der sein Handwerk versteht.“", name: "Anonym", role: "Nachricht an Karim" },
{ quote: "„Der Termin mit Karim war sehr hilfreich und voller Informationen. Er hat mir Investmentfonds klarer und einfacher erklärt als alles, was ich vorher gehört hatte. Ich bin mit einem Plan rausgegangen und verstehe jetzt wirklich, wie man langfristig ein Depot aufbaut. Der Termin war gut strukturiert und angenehm, ich hatte das Gefühl, in sicheren Händen zu sein.“", name: "Khalid H.", role: "Nachricht an Karim" },
{ quote: "„Hallo Karim, ich wollte mich herzlich für deinen Einsatz bedanken und dafür, dass du dein Wissen über ETFs so offen teilst. Ich kam mit vielen Fragen, und du hast jede davon so klar und einfach wie möglich beantwortet. Nebenbei habe ich viel Neues gelernt. Es war mir eine Freude, dich kennenzulernen, wir bleiben auf jeden Fall in Kontakt.“", name: "Mohammed K.", role: "Nachricht an Karim" },
{ quote: "„Vielen Dank, Karim, für die Beratung. Der Termin hat uns wirklich geholfen, vor allem beim Sparen für unseren Sohn. Wir sind sehr gespannt auf das Ergebnis in ein paar Jahren. Ehrlich gesagt haben uns unsere Eltern immer vor dem Investieren gewarnt, der Rat war immer: „Kauft Gold.“ Nach dem Termin mit dir sind wir uns in unserer Entscheidung viel sicherer.“", name: "Omar H.", role: "Nachricht an Karim" },
{ quote: "„Guten Abend Karim, vielen Dank für die tollen Einheiten. Sie waren wirklich sehr hilfreich, und du hast mir das Wesentliche gegeben. Ich habe viele Videos von Leuten gesehen, die seit Jahrzehnten über ETFs sprechen, und ehrlich gesagt verstehe ich zum ersten Mal, was das ist und wie man richtig investiert, und zwar durch dich. Nochmals danke, wir bleiben in Kontakt.“", name: "Anonym", role: "Nachricht an Karim" },
{ quote: "„Der Termin mit Karim war einer der besten, die ich je hatte. Beim Thema Investmentfonds war ich völlig verloren, und er hat es mir einfach und praktisch erklärt, bis ich es wirklich verstanden habe. Ich bin mit einem klaren Plan für ein langfristiges Depot rausgegangen und hatte das Gefühl, dass sich jemand ernsthaft um mein Wohl kümmert. Danke, Karim.“", name: "Wahid R.", role: "Nachricht an Karim" },
{ quote: "„Danke und Anerkennung an dich, Karim. Das Training mit dir war sehr gut und hat Spaß gemacht. Ich habe viel über finanzielle Freiheit und Investieren gelernt und darüber, wie ich meine Prioritäten für das Leben in Deutschland setze. Vielen Dank, und hoffentlich sehen wir uns in einem neuen Training oder Kurs.“", name: "Ahmed S.", role: "Nachricht an Karim" },
{ quote: "„Hallo Karim, ehrlich danke für deine Mühe, und das ist nicht übertrieben. Deine Erfahrung merkt man, und deine Art zu erklären macht jede Information einfach, egal wie schwer sie ist. Meine Frau und ich sind beide entspannt und mit viel mehr Verständnis rausgegangen. Danke von Herzen.“", name: "Ismail S.", role: "Nachricht an Karim" },
{ quote: "„Danke für deine Zeit, Karim! Deine Art zu erklären ist einfach und verständlich, und du gibst das Wichtige ohne langes Drumherum. Vom ersten Moment an war es ein sehr hilfreicher Schritt, und ich empfehle es allen. Wer mit dir anfängt, bereut es nie. Danke von Herzen, ich bin sehr froh, dich kennengelernt zu haben.“", name: "Anonym", role: "Nachricht an Karim" },
{ quote: "„Guten Morgen Karim, die Termine haben mir sehr gefallen und viel gebracht. Ich verstehe jetzt genau, was ETFs, Aktien und die anderen Begriffe bedeuten, die mir vorher fremd waren. Vielen Dank für den respektvollen Umgang und die ausführlichen Erklärungen. Nichts ersetzt solche Termine mit jemandem, der eine Idee genau so rüberbringt, wie sie ist.“", name: "Ibrahim Sh.", role: "Nachricht an Karim" },
{ quote: "„Vielen Dank, Karim. Endlich habe ich alles verstanden, und ich kann kaum glauben, dass ich wirklich angefangen habe zu investieren! Die Termine waren super, und du hast dir immer Zeit für mich genommen.“", name: "Omar S.", role: "Nachricht an Karim" },
{ quote: "„Karim, meine Erfahrung mit dir war wirklich ausgezeichnet. Schon als ich dich zum ersten Mal im Webinar gesehen habe, hatte ich das Gefühl, dass du mir nahe bist und kein fremder Berater, der den Termin schnell abhaken und Geld kassieren will. Deine Erklärungen waren klar und einfach, und ich hatte das Gefühl, dir vertrauen zu können. Das ist mir am wichtigsten. Hoffentlich sehen wir uns wieder, und sei es auf eine heiße Schokolade.“", name: "Mahmud W.", role: "Nachricht an Karim" }
],
revLink: 'Alle Bewertungen auf Google ansehen', revNote: 'Die Bewertungen stammen aus unserem Google-Unternehmensprofil (teils gekürzt oder übersetzt) und von Menschen, die wir beraten haben. Ob jede Bewertung auf Google von einer Kundin oder einem Kunden stammt, prüfen wir nicht technisch.',
heroSecond: "So läuft die Beratung ab",
heroSecondHref: "/beratung/de",
homeVidTag: "Karim erklärt in 2 Minuten, wie wir helfen",
themesTag: "Unsere Themen",
themesBlue: "Worum wir",
themesRest: "uns kümmern",
themesMore: "Mehr erfahren",
themes: [{"num": "01", "title": "Vermögensaufbau", "text": "Mit ETFs investierst du in die ganze Weltwirtschaft. Damit dein Geld vor Inflation geschützt ist, und zwar halal, ist es auf sehr viele Anlagen verteilt.", "href": "/vermoegensaufbau-heidelberg/", "icon": "img/icons/etf.svg"}, {"num": "02", "title": "Altersvorsorge", "text": "Die gesetzliche Rente allein reicht meist nicht. Wir rechnen aus, wie groß deine Lücke ist und wie du sie schließt.", "href": "/altersvorsorge-heidelberg/", "icon": "img/icons/rente.svg"}, {"num": "03", "title": "Krankenversicherung", "text": "GKV oder PKV? Wir rechnen beide Wege durch, auch das, was im Alter auf dich zukommt.", "href": "/krankenversicherung-heidelberg/", "icon": "img/icons/gesundheit.svg"}, {"num": "04", "title": "Kindervorsorge", "text": "Ziel: 50.000 € bis zum 18. Geburtstag deines Kindes. Wir zeigen dir, mit welcher Sparrate du dorthin kommen kannst.", "href": "/kindervorsorge-heidelberg/", "icon": "img/icons/kind.svg"}, {"num": "05", "title": "Weitere Versicherungen", "text": "Oft fängt es mit einer einzigen Frage an. Wir schauen auch auf deine anderen Verträge:", "items": ["Haftpflicht", "Rechtsschutz", "Hausrat", "Kfz-Versicherung"], "href": "#check", "more": "Termin anfragen", "icon": "img/icons/schirm.svg"}, {"num": "06", "title": "Zulagen vom Staat", "text": "Bis zu 540 € im Jahr vom Staat geschenkt, wenn du in Deutschland investierst, plus bis zu 300 € pro Kind. Lass dein Geld nicht auf dem Konto liegen.", "href": "/staatliche-zulagen-heidelberg/", "icon": "img/icons/geschenk.svg"}, {"num": "07", "title": "Berufsunfähigkeit", "text": "Ohne Einkommen wird es schnell eng. Wir prüfen, ob deins abgesichert ist, falls du nicht mehr arbeiten kannst.", "href": "/berufsunfaehigkeit-heidelberg/", "icon": "img/icons/einkommen.svg"}, {"num": "08", "title": "Immobilien als Kapitalanlage", "text": "Eine Wohnung bar kaufen und vermieten, ganz ohne Kredit und ohne Zinsen. Wir zeigen dir die ganze Rechnung.", "href": "#check", "thema": "immobilien", "icon": "img/icons/immobilie.svg"}],
howTag: "Wie wir arbeiten",
howText: [["Wir beraten dich auf Arabisch, Deutsch oder Englisch: am Telefon, ", {"hl": "online per Video"}, " oder in unserem Büro in Heidelberg. Wir nehmen uns Zeit, bis du alles ", {"hl": "verstanden"}, " hast."], ["Erst dann wird etwas umgesetzt, und den Papierkram erledigen wir für dich."]],
howMore: "Mehr anzeigen",
howMoreText: ["Unser Fokus liegt auf Menschen mit arabischen Wurzeln, die in Deutschland gut verdienen, aber das System hier nie richtig erklärt bekommen haben: Ärzte, Ingenieure und Lehrer.", "Wir schauen auf das ganze Bild: Krankenversicherung, Absicherung deines Einkommens, Altersvorsorge und Vermögensaufbau. Du bekommst alles schriftlich und entscheidest in Ruhe."],
followTag: "Folge uns",
followText: "Kurze Finanz-Tipps für Araber in Deutschland",
factPeLabel: "Top-Bewertungen",
factPeSub: "bei ProvenExpert",
factClientsLabel: "Kunden vertrauen uns",
factClientsSub: "beraten und betreut",
factYearsLabel: "Jahre Erfahrung",
factYearsSub: "in der Finanzberatung",
revSwipe: "unserer Kunden. Wische für mehr.",
revCount: "16 echte Nachrichten",
revReadMore: "Weiterlesen",
revPrevLabel: "Vorherige Bewertung",
revNextLabel: "Nächste Bewertung",
uspTag: "Deine Vorteile",
uspBlue: "Das zeichnet",
uspRest: "unsere Beratung aus",
usps: [{"title": "Keine Kosten für dich", "text": "Die Beratung kostet dich nichts. Entscheidest du dich für einen Vertrag, zahlt die Gesellschaft die Provision, nicht du."}, {"title": "Wir arbeiten für dich", "text": "Wir nehmen uns Zeit für deine Fragen, erklären alles in deiner Sprache und bleiben auch nach dem Abschluss dein Ansprechpartner."}, {"title": "Keine versteckten Extras", "text": "Alle Kosten eines Vertrags siehst du vorher schwarz auf weiß. Keine Überraschungen."}, {"title": "Null Druck, dein Tempo", "text": "Du bekommst alles schriftlich und entscheidest in Ruhe, ob und wann du etwas umsetzt."}],
stepsMore: "Ablauf im Detail ansehen",
igLink: "Folge mir auf Instagram: @yallafinanzen",
stepsBlue: "So läuft", stepsRest: "die Beratung ab",
steps: [
{ num: "1", title: "Formular ausfüllen", text: "Unten Vorname und Nummer eintragen und Termin wählen. Dauert eine Minute." },
{ num: "2", title: "Erstgespräch & Analyse", text: "30 Minuten am Telefon, per Video oder im Büro in Heidelberg. Wir schauen auf Job, Familie und bestehende Verträge." },
{ num: "3", title: "Konzept & Vergleich", text: "Du bekommst deinen persönlichen Plan, verständlich erklärt und als PDF." },
{ num: "4", title: "Fragen & Umsetzung", text: "Du stellst jede Frage. Umgesetzt wird erst, wenn alles klar ist, und den Papierkram erledigen wir." },
{ num: "5", title: "Betreuung danach", text: "Heirat, Kind, neuer Job: Du behältst einen festen Ansprechpartner." }
],
aboutTag: 'Yalla Finanzen', aboutPre: "Über", aboutName: "mich",
story: [
{ text: "Ich bin Karim Adel, Gründer von Yalla Finanzen. Deutscher mit arabischen Wurzeln, aber ich habe nicht immer hier gelebt." },
{ text: "Ich weiß, wie es sich anfühlt, in einem fremden Land Briefe von Krankenkasse, Rentenversicherung und Finanzamt zu bekommen und kein Wort zu verstehen. Genau deshalb habe ich Yalla Finanzen gegründet." },
{ text: "Heute erkläre ich Ärzten, Ingenieuren und Lehrern das deutsche Finanzsystem in ihrer Sprache, und der Papierkram wird für sie erledigt. Effizient und ohne Stress." }
],
teamLine: 'Mit meinem Team in Heidelberg betreuen wir mittlerweile über 10 Millionen Euro Vermögen.',
scarcity: '',
termBlue: 'Wähle deinen Termin', termRest: 'für den Finanz-Check',
calTitle: 'Termin für deinen Finanz-Check wählen', calLink: 'Kalender lädt nicht? Hier direkt deinen Termin wählen',
promiseTitle: 'Unser Versprechen', promiseText: 'Wenn du nach dem Gespräch nichts Neues gelernt hast, sag es uns, und wir spenden 50 € an einen Zweck deiner Wahl.',
waText: 'Lieber schreiben?', waBtn: 'Schreib uns auf WhatsApp',
gdTitle: 'Gib deine Nummer ein und hol dir den Guide sofort', gdConsent: 'Ich erhalte den Guide kostenlos und willige ein, dass Yalla Finanzen (Linda Polatschek und Karim Adel) mich telefonisch, per WhatsApp oder per E-Mail kontaktiert, um mir einen kostenlosen Finanz-Check anzubieten. Meine Angaben werden dafür in einem Kundensystem (monday.com) gespeichert. Ich kann diese Einwilligung jederzeit widerrufen und behalte den Guide trotzdem. Mehr dazu in der', gdSubmitLabel: 'Guide jetzt freischalten', gdThanks: 'Dein Guide „%g“ ist freigeschaltet. Wir melden uns innerhalb von 24 Stunden bei dir.', gdDownload: 'Guide jetzt herunterladen (PDF)',
bkStep1: 'Schritt 1 von 2', bkStep2: 'Schritt 2 von 2: Wähle deinen Termin', bkTitle: 'Wohin dürfen wir dich melden?', bkPhone: 'Deine Telefonnummer', ccLabel: 'Ländervorwahl', bkEmail: 'Deine E-Mail', bkConsent: 'Ich willige ein, dass Yalla Finanzen (Linda Polatschek und Karim Adel) mich telefonisch, per WhatsApp oder per E-Mail kontaktiert, um meinen kostenlosen Finanz-Check zu vereinbaren und durchzuführen. Meine Angaben werden dafür in einem Kundensystem (monday.com) gespeichert. Ich kann diese Einwilligung jederzeit widerrufen. Mehr dazu in der', bkPrivLink: 'Datenschutzerklärung.', calGateText: 'Der Kalender kommt von Calendly (USA). Erst wenn du ihn lädst, werden Daten wie deine IP-Adresse, dein Name und deine E-Mail an Calendly übertragen, und Calendly kann Cookies setzen. Mehr dazu in der', calGateBtn: 'Kalender laden', bkNext: 'Weiter zur Terminauswahl', bkNote: 'Kostenlos. Kein Newsletter, kein Spam.', bkThanksPre: 'Danke', bkThanks: 'Wähle jetzt deinen Termin. Findest du keinen passenden, melden wir uns innerhalb von 24 Stunden bei dir.',
cbTitle: 'Lieber telefonieren?', telText: 'Ruf uns an und mach direkt deinen Termin aus.', telNum: '0163 1549878', telHours: 'Erreichbar täglich, auch am Wochenende, 10–18 Uhr', cbOr: 'Oder wir rufen dich zurück:', cbBtn: 'Rückruf anfordern', cbTopic: 'Thema:', cbName: 'Vorname', cbPhone: 'Telefonnummer', cbTime: 'Wann passt es dir?', cbTimes: [{ v: 'Vormittags' }, { v: 'Nachmittags' }, { v: 'Abends' }], cbConsent: 'Ich bitte Yalla Finanzen, mich zu meinem Thema telefonisch zurückzurufen. Meine Daten werden nur dafür genutzt. Ich kann das jederzeit widerrufen.', cbThanks: 'Danke! Wir rufen dich zur gewünschten Zeit an.',
faqPre: 'Häufige', faqBlue: 'Fragen',
faqs: [
{ q: 'Kostet der Finanz-Check etwas?', a: 'Nein. Die 30 Minuten sind kostenlos.' },
{ q: 'Wie verdienst du dein Geld?', a: 'Wenn du dich nach dem Gespräch für einen Vertrag entscheidest, zahlt die Gesellschaft eine Provision. Davon werden Linda Polatschek, die dich berät, und Karim Adel für die Kontaktanbahnung vergütet. Die Beratung selbst kostet dich nichts, und ob du abschließt, entscheidest du allein.' },
{ q: 'Muss ich etwas abschließen?', a: 'Nein. Du bekommst deinen Plan als PDF und entscheidest in Ruhe, ob und mit wem du ihn umsetzt.' },
{ q: 'Ist mein Deutsch gut genug?', a: 'Wir sprechen Arabisch, Deutsch und Englisch. Du wählst die Sprache.' },
{ q: 'Geht das auch online?', a: 'Ja, per Video von überall in Deutschland oder persönlich in unserem Büro in Heidelberg.' }
],
guideText: 'Noch nicht bereit?', guideLink: 'Hol dir den Gratis-Guide:', guideTag: 'Gratis-Guide zum Thema', guideNote: 'Schritt für Schritt erklärt, als PDF.', guideBtn: 'Guide kostenlos holen', igBtn: 'Gratis ETF-Guide jetzt freischalten', hlTag: 'Neu · Gratis-Guide', hlTitle: 'Raus vom Konto: In 6 Schritten zu deinem ersten ETF-Sparplan', hlNote: 'Warum Geld auf dem Konto jedes Jahr an Wert verliert und wie du Schritt für Schritt mit dem Investieren anfängst. Als PDF.',
footAddr: 'Uferstraße 12, 69120 Heidelberg', footReg: '', footGuides: 'Ratgeber', fg1: 'Krankenversicherung', fg1h: '/krankenversicherung-heidelberg/', fg2: 'ETF-Sparplan', fg2h: '/vermoegensaufbau-heidelberg/', fg3: 'Berufsunfähigkeit', fg3h: '/berufsunfaehigkeit-heidelberg/', fg4: 'Altersvorsorge', fg4h: '/altersvorsorge-heidelberg/',
footImp: 'Impressum', footPriv: 'Datenschutz', footInfo: 'Erstinformation'
},
ar: {
funnelTitle: 'احجز ميعادك ببلاش في دقيقة', funnelText: 'جاوب على كام سؤال صغيرين، وأنا هكلمك بنفسي.', funnelBtn: 'احجز ميعادك ببلاش', promoTag: 'جديد', promoBold: 'استشارة مالية بالعربي دلوقتي:', promoRest: 'احجز الفحص المالي بتاعك ببلاش',
navStart: 'الرئيسية', navTopicsLabel: 'المواضيع', navTopics: ['التأمين الصحي', 'الثروة', 'تأمين المعاش', 'تأمين الدخل', 'العقارات'],
ctaShort: 'أنا جاهز أستثمر', cta: 'أنا جاهز أستثمر',
variants: [
{ h1: 'عاوز تعرف إيه الأحسن ليك: التأمين الصحي الحكومي ولا الخاص؟', sub: 'اتكلم مع الفريق اللي بيساعد أكتر من 1.000 شخص كل سنة في تأمينهم الصحي.', cta: 'عاوز أدخل التأمين الخاص (PKV)' },
{ h1: 'عاوز تحمي فلوسك من التضخم؟', sub: 'اتكلم مع الفريق اللي بيساعد أكتر من 1.000 شخص كل سنة في بناء ثروتهم.', cta: 'أنا جاهز أستثمر' },
{ h1: 'عاوز تعرف بالظبط هتاخد معاش قد إيه؟', sub: 'اتكلم مع الفريق اللي بيساعد أكتر من 1.000 شخص كل سنة في التخطيط لمعاشهم.', cta: 'عاوز أعرف فجوة معاشي' },
{ h1: 'دخلك متأمّن صح لو مقدرتش تشتغل؟', sub: 'اتكلم مع الفريق اللي بيساعد أكتر من 1.000 شخص كل سنة في تأمين دخلهم.', cta: 'عاوز أأمّن نفسي' },
{ h1: 'عاوز تعرف إزاي تشتري عقار؟', sub: 'اتكلم مع الفريق اللي بيساعد أكتر من 1.000 شخص كل سنة في طريقهم لشقتهم.', cta: 'عاوز شقتي' },
{ h1: "عاوز تحمي فلوسك وتستثمرها في ألمانيا؟", sub: "اتكلم مع الفريق اللي بيساعد أكتر من 1.000 شخص كل سنة في التأمين والمعاش وبناء الثروة.", cta: "أنا جاهز أستثمر" }
],
h1: 'عاوز تعرف إيه الأحسن ليك: التأمين الصحي الحكومي ولا الخاص؟',
sub: 'اتكلم مع الفريق اللي بيساعد أكتر من 1.000 شخص كل سنة في تأمينهم الصحي.',
reassure: 'ببلاش · 30 دقيقة · بالعربي أو الألماني أو الإنجليزي',
cutLeft: 'كريم عادل، مؤسس YallaFinanzen',
cutRight: 'ليندا، الشريكة المؤسسة وكبيرة المستشارين في YallaFinanzen',
cutMobile: '[على الموبايل: صورة واحدة متفرغة، مثلًا إنت وفريقك]',
statsLabel: 'أرقام',
stats: [
{ num: '+1000', label: 'جلسة استشارة' },
{ num: '+10 ملايين €', label: 'أصول بنتابعها' },
{ num: '4.9 ★', label: 'من أكتر من 95 تقييم على Google' },
{ num: '3', label: 'لغات' }
],
vidBlue: 'شرح سريع:', vidRest: 'مواضيعك المالية',
topics: [
{ label: 'التأمين الصحي', text: 'لو اخترت غلط في الأول ممكن يكلفك كتير على مدار السنين، والرجوع غالبًا صعب. في الميعاد بنحسب إيه اللي يناسبك.', ph: 'الفيديو قريب' , guide: 'اعرف في 5 دقايق لو بتدفع زيادة في تأمينك الصحي' },
{ label: 'بناء الثروة', text: 'الفلوس اللي قاعدة في الحساب بس بتخسر جزء من قيمتها كل سنة. في الميعاد بنشوف خطتك عشان تواجه ده.', ph: 'الفيديو قريب' , guide: 'طلّع فلوسك من الحساب: 6 خطوات لأول خطة ادخار في ETF' },
{ label: 'تأمين المعاش', text: 'المعاش الحكومي بيغطي جزء بس من مرتبك الأخير. في الميعاد بنوريك الفجوة عندك قد إيه وإزاي تسدها.', ph: 'الفيديو قريب' , guide: 'فجوة معاشك: فحص في 10 دقايق' },
{ label: 'تأمين الدخل', text: 'لو مبقتش قادر تشتغل، دخلك بيختفي بس مصاريفك بتفضل. في الميعاد بنشوف إذا كنت متأمّن صح.', ph: 'الفيديو قريب' , guide: 'هيفوتك إيه لو مبقتش قادر تشتغل؟ فحص في 5 دقايق' },
{ label: 'العقارات', text: 'البنوك غالبًا بتدقق أكتر مع الأجانب، واللي ميعرفش القواعد بيدفع أكتر أو طلبه بيترفض. في الميعاد بنشوف إزاي توصل لشقتك برضه.', ph: 'الفيديو قريب', guide: 'شقتك في ألمانيا كأجنبي: اعرف في 10 دقايق لو إنت جاهز' }
],
play: 'شغّل الفيديو',
offerTag: 'الفحص المالي في 30 دقيقة', offerBlue: 'هتاخد إيه', offerRest: 'في 30 دقيقة',
offer: [
{ title: 'فحص التأمين الصحي', text: 'حكومي ولا خاص: بنحسب إيه الأنسب ليك قبل ما تلتزم.' },
{ title: 'خطة بناء ثروتك', text: 'تستثمر قد إيه كل شهر، ولمدة قد إيه، وبأنهي شكل.' },
{ title: 'فحص تأمين الدخل', text: 'إنت متأمّن صح لو مبقتش قادر تشتغل؟ آه ولا لأ.' },
{ title: 'فجوة معاشك باليورو', text: 'محسوبة على مرتبك، عشان تعرف هينقصك قد إيه في المعاش.' },
{ title: 'كل حاجة مكتوبة', text: 'بعد الجلسة بتاخد الملخص بتاعك PDF.' }
],
forTitle: 'ده لمين', forText: 'للدكاترة والمهندسين والمدرسين في ألمانيا اللي دخلهم كويس وعاوزين أخيرًا يخططوا لفلوسهم.',
notTitle: 'ده مش لمين', notText: 'للي عاوز يغنى بسرعة أو بيدوّر على توصيات أسهم.',
revBlue: 'آراء حقيقية', revRest: 'من دكاترة ومهندسين',
reviews: [
{ quote: '«كدكتور عربي في ألمانيا مكنتش متأكد إزاي أجمع بين التأمين الصحي الخاص والمعاش وبناء الثروة صح. كان مهم عندي إن التزاماتي العائلية ووضعي الدولي يتحطوا في الاعتبار. الاستشارة كانت واضحة ومنظمة ومن غير أي ضغط. النهارده عارف بالظبط خطوتي الجاية إيه.»', name: 'Ali Z.', role: 'دكتور، توبينغن · مترجم من الألماني' },
{ quote: '«قبل الاستشارة كان عندي عقود ادخار مختلفة، بس من غير خطة واضحة. كريم حلّل معايا أهدافي والمبلغ اللي أقدر أوفره كل شهر وأنا مستعد أخاطر قد إيه. دلوقتي عندي استراتيجية واضحة للاحتياطي وبناء الثروة على المدى الطويل ومستقبلي المالي في ألمانيا.»', name: 'Moneeb A.', role: 'مهندس، شتوتغارت · مترجم من الألماني' },
{ quote: '«كنت عاوزة أشتري عقار في ألمانيا، بس مكنتش عارفة رأس المال الخاص المناسب قد إيه […]. الاستشارة ساعدتني أقيّم […] التأمين والعبء على المدى الطويل بشكل واقعي. الشغل مع كريم كان حلو جدًا، وأنصح بيه جدًا.»', name: 'Habiba T.', role: 'مدرّسة، ميونخ · مترجم من الألماني' },
{ quote: '«كأجنبي كان مفيد جدًا ليا إن مواضيع الفلوس والتأمين الألمانية المعقدة تتشرح بطريقة مفهومة. وكمان الكلام بالعربي والإنجليزي والألماني سهّل حاجات كتير. لأول مرة حسيت إني فاهم قراراتي المالية بجد.»', name: 'Ahmed H.', role: 'لاعب تنس طاولة في الدوري الألماني، مانهايم · مترجم من الألماني' },
{ quote: "«بجد تجربتي مع كريم كانت مميزة. حسيت إن كل خطوة متفصّلة على احتياجاتي أنا مش كلام جاهز، وخرجت برؤية أوضح وخطة أقدر أمشي عليها بثقة. وحتى بعد الجلسة كان دايماً موجود ويرد عليا بكل لطف واهتمام. أنصح بيه من قلبي.»", name: "Ismail B.", role: "رسالة إلى كريم" },
{ quote: "“I want to thank Karim from the bottom of my heart. From the first call to the very end, he was there for me: patient, professional, and always ready to answer my questions. He really listened and built everything around my own situation, not a generic plan. I felt safe and understood the whole way. I recommend Karim to anyone who wants honest financial advice and real support.”", name: "Mohammed D.", role: "رسالة إلى كريم" },
{ quote: "«مساء الخير يا كريم، شكراً كتير على وقتك وخبرتك. بجد، وده مش دعاية، بس حبيت أشكرك لأنك كنت فعلاً عاوز تفيدني، وبتوصّل المعلومة بطريقة حلوة وبسيطة. ربنا يوفقك ويكبّر شغلك لحد ما يبقى عندك أكبر شركة استثمار.»", name: "Ahmed H.", role: "رسالة إلى كريم" },
{ quote: "«بصراحة كنت متشكك. شفت كريم على الويبينار وقلت أجرب. بيشرح من غير لف ودوران ومن غير ضغط. خرجت فاهم وضعي أكتر، وده كفاية عندي. أنصح بيه.»", name: "Ahmed B.", role: "رسالة إلى كريم" },
{ quote: "«أنا ومراتي سعداء جداً بالتعامل الراقي والمهني معاك يا كريم. كنت بتشرحلنا كل خطوة بخطوتها وبصبر كبير. واللي لفت نظري أكتر إنك لما حسّيت إننا محتاجين جلسة رابعة، ما ترددتش وعملت لنا موعد رابع من نفسك بدون أي مقابل، مع إننا كنا حاجزين تلات جلسات بس. الواحد بيبقى سعيد ومحظوظ لما يلاقي حد متميّز وفاهم شغله زيك.»", name: "مجهول", role: "رسالة إلى كريم" },
{ quote: "«الجلسة مع كريم كانت مفيدة جداً وغنية بالمعلومات. فهّمني الاستثمار في الصناديق بشكل أوضح وأبسط من أي حاجة سمعتها قبل كده، وخرجت بخطة وفهم حقيقي لإزاي أبني محفظة استثمارية للمدى الطويل. الجلسة كانت منظمة ومريحة، وحسيت إني في إيد أمينة.»", name: "Khalid H.", role: "رسالة إلى كريم" },
{ quote: "“Hello Karim, I just wanted to say a big thank you for your effort and for sharing your knowledge about ETFs so openly. I came with a lot of questions, and you answered every one of them in the clearest, easiest way. I also learned a lot of new things along the way. It was a real pleasure getting to know you, and I'll definitely keep in touch.”", name: "Mohammed K.", role: "رسالة إلى كريم" },
{ quote: "«شكراً كتير يا كريم على الـ Beratung. فعلاً استفدنا من الجلسة، خصوصاً في موضوع فتح حساب توفير لابننا. إحنا متحمسين جداً ومستنيين نشوف النتيجة بعد سنين. وبصراحة، أهلنا دايماً بيخوّفونا من الاستثمار ودايماً النصيحة \"اشتروا ذهب\". بس بعد الجلسة معاك بقينا واثقين أكتر في قرارنا، وإن محفظة استثمارية لابننا ممكن تبني له مبلغ كويس في المستقبل.»", name: "Omar H.", role: "رسالة إلى كريم" },
{ quote: "«مساء الخير أستاذ كريم، عاوز أشكرك كتير على الدروس الحلوة اللي عملناها، بجد كانت مفيدة جداً وإنت اديتني الزبدة في الموضوع. شفت فيديوهات كتير لناس بيتكلموا عن الـ ETF ليهم عشرات السنين في المجال، وبصراحة دي أول مرة أفهم ده إيه وإزاي الواحد يستثمر بشكل صح، وكان ده عن طريقك إنت. شكراً مرة تانية، وإن شاء الله هنفضل على تواصل.»", name: "مجهول", role: "رسالة إلى كريم" },
{ quote: "«الجلسة مع كريم كانت من أحسن الجلسات اللي عملتها. كنت تايه في موضوع صناديق الاستثمار، وهو شرحهالي بطريقة بسيطة وعملية لحد ما فهمتها بجد. خرجت بخطة واضحة لبناء محفظة للمدى الطويل، وحسيت إن حد جاد بيهتم بمصلحتي. شكراً يا كريم.»", name: "Wahid R.", role: "رسالة إلى كريم" },
{ quote: "«الشكر والتقدير ليك يا أستاذ كريم. التدريب معاك كان جيد جداً وممتع. استفدت شخصياً كتير عن الحرية المالية والاستثمار، وإزاي أبدأ بتحديد أولوياتي في العيش في ألمانيا. أتمنى إن الكل يستفيد ويبدأ يطوّر نفسه وينطلق لعالم الاستثمار. شكراً جزيلاً، وإن شاء الله نتقابل في تدريب وكورس جديد.»", name: "Ahmed S.", role: "رسالة إلى كريم" },
{ quote: "«مرحباً أستاذ كريم، بجد شكراً على مجهودك، ومش مبالغة. خبرتك واضحة، وطريقتك في الشرح بتبسّط أي معلومة مهما كانت صعبة. أنا ومراتي الاتنين خرجنا مرتاحين وفاهمين أكتر بكتير. شكراً من قلبنا، وربنا يوفقك.»", name: "Ismail S.", role: "رسالة إلى كريم" },
{ quote: "«حبيت أشكرك على وقتك يا كريم! أسلوبك في الشرح بسيط ومفهوم، وبتدّي المفيد من غير تطويل. من أول لحظة اشتركت معاك حسيت إنها كانت خطوة مفيدة جداً، وبنصح الكل. اللي بيبدأ معاك عمره ما بيندم. شكراً من قلبي، وأنا سعيدة جداً إني اتعرفت عليك.»", name: "مجهول", role: "رسالة إلى كريم" },
{ quote: "«صباح الخير يا كريم، انبسطت جداً بالجلسات واستفدت كتير. بقيت أفهم تماماً يعني إيه ETFs وAktien وباقي المصطلحات اللي كانت غريبة عليا قبل كده. شكراً جزيلاً على التعامل الراقي والشرح الوافي. مفيش بديل عن جلسات زي دي مع حد بيعرف يوصّل الفكرة زي ما هي بالظبط.»", name: "Ibrahim Sh.", role: "رسالة إلى كريم" },
{ quote: "«شكراً كتير يا كريم. أخيراً فهمت كل حاجة، ومش مصدق إني بدأت أستثمر فعلاً! الجلسات كانت ممتازة وما قصّرت معايا أبداً. ربنا يوفقك.»", name: "Omar S.", role: "رسالة إلى كريم" },
{ quote: "«يا كريم، بجد تجربتي معاك كانت ممتازة. من أول مرة شفتك فيها على الويبينار حسيت إنك قريب مني، ومش مجرد حد غريب عاوز يخلّص الجلسة وياخد فلوس. شرحك كان واضح وبسيط، وحسيت إني أقدر أثق فيك، وده أهم حاجة بالنسبة لي. ياريت نتقابل تاني، حتى لو على كوباية Hot chocolate.»", name: "Mahmud W.", role: "رسالة إلى كريم" }
],
revLink: 'شوف كل التقييمات على Google', revNote: 'التقييمات من صفحتنا على Google (بعضها متختصر أو مترجم) ومن ناس عملنالهم استشارة. إحنا مش بنتأكد تقنيًا إن كل تقييم على Google جاي من عميل عندنا.',
heroSecond: "الاستشارة بتمشي إزاي؟",
heroSecondHref: "/beratung/ar",
homeVidTag: "كريم بيشرح في دقيقتين إزاي بنساعدك",
themesTag: "مواضيعنا",
themesBlue: "بنهتم",
themesRest: "بإيه",
themesMore: "اعرف أكتر",
themes: [{"num": "01", "title": "الاستثمار في الـ ETF", "text": "بتستثمر فلوسك في الاقتصاد العالمي كله. عشان نحافظ على فلوسك من التضخم وبطريقة حلال، فلوسك متوزعة على عدد كبير من الاستثمارات.", "href": "/ar/investing-heidelberg/", "icon": "img/icons/etf.svg"}, {"num": "02", "title": "تأمين المعاش", "text": "المعاش الحكومي لوحده غالبًا مش بيكفي. بنحسب معاك الفجوة قد إيه وإزاي تسدها.", "href": "/ar/retirement-planning-heidelberg/", "icon": "img/icons/rente.svg"}, {"num": "03", "title": "التأمين الصحي", "text": "حكومي ولا خاص؟ بنحسب الطريقين بالأرقام، ومعاهم اللي مستنيك وإنت كبير.", "href": "/ar/health-insurance-heidelberg/", "icon": "img/icons/gesundheit.svg"}, {"num": "04", "title": "استثمار لمستقبل أطفالك", "text": "الهدف: 50.000 € لحد ما ابنك أو بنتك يكمّل 18 سنة. بنوريك تحط كام في الشهر عشان توصل.", "href": "/ar/child-savings-heidelberg/", "icon": "img/icons/kind.svg"}, {"num": "05", "title": "تأمينات أخرى", "text": "غالبًا القصة بتبدأ بسؤال واحد. وبنبص كمان على عقودك التانية:", "items": ["تأمين المسؤولية", "تأمين الحماية القانونية", "تأمين عفش البيت", "تأمين العربية"], "href": "#check", "more": "اطلب ميعاد", "icon": "img/icons/schirm.svg"}, {"num": "06", "title": "فلوس هدية من الدولة", "text": "لحد 540 € في السنة هدية من الدولة لو استثمرت في ألمانيا، وكمان لحد 300 € لكل طفل. متسيبش فلوسك نايمة في الحساب.", "href": "/ar/state-subsidies-heidelberg/", "icon": "img/icons/geschenk.svg"}, {"num": "07", "title": "تأمين الدخل", "text": "من غير دخل الحياة بتضيق بسرعة. بنشوف معاك دخلك متأمّن ولا لأ لو مبقتش قادر تشتغل.", "href": "/ar/income-protection-heidelberg/", "icon": "img/icons/einkommen.svg"}, {"num": "08", "title": "العقار كاستثمار", "text": "تشتري شقة كاش وتأجّرها، من غير قرض ومن غير فوايد. بنوريك الحساب كله.", "href": "#check", "thema": "immobilien", "icon": "img/icons/immobilie.svg"}],
howTag: "إحنا بنشتغل إزاي",
howText: [["بنقدّملك الاستشارة بالعربي أو الألماني أو الإنجليزي: في التليفون أو ", {"hl": "أونلاين بالفيديو"}, " أو في مكتبنا في هايدلبرغ. وبناخد وقتنا لحد ما ", {"hl": "تفهم"}, " كل حاجة."], ["وبعدها بس بننفّذ، والورق كله علينا."]],
howMore: "اعرض أكتر",
howMoreText: ["بنركّز على العرب اللي دخلهم كويس في ألمانيا، بس محدش شرحلهم النظام هنا صح: الدكاترة والمهندسين والمدرسين.", "بنبص على الصورة كلها: التأمين الصحي، وتأمين دخلك، والمعاش، وبناء الثروة. بتاخد كل حاجة مكتوبة وتقرر على راحتك."],
followTag: "تابعنا",
followText: "نصايح مالية قصيرة للعرب في ألمانيا",
factPeLabel: "أعلى التقييمات",
factPeSub: "على ProvenExpert",
factClientsLabel: "عميل بيثقوا فينا",
factClientsSub: "استشارة ومتابعة",
factYearsLabel: "سنين خبرة",
factYearsSub: "في الاستشارات المالية",
revSwipe: "من عملائنا. اسحب عشان تشوف أكتر.",
revCount: "16 رسالة حقيقية",
revReadMore: "اقرا أكتر",
revPrevLabel: "التقييم اللي قبله",
revNextLabel: "التقييم اللي بعده",
uspTag: "مميزاتك معانا",
uspBlue: "إيه اللي",
uspRest: "بيميّز استشارتنا",
usps: [{"title": "من غير أي تكلفة عليك", "text": "الاستشارة مش هتكلفك حاجة. لو قررت تمضي عقد، الشركة هي اللي بتدفع العمولة، مش إنت."}, {"title": "بنشتغل عشانك", "text": "بناخد وقتنا مع أسئلتك، وبنشرح كل حاجة بلغتك، وبنفضل معاك حتى بعد الإمضا."}, {"title": "من غير رسوم مخفية", "text": "بتشوف كل تكاليف العقد مكتوبة قبل أي خطوة. من غير مفاجآت."}, {"title": "من غير ضغط، وعلى راحتك", "text": "بتاخد كل حاجة مكتوبة وتقرر على راحتك لو عاوز تنفّذ وإمتى."}],
stepsMore: "شوف الخطوات بالتفصيل",
igLink: "تابعني على إنستجرام: @yallafinanzen",
stepsBlue: "الاستشارة", stepsRest: "بتمشي إزاي",
steps: [
{ num: "1", title: "املا الفورم", text: "اكتب اسمك ورقمك تحت واختار ميعاد. هتاخد دقيقة." },
{ num: "2", title: "أول مكالمة والتحليل", text: "30 دقيقة في التليفون أو بالفيديو أو في مكتبنا في هايدلبرغ. بنبص على شغلك وعيلتك وعقودك الحالية." },
{ num: "3", title: "الخطة والمقارنة", text: "بتاخد خطتك الشخصية، متشرحة بوضوح وكمان PDF." },
{ num: "4", title: "الأسئلة والتنفيذ", text: "اسأل عن كل حاجة. ومش بننفّذ غير لما كل حاجة تبقى واضحة، والورق علينا." },
{ num: "5", title: "المتابعة بعد كده", text: "جواز، بيبي، شغل جديد: هيفضل عندك شخص ثابت تكلمه." }
],
aboutTag: 'YallaFinanzen', aboutPre: "أنا", aboutName: "مين",
story: [
{ text: "أنا كريم عادل، مؤسس YallaFinanzen. ألماني من أصول عربية، بس معشتش هنا طول عمري." },
{ text: "عارف إحساس إن توصلك جوابات من التأمين الصحي وهيئة المعاشات ومكتب الضرايب في بلد غريب ومتفهمش منها ولا كلمة. وعشان كده أسست YallaFinanzen." },
{ text: "النهارده بشرح للدكاترة والمهندسين والمدرسين النظام المالي الألماني بلغتهم، والورق بيخلص من غير ما يتعبوا. بسرعة ومن غير توتر." }
],
teamLine: 'مع فريقي في هايدلبرغ بنتابع النهارده أكتر من 10 مليون يورو أصول.',
scarcity: '',
termBlue: 'اختار ميعادك', termRest: 'للفحص المالي',
calTitle: 'اختار ميعاد الفحص المالي بتاعك', calLink: 'التقويم مش ظاهر؟ اختار ميعادك من هنا على طول',
promiseTitle: 'وعدنا', promiseText: 'لو متعلمتش حاجة جديدة في الجلسة، قولّنا وهنتبرع بـ 50 يورو لجهة إنت تختارها.',
waText: 'تحب تكتب؟', waBtn: 'كلمنا على WhatsApp',
gdTitle: 'اكتب رقمك وخد الدليل على طول', gdConsent: 'باخد الدليل ببلاش، وموافق إن YallaFinanzen (ليندا بولاتشيك وكريم عادل) يكلموني في التليفون أو واتساب أو الإيميل عشان يعرضوا عليا فحص مالي ببلاش. بياناتي بتتحفظ عشان كده في نظام لإدارة العملاء (monday.com). أقدر ألغي الموافقة دي في أي وقت والدليل بيفضل معايا. أكتر في', gdSubmitLabel: 'خد الدليل دلوقتي', gdThanks: 'دليلك «%g» اتفتح. هنكلمك خلال 24 ساعة.', gdDownload: 'نزّل الدليل دلوقتي (PDF)',
bkStep1: 'الخطوة 1 من 2', bkStep2: 'الخطوة 2 من 2: اختار ميعادك', bkTitle: 'نكلمك إزاي؟', bkPhone: 'رقم تليفونك', ccLabel: 'كود الدولة', bkEmail: 'إيميلك', bkConsent: 'موافق إن YallaFinanzen (ليندا بولاتشيك وكريم عادل) يكلموني في التليفون أو واتساب أو الإيميل عشان نحدد ميعاد الفحص المالي المجاني ونعمله. بياناتي بتتحفظ عشان كده في نظام لإدارة العملاء (monday.com). أقدر ألغي الموافقة دي في أي وقت. أكتر في', bkPrivLink: 'سياسة الخصوصية.', calGateText: 'التقويم من Calendly (أمريكا). لما يتحمّل بس، بيانات زي عنوان الـ IP واسمك وإيميلك بتتبعت لـ Calendly، وCalendly ممكن يحط كوكيز. أكتر في', calGateBtn: 'حمّل التقويم', bkNext: 'اللي بعده: اختار الميعاد', bkNote: 'ببلاش. من غير نشرات ولا رسايل مزعجة.', bkThanksPre: 'شكرًا', bkSep: '، ', bkThanks: 'اختار ميعادك دلوقتي. لو ملقتش ميعاد مناسب، هنكلمك خلال 24 ساعة.',
cbTitle: 'تحب تتصل؟', telText: 'كلمنا وحدد ميعادك على طول.', telNum: '0163 1549878', telHours: 'موجودين كل يوم، حتى الويك إند، من 10 لـ 18', cbOr: 'أو إحنا نكلمك:', cbBtn: 'اطلب مكالمة', cbTopic: 'الموضوع:', cbName: 'الاسم الأول', cbPhone: 'رقم التليفون', cbTime: 'إمتى يناسبك؟', cbTimes: [{ v: 'الصبح' }, { v: 'بعد الضهر' }, { v: 'بالليل' }], cbConsent: 'عاوز YallaFinanzen يكلمني في التليفون بخصوص موضوعي. بياناتي بتستخدم لده بس، وأقدر ألغي موافقتي في أي وقت.', cbThanks: 'شكرًا! هنكلمك في الوقت اللي اخترته.',
faqPre: 'الأسئلة', faqBlue: 'اللي بتتسأل كتير',
faqs: [
{ q: 'الفحص المالي بفلوس؟', a: 'لأ. الـ 30 دقيقة ببلاش.' },
{ q: 'إنتوا بتكسبوا منين؟', a: 'لو قررت بعد الجلسة تمضي عقد، الشركة بتدفع عمولة، وبياخد منها ليندا بولاتشيك اللي بتقدّملك الاستشارة، وكريم عادل عشان التواصل الأولاني. الاستشارة نفسها مش بتكلفك حاجة، وقرار الإمضا ليك إنت لوحدك.' },
{ q: 'لازم أمضي على حاجة؟', a: 'لأ. بتاخد خطتك PDF وتقرر على راحتك هتنفّذها ولا لأ ومع مين.' },
{ q: 'الألماني بتاعي كويس كفاية؟', a: 'بنتكلم عربي وألماني وإنجليزي. إنت اللي تختار اللغة.' },
{ q: 'ينفع الجلسة تبقى أونلاين؟', a: 'آه، بالفيديو من أي مكان في ألمانيا، أو وش لوش في مكتبنا في هايدلبرغ.' }
],
guideText: 'لسه مش جاهز؟', guideLink: 'خد الدليل المجاني:', guideTag: 'دليل مجاني عن الموضوع', guideNote: 'شرح خطوة بخطوة، PDF.', guideBtn: 'خد الدليل ببلاش', igBtn: 'افتح دليل الـ ETF دلوقتي ببلاش · 0 €', hlTag: 'جديد · دليل مجاني', hlTitle: 'طلّع فلوسك من الحساب: 6 خطوات لأول خطة ادخار في ETF', hlNote: 'ليه الفلوس اللي في الحساب بتخسر من قيمتها كل سنة، وإزاي تبدأ تستثمر خطوة بخطوة. PDF.',
footAddr: 'Uferstraße 12, 69120 Heidelberg', footReg: '', footGuides: 'أدلة مجانية', fg1: 'التأمين الصحي', fg1h: '/ar/health-insurance-heidelberg/', fg2: 'خطة ادخار ETF', fg2h: '/ar/investing-heidelberg/', fg3: 'تأمين الدخل', fg3h: '/ar/income-protection-heidelberg/', fg4: 'تأمين المعاش', fg4h: '/ar/retirement-planning-heidelberg/',
footImp: 'بيانات الناشر', footPriv: 'سياسة الخصوصية', footInfo: 'المعلومات الأولية'
},
en: {
funnelTitle: 'Your free appointment in 1 minute', funnelText: 'Answer a few short questions and I will get back to you personally.', funnelBtn: 'Book a free appointment', promoTag: 'NEW', promoBold: 'Financial advice now also in Arabic:', promoRest: 'Book your free finance check',
navStart: 'Home', navTopicsLabel: 'Topics', navTopics: ['Health insurance', 'Wealth', 'Pension', 'Income protection', 'Real estate'],
ctaShort: "I'm ready to invest", cta: "I'm ready to invest",
variants: [
{ h1: 'Looking for the best health insurance for you?', sub: 'Get advice from the team that supports 1,000+ people every year with their health insurance.', cta: "I want to go private (PKV)" },
{ h1: 'Want to protect your money from inflation?', sub: 'Get advice from the team that supports 1,000+ people every year with building their wealth.', cta: "I'm ready to invest" },
{ h1: "Wondering exactly how much pension you will get?", sub: 'Get advice from the team that supports 1,000+ people every year with their retirement planning.', cta: 'I want to know my pension gap' },
{ h1: 'Want to protect your income for more peace of mind?', sub: 'Get advice from the team that supports 1,000+ people every year with protecting their income.', cta: 'I want to protect myself' },
{ h1: 'Looking to buy your own property?', sub: 'Get advice from the team that supports 1,000+ people every year on the way to their own home.', cta: 'I want my own home' },
{ h1: "Do you want to protect and grow your money in Germany?", sub: "Get advice from the team that supports 1,000+ people every year with protection, retirement and building wealth.", cta: "I'm ready to invest" }
],
h1: 'Looking for the best health insurance for you?',
sub: 'Get advice from the team that supports 1,000+ people every year with their health insurance.',
reassure: 'Free · 30 minutes · in Arabic, German or English',
cutLeft: 'Karim Adel, founder of Yalla Finanzen',
cutRight: 'Linda, co-founder and senior advisor at Yalla Finanzen',
cutMobile: '[Phone: one shared cut-out photo, e.g. you and your team]',
statsLabel: 'Numbers',
stats: [
{ num: '1,000+', label: 'Consultations' },
{ num: '€10M+', label: 'Assets under care' },
{ num: '4.9 ★', label: 'from 95+ Google reviews' },
{ num: '3', label: 'Languages' }
],
vidBlue: 'Explained in brief:', vidRest: 'your money topics',
topics: [
{ label: 'Health insurance', text: 'The wrong choice at the start can cost you a lot over the years, and switching back is often not possible. We work out which option fits you in the call.', ph: 'Video coming soon' , guide: 'Find out in 5 minutes if you are paying too much for health insurance' },
{ label: 'Building wealth', text: 'Money that just sits in your account loses buying power every year. We go through what your plan looks like in the call.', ph: 'Video coming soon' , guide: 'Stop letting your money sit: your first ETF savings plan in 6 steps' },
{ label: 'Retirement', text: 'The state pension replaces only part of your last salary. We show you how big your gap is and how to close it in the call.', ph: 'Video coming soon' , guide: 'Your pension gap: the 10-minute check' },
{ label: 'Income protection', text: 'If you can no longer work, your income stops but your costs don\'t. We check whether you are properly covered in the call.', ph: 'Video coming soon' , guide: 'What you would be missing if you could no longer work: the 5-minute check' },
{ label: 'Real estate', text: 'Banks often scrutinise expats more closely, and if you don\'t know the rules you pay more or get turned down. We go through how you can still get your own home in the call.', ph: 'Video coming soon', guide: 'Your own home as an expat: check in 10 minutes if you are ready' }
],
play: 'Play video',
offerTag: 'The 30-minute finance check', offerBlue: 'What you get', offerRest: 'in 30 minutes',
offer: [
{ title: 'Health insurance check', text: 'Public or private: we work out what makes sense for you before you commit.' },
{ title: 'Your wealth roadmap', text: 'How much to invest each month, for how long and in which structure.' },
{ title: 'Disability cover check', text: 'Are you properly covered if you can no longer work? Yes or no.' },
{ title: 'Your pension gap in euros', text: 'Calculated on your salary, so you know what you will be missing in retirement.' },
{ title: 'Everything in writing', text: 'After the call you get your summary as a PDF.' }
],
forTitle: 'Who this is for', forText: 'Doctors, engineers and teachers in Germany with a good income who finally want to plan their money.',
notTitle: 'Who this is not for', notText: 'Anyone who wants to get rich quick or is looking for stock tips.',
revBlue: 'Real voices', revRest: 'from doctors and engineers',
reviews: [
{ quote: '“As an Arab doctor in Germany, I wasn’t sure how to combine private health insurance, retirement planning and building wealth in a sensible way. It mattered to me that my family obligations and my international situation were taken into account. The consultation was clearly structured and without pressure. Today I know exactly what my next steps are.”', name: 'Ali Z.', role: 'Doctor, Tübingen · translated from German' },
{ quote: '“Before the consultation I had several savings contracts but no clear plan. Karim went through my goals, my monthly budget and my risk tolerance with me. Now I have a clear strategy for my reserves, long-term wealth building and my financial future in Germany.”', name: 'Moneeb A.', role: 'Engineer, Stuttgart · translated from German' },
{ quote: '“I wanted to buy property in Germany but didn’t know how much equity made sense […]. The consultation helped me realistically assess the […] protection and long-term costs. Working with Karim was great. I can only recommend him.”', name: 'Habiba T.', role: 'Teacher, Munich · translated from German' },
{ quote: '“As an expat, it was especially helpful that the complex German finance and insurance topics were explained clearly. Being able to communicate in Arabic, English and German also made many things easier. For the first time I felt I really understood my financial decisions.”', name: 'Ahmed H.', role: 'Table tennis Bundesliga player, Mannheim · translated from German' },
{ quote: "“Honestly, my experience with Karim was special. Every step felt tailored to my needs, not a ready-made speech. I left with a clearer view and a plan I can follow with confidence. Even after the session he was always there and replied kindly and attentively. I recommend him from the heart.”", name: "Ismail B.", role: "Message to Karim" },
{ quote: "“I want to thank Karim from the bottom of my heart. From the first call to the very end, he was there for me: patient, professional, and always ready to answer my questions. He really listened and built everything around my own situation, not a generic plan. I felt safe and understood the whole way. I recommend Karim to anyone who wants honest financial advice and real support.”", name: "Mohammed D.", role: "Message to Karim" },
{ quote: "“Good evening Karim, thank you so much for your time and expertise. Honestly, this isn’t advertising, I just wanted to thank you because you genuinely wanted to help me, and you explain things in a nice, simple way. I wish you every success, until you have the biggest investment company.”", name: "Ahmed H.", role: "Message to Karim" },
{ quote: "“To be honest, I was sceptical. I saw Karim in the webinar and thought I’d give it a try. He explains without beating around the bush and without pressure. I came out understanding my situation better, and that’s enough for me. I recommend him.”", name: "Ahmed B.", role: "Message to Karim" },
{ quote: "“My wife and I are very happy with how respectfully and professionally you treated us, Karim. You explained every step with great patience. What struck me most: when you felt we needed a fourth session, you set one up yourself at no extra cost, even though we had only booked three. You feel lucky when you find an outstanding advisor who knows his job like you do.”", name: "Anonymous", role: "Message to Karim" },
{ quote: "“The session with Karim was very useful and full of information. He explained investing in funds more clearly and simply than anything I’d heard before, and I left with a plan and a real understanding of how to build a long-term portfolio. The session was well organised and comfortable, and I felt I was in safe hands.”", name: "Khalid H.", role: "Message to Karim" },
{ quote: "“Hello Karim, I just wanted to say a big thank you for your effort and for sharing your knowledge about ETFs so openly. I came with a lot of questions, and you answered every one of them in the clearest, easiest way. I also learned a lot of new things along the way. It was a real pleasure getting to know you, and I'll definitely keep in touch.”", name: "Mohammed K.", role: "Message to Karim" },
{ quote: "“Thank you so much, Karim, for the consultation. The session really helped us, especially with opening a savings account for our son. We’re very excited to see the result in a few years. Honestly, our parents always scared us away from investing, and the advice was always “buy gold”. After the session with you we feel more confident in our decision.”", name: "Omar H.", role: "Message to Karim" },
{ quote: "“Good evening Karim, thank you so much for the great lessons we did. They were really useful and you gave me the essence of the topic. I’ve watched lots of videos by people who have talked about ETFs for decades, and honestly this is the first time I understand what it is and how to invest properly, and that was thanks to you. Thanks again, let’s stay in touch.”", name: "Anonymous", role: "Message to Karim" },
{ quote: "“The session with Karim was one of the best I’ve ever had. I was lost on the topic of investment funds, and he explained it simply and practically until I truly understood it. I left with a clear plan for a long-term portfolio and felt that someone serious cared about my interests. Thank you, Karim.”", name: "Wahid R.", role: "Message to Karim" },
{ quote: "“Thanks and appreciation to you, Karim. The training with you was very good and enjoyable. I personally learned a lot about financial freedom and investing, and how to start by setting my priorities for life in Germany. I hope everyone benefits and starts their journey into investing. Thank you very much, and I hope we meet again in a new training or course.”", name: "Ahmed S.", role: "Message to Karim" },
{ quote: "“Hello Karim, honestly thank you for your effort, and that’s no exaggeration. Your expertise is clear, and the way you explain makes any information simple, however difficult. My wife and I both left relaxed and understanding much more. Thank you from our hearts.”", name: "Ismail S.", role: "Message to Karim" },
{ quote: "“I wanted to thank you for your time, Karim! Your way of explaining is simple and clear, and you give what matters without dragging it out. From the first moment I joined, I felt it was a very useful step, and I recommend it to everyone. Whoever starts with you never regrets it. Thank you from my heart, I’m so glad I got to know you.”", name: "Anonymous", role: "Message to Karim" },
{ quote: "“Good morning Karim, I really enjoyed the sessions and learned a lot. I now fully understand what ETFs, shares and all the other terms mean that were strange to me before. Thank you so much for your kind manner and thorough explanations. Nothing replaces sessions like these with someone who gets the idea across exactly as it is.”", name: "Ibrahim Sh.", role: "Message to Karim" },
{ quote: "“Thank you so much, Karim. I finally understood everything, and I can’t believe I’ve actually started investing! The sessions were excellent and you always went the extra mile for me.”", name: "Omar S.", role: "Message to Karim" },
{ quote: "“Karim, my experience with you was truly excellent. From the first time I saw you in the webinar, I felt you were close to me, not just a stranger who wants to rush through the session and take the money. Your explanations were clear and simple, and I felt I could trust you, which matters most to me. I hope we meet again, even if it’s over a hot chocolate.”", name: "Mahmud W.", role: "Message to Karim" }
],
revLink: 'See all reviews on Google', revNote: 'The reviews come from our Google Business Profile (some shortened or translated) and from people we advised. We do not technically verify whether every review on Google comes from a client.',
heroSecond: "How the consultation works",
heroSecondHref: "/beratung/en",
homeVidTag: "Karim explains in 2 minutes how we help",
themesTag: "Our topics",
themesBlue: "What we",
themesRest: "take care of",
themesMore: "Learn more",
themes: [{"num": "01", "title": "Building wealth", "text": "With ETFs you invest in the whole world economy. To protect your money from inflation, the halal way, it is spread across a large number of investments.", "href": "/en/investing-heidelberg/", "icon": "img/icons/etf.svg"}, {"num": "02", "title": "Retirement", "text": "The state pension alone is rarely enough. We work out how big your gap is and how to close it.", "href": "/en/retirement-planning-heidelberg/", "icon": "img/icons/rente.svg"}, {"num": "03", "title": "Health insurance", "text": "Public or private? We work out both paths, including what to expect in old age.", "href": "/en/health-insurance-heidelberg/", "icon": "img/icons/gesundheit.svg"}, {"num": "04", "title": "Saving for your child", "text": "Goal: €50,000 by your child's 18th birthday. We show you which monthly amount can get you there.", "href": "/en/child-savings-heidelberg/", "icon": "img/icons/kind.svg"}, {"num": "05", "title": "Other insurance", "text": "It often starts with a single question. We also look at your other contracts:", "items": ["Personal liability", "Legal expenses", "Home contents", "Car insurance"], "href": "#check", "more": "Request an appointment", "icon": "img/icons/schirm.svg"}, {"num": "06", "title": "State subsidies", "text": "Up to €540 a year from the state when you invest in Germany, plus up to €300 per child. Don't leave your money sitting in the bank.", "href": "/en/state-subsidies-heidelberg/", "icon": "img/icons/geschenk.svg"}, {"num": "07", "title": "Income protection", "text": "Without income, things get tight fast. We check whether yours is protected if you can no longer work.", "href": "/en/income-protection-heidelberg/", "icon": "img/icons/einkommen.svg"}, {"num": "08", "title": "Property as an investment", "text": "Buy a flat in cash and rent it out, with no loan and no interest. We show you the full calculation.", "href": "#check", "thema": "immobilien", "icon": "img/icons/immobilie.svg"}],
howTag: "How we work",
howText: [["We advise you in Arabic, German or English: by phone, ", {"hl": "online by video"}, " or at our office in Heidelberg. We take the time until you have ", {"hl": "understood"}, " everything."], ["Only then does anything happen, and we handle the paperwork for you."]],
howMore: "Show more",
howMoreText: ["Our focus is on people with Arab roots who earn well in Germany but never had the system here properly explained: doctors, engineers and teachers.", "We look at the whole picture: health insurance, protecting your income, retirement and building wealth. You get everything in writing and decide calmly."],
followTag: "Follow us",
followText: "Short money tips for Arabs in Germany",
factPeLabel: "Top reviews",
factPeSub: "on ProvenExpert",
factClientsLabel: "clients trust us",
factClientsSub: "advised and supported",
factYearsLabel: "years of experience",
factYearsSub: "in financial advice",
revSwipe: "from our clients. Swipe for more.",
revCount: "16 real messages",
revReadMore: "Read more",
revPrevLabel: "Previous review",
revNextLabel: "Next review",
uspTag: "Your benefits",
uspBlue: "What makes",
uspRest: "our advice different",
usps: [{"title": "No cost for you", "text": "The consultation costs you nothing. If you choose a contract, the provider pays the commission, not you."}, {"title": "We work for you", "text": "We take time for your questions, explain everything in your language and stay your contact after you sign."}, {"title": "No hidden extras", "text": "You see every cost of a contract in writing beforehand. No surprises."}, {"title": "Zero pressure, your pace", "text": "You get everything in writing and decide calmly whether and when to go ahead."}],
stepsMore: "See the process in detail",
igLink: "Follow me on Instagram: @yallafinanzen",
stepsBlue: "How the", stepsRest: "consultation works",
steps: [
{ num: "1", title: "Fill in the form", text: "Enter your first name and number below and pick a time. It takes a minute." },
{ num: "2", title: "First call & analysis", text: "30 minutes by phone, video or at our office in Heidelberg. We look at your job, family and existing contracts." },
{ num: "3", title: "Plan & comparison", text: "You get your personal plan, clearly explained and as a PDF." },
{ num: "4", title: "Questions & next steps", text: "Ask anything. Nothing happens until everything is clear, and the paperwork is handled for you." },
{ num: "5", title: "Support afterwards", text: "Marriage, a child, a new job: you keep one person to talk to." }
],
aboutTag: 'Yalla Finanzen', aboutPre: "About", aboutName: "me",
story: [
{ text: "I’m Karim Adel, founder of Yalla Finanzen. German with Arab roots, but I haven’t always lived here." },
{ text: "I know what it feels like to get letters from your health insurer, the pension office and the tax office in a foreign country and not understand a word. That’s exactly why I founded Yalla Finanzen." },
{ text: "Today I explain the German financial system to doctors, engineers and teachers in their language, and the paperwork gets done for them. Efficiently and without stress." }
],
teamLine: 'Together with my team in Heidelberg, we now look after more than €10 million in assets.',
scarcity: '',
termBlue: 'Pick your time', termRest: 'for the finance check',
calTitle: 'Pick a time for your finance check', calLink: 'Calendar not loading? Pick your time here',
promiseTitle: 'Our promise', promiseText: "If you didn't learn anything new in the call, tell us and we'll donate €50 to a cause of your choice.",
waText: 'Prefer to write?', waBtn: 'Message us on WhatsApp',
gdTitle: 'Enter your number and get the guide instantly', gdConsent: 'I get the guide for free and agree that Yalla Finanzen (Linda Polatschek and Karim Adel) may contact me by phone, WhatsApp or email to offer me a free finance check. My details are stored for this purpose in a customer system (monday.com). I can withdraw this consent at any time and keep the guide. More in the', gdSubmitLabel: 'Unlock the guide now', gdThanks: 'Your guide “%g” is unlocked. We will get back to you within 24 hours.', gdDownload: 'Download the guide now (PDF)',
bkStep1: 'Step 1 of 2', bkStep2: 'Step 2 of 2: Pick your time', bkTitle: 'Where can we reach you?', bkPhone: 'Your phone number', ccLabel: 'Country code', bkEmail: 'Your email', bkConsent: 'I agree that Yalla Finanzen (Linda Polatschek and Karim Adel) may contact me by phone, WhatsApp or email to arrange and carry out my free finance check. My details are stored for this purpose in a customer system (monday.com). I can withdraw this consent at any time. More in the', bkPrivLink: 'privacy policy.', calGateText: 'The calendar is provided by Calendly (USA). Only when you load it are data such as your IP address, name and email sent to Calendly, and Calendly may set cookies. More in the', calGateBtn: 'Load calendar', bkNext: 'Continue to pick a time', bkNote: 'Free. No newsletter, no spam.', bkThanksPre: 'Thank you', bkThanks: 'Now pick your time. If none suits you, we will get back to you within 24 hours.',
cbTitle: 'Prefer the phone?', telText: 'Call us and book your appointment directly.', telNum: '+49 163 1549878', telHours: 'Available daily, weekends included, 10 am–6 pm (CET)', cbOr: 'Or we call you back:', cbBtn: 'Request a callback', cbTopic: 'Topic:', cbName: 'First name', cbPhone: 'Phone number', cbTime: 'When suits you?', cbTimes: [{ v: 'Morning' }, { v: 'Afternoon' }, { v: 'Evening' }], cbConsent: 'I ask Yalla Finanzen to call me back about my topic. My details are used only for this. I can withdraw this at any time.', cbThanks: 'Thank you! We will call you at your preferred time.',
faqPre: 'Frequently asked', faqBlue: 'questions',
faqs: [
{ q: 'Does the finance check cost anything?', a: 'No. The 30 minutes are free.' },
{ q: 'How do you make money?', a: 'If you decide to sign a contract after the call, the provider pays a commission. It goes to Linda Polatschek, who advises you, and to Karim Adel for the initial contact. The advice itself costs you nothing, and whether you sign is entirely your decision.' },
{ q: 'Do I have to sign anything?', a: 'No. You get your plan as a PDF and decide in your own time whether, and with whom, to put it into action.' },
{ q: 'Is my German good enough?', a: 'We speak Arabic, German and English. You choose the language.' },
{ q: 'Can we do it online?', a: 'Yes, by video from anywhere in Germany, or in person at our office in Heidelberg.' }
],
guideText: 'Not ready yet?', guideLink: 'Get the free guide:', guideTag: 'Free guide on this topic', guideNote: 'Explained step by step, as a PDF.', guideBtn: 'Get the free guide', igBtn: 'Unlock free ETF guide now', hlTag: 'New · Free guide', hlTitle: 'Stop letting your money sit: your first ETF savings plan in 6 steps', hlNote: 'Why money in your account loses value every year and how to start investing step by step. As a PDF.',
footAddr: 'Uferstraße 12, 69120 Heidelberg', footReg: '', footGuides: 'Free guides', fg1: 'Health insurance', fg1h: '/en/health-insurance-heidelberg/', fg2: 'ETF savings plan', fg2h: '/en/investing-heidelberg/', fg3: 'Income protection', fg3h: '/en/income-protection-heidelberg/', fg4: 'Retirement', fg4h: '/en/retirement-planning-heidelberg/',
footImp: 'Legal notice', footPriv: 'Privacy policy', footInfo: 'Initial information'
}
};
var lang = this.state.lang;
var self = this;
var ar = lang === 'ar';
var langs = [
{ id: 'de', label: 'DE' },
{ id: 'ar', label: 'عربي' },
{ id: 'en', label: 'EN' }
].map(function (l) {
var active = l.id === lang;
return {
label: l.label,
pressed: active ? 'true' : 'false',
pick: function () { try { var u = new URL(window.location.href); u.searchParams.set('lang', l.id); window.history.replaceState(null, '', u); } catch (e) {} self.setState({ lang: l.id }); },
style: 'min-height: 34px; min-width: 36px; padding: 0 9px; border-radius: 999px; border: none; cursor: pointer; font: inherit; font-size: 13px; font-weight: 600; background: ' + (active ? '#193329' : 'transparent') + '; color: ' + (active ? '#ffffff' : '#193329') + ';'
};
});
var tsel = this.state.topic;
var tv = TOPIC_VIDEOS[['krankenkasse', 'vermoegen', 'rente', 'bu', 'immobilien'][tsel]];
var vidSrc = tv && typeof tv === 'object' ? (tv[lang] || tv.en || tv.ar || tv.de || '') : (tv || '');
var GUIDES_LIVE = true;
var topicTabs = texts[lang].topics.map(function (tp, i) {
var on = i === tsel;
return {
label: tp.label,
selected: on ? 'true' : 'false',
pick: function () { self.setState({ landing: i, topic: i }); },
style: 'min-height: 44px; padding: 0 20px; border-radius: 999px; cursor: pointer; font: inherit; font-size: 15px; font-weight: 600; border: 2px solid ' + (on ? '#f2614d' : '#193329') + '; background: ' + (on ? '#f2614d' : '#ffffff') + '; color: ' + (on ? '#ffffff' : '#193329') + ';'
};
});
var TOPIC_PAGES = { de: ['/krankenversicherung-heidelberg/', '/vermoegensaufbau-heidelberg/', '/altersvorsorge-heidelberg/', '/berufsunfaehigkeit-heidelberg/'], ar: ['/ar/health-insurance-heidelberg/', '/ar/investing-heidelberg/', '/ar/retirement-planning-heidelberg/', '/ar/income-protection-heidelberg/'], en: ['/en/health-insurance-heidelberg/', '/en/investing-heidelberg/', '/en/retirement-planning-heidelberg/', '/en/income-protection-heidelberg/'] };
var base = texts[lang];
var land = this.state.landing;
var navTopics = [base.navStart].concat(base.navTopics).map(function (label, j) {
var i = j === 0 ? 5 : j - 1;
var on = i === land;
return {
label: label,
pressed: on ? 'true' : 'false',
pick: function () { var tp = TOPIC_PAGES[lang] && TOPIC_PAGES[lang][i]; if (tp) { window.location.href = tp; return; } self.setState({ landing: i, topic: i % 5 }); try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {} },
style: 'min-height: 40px; padding: 0 14px; border-radius: 999px; border: none; cursor: pointer; font: inherit; font-size: 15px; font-weight: 600; background: ' + (on ? '#f2614d' : 'transparent') + '; color: ' + (on ? '#ffffff' : '#193329') + ';',
chip: 'flex: none; min-height: 40px; padding: 0 16px; border-radius: 999px; cursor: pointer; font: inherit; font-size: 14px; font-weight: 600; border: 1px solid ' + (on ? '#f2614d' : '#e1e3e6') + '; background: ' + (on ? '#f2614d' : '#ffffff') + '; color: ' + (on ? '#ffffff' : '#193329') + ';'
};
});
var v = base.variants[this.state.landing];
var offerOrder = [0, 1, 3, 2, -1, -1][this.state.landing];
var offer = base.offer.slice();
if (offerOrder > 0) offer = [offer[offerOrder]].concat(offer.filter(function (x, i) { return i !== offerOrder; }));
var t = Object.assign({}, base, { h1: v.h1, sub: v.sub || base.sub, cta: v.cta, ctaShort: v.cta, offer: offer });
var ccList = [['🇩🇪','+49'],['🇦🇹','+43'],['🇨🇭','+41'],['🇪🇬','+20'],['🇲🇦','+212'],['🇩🇿','+213'],['🇹🇳','+216'],['🇸🇾','+963'],['🇯🇴','+962'],['🇱🇧','+961'],['🇮🇶','+964'],['🇵🇸','+970'],['🇸🇦','+966'],['🇦🇪','+971'],['🇹🇷','+90'],['🇬🇧','+44'],['🇫🇷','+33'],['🇳🇱','+31'],['🇺🇸','+1']];
var fullPhone = function (el) { var n = el.phone ? el.phone.value.replace(/[^0-9+]/g, '') : ''; if (n.charAt(0) === '+') return n; return (el.cc ? el.cc.value : '+49') + n.replace(/^0+/, ''); };
var bk = this.state.bk;
var lead = this.state.lead;
var gdDone = !!(this.state.gdDone || {})[tsel];
var curGuide = texts[lang].topics[tsel].guide;
var markGuide = function (l) { var d = Object.assign({}, self.state.gdDone || {}); d[tsel] = true; self.setState({ gdDone: d, gdOpen: false, lead: l }); };
var sendLead = function (form, l, consent) { return window.ylSend(form, { name: l.name, telefon: l.phone, email: l.email, thema: texts.de.topics[self.state.topic].label, guide: form === 'guide' ? texts.de.topics[self.state.topic].guide : '', sprache: lang, einwilligung: consent + (consent.indexOf(' ') > 0 ? ' ' + base.bkPrivLink : '') }); };
var hlDone = !!this.state.hlDone;
var hlSend = function (l, consent) { return window.ylSend('guide', { name: l.name, telefon: l.phone, email: l.email, thema: 'Vermögen (Balken)', guide: texts.de.hlTitle, sprache: lang, einwilligung: consent + (consent.indexOf(' ') > 0 ? ' ' + base.bkPrivLink : '') }); };
var calBase = 'https://calendly.com/karimelmaimouny/30-60mins';
var calQ = 'name=' + encodeURIComponent(this.state.bkName || '') + '&email=' + encodeURIComponent(this.state.bkEmail || '');
return {
countryCodes: ccList.map(function (c) { return { code: c[1], label: c[0] + ' ' + c[1] }; }),
bkFormDisplay: bk === 'cal' ? 'none' : 'flex',
bkCalDisplay: bk === 'cal' ? 'flex' : 'none',
bkThanks: (base.bkThanksPre + (this.state.bkName ? (base.bkSep || ', ') + this.state.bkName : '') + '! ' + base.bkThanks),
calSrc: (bk === 'cal' && this.state.calOn) ? calBase + '?embed_type=Inline&primary_color=193329&' + calQ : 'about:blank',
      calGateDisplay: this.state.calOn ? 'none' : 'flex',
      calFrameDisplay: this.state.calOn ? 'block' : 'none',
      calLoad: function () { self.setState({ calOn: true }); },
// Name/E-Mail nur im eingebetteten Kalender (lädt erst nach Klick, nicht im Browserverlauf); der Link für einen neuen Tab bleibt ohne personenbezogene Daten.
      calLinkUrl: calBase,
      revUrl: GOOGLE_REVIEWS_URL || '#',
      revLinkDisplay: GOOGLE_REVIEWS_URL ? 'inline' : 'none',
      revPrev: function () { var tr = document.getElementById('revTrack'); if (tr) tr.scrollBy({ left: (ar ? 1 : -1) * tr.clientWidth * 0.9, behavior: 'smooth' }); },
      revNext: function () { var tr = document.getElementById('revTrack'); if (tr) tr.scrollBy({ left: (ar ? -1 : 1) * tr.clientWidth * 0.9, behavior: 'smooth' }); },
      homeVidSrc: (function () { var v = HOME_VIDEO; return v && typeof v === 'object' ? (v[lang] || v.ar || v.de || v.en || '') : (v || ''); })(),
      homeVidDisplay: (HOME_VIDEO && (typeof HOME_VIDEO !== 'object' || HOME_VIDEO[lang] || HOME_VIDEO.ar || HOME_VIDEO.de || HOME_VIDEO.en)) ? 'block' : 'none',
      howParas: (t.howText || []).map(function (p) { return (Array.isArray(p) ? p : [p]).map(function (x) { return typeof x === 'string' ? { t: x, style: '' } : { t: x.hl, style: 'color: #f2614d; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; font-weight: 600;' }; }); }),
      reviewsV: t.reviews.map(function (r) { return { quote: r.quote, name: r.name, role: r.role, initial: (r.name || '?').trim().charAt(0).toUpperCase() }; }),
      themes: t.themes.map(function (c, i) { return { num: c.num, icon: c.icon, title: c.title, text: c.text, items: c.items || [], listDisplay: (c.items && c.items.length) ? 'block' : 'none', more: c.more || t.themesMore, href: c.href === '#check' ? (c.thema === 'immobilien' ? ylPage('immobilien', lang) : c.thema ? '/termin?lang=' + lang + '&thema=' + ({ krankenkasse: 'kv' }[c.thema] || c.thema) : ylPage('versicherungen', lang)) : c.href }; }),
      socials: [['instagram', 'Instagram', 'IG'], ['tiktok', 'TikTok', 'TT'], ['facebook', 'Facebook', 'FB']].filter(function (x) { return SOCIAL_LINKS[x[0]]; }).map(function (x) { return { href: SOCIAL_LINKS[x[0]], name: x[1], short: x[2] }; }),
      facts: [
        HOME_FACTS.provenExpertScore ? { num: HOME_FACTS.provenExpertScore + ' ★', label: t.factPeLabel, sub: t.factPeSub } : null,
        HOME_FACTS.clients ? { num: lang === 'en' ? HOME_FACTS.clients.replace('.', ',') : HOME_FACTS.clients, label: t.factClientsLabel, sub: t.factClientsSub } : null,
        HOME_FACTS.years ? { num: HOME_FACTS.years, label: t.factYearsLabel, sub: t.factYearsSub } : null
      ].filter(Boolean),
gdExpanded: this.state.gdOpen ? 'true' : 'false',
gdBtnDisplay: (!gdDone && !this.state.gdOpen) ? 'inline-flex' : 'none',
gdFormDisplay: (!gdDone && this.state.gdOpen) ? 'flex' : 'none',
gdThanksDisplay: gdDone ? 'block' : 'none',
gdDlDisplay: gdDone ? 'inline-flex' : 'none',
// Guides erst nach Karims Freigabe live schalten: GUIDES_LIVE auf true setzen
gdBoxDisplay: GUIDES_LIVE ? 'block' : 'none',
offerH: {"de": "Dein Finanz-Plan in 30 Minuten – kostenlos", "ar": "خطتك المالية في 30 دقيقة – ببلاش", "en": "Your financial plan in 30 minutes – free"}[lang],
offerItems: {"de": ["Wie du dein Geld langfristig absicherst und vermehrst", "Dein Plan für die Altersvorsorge mit ETFs", "Deine persönliche Strategie, auf deine Ziele zugeschnitten"], "ar": ["إزاي تأمّن فلوسك وتكبّرها على المدى الطويل", "خطتك للمعاش بالـ ETFs", "استراتيجيتك الشخصية على حسب أهدافك"], "en": ["How to protect and grow your money for the long term", "Your retirement plan with ETFs", "Your personal strategy, tailored to your goals"]}[lang],
promiseH: {"de": "Unser Versprechen", "ar": "وعدنا ليك", "en": "Our promise"}[lang],
promiseTxt: {"de": "Im ersten Gespräch unterschreibst du nichts. Hat es dir nichts gebracht? Ein Wort, und wir melden uns nie wieder.", "ar": "في أول مكالمة مش هتمضي على أي حاجة. ولو محستش إنها فادتك، قول كلمة واحدة ومش هنكلمك تاني خالص.", "en": "You sign nothing in the first call. Didn't help you? One word and we'll never contact you again."}[lang],
slotsTxt: ({ de: 'Diese Woche noch %n Termine frei', ar: 'فاضل %n مواعيد بس الأسبوع ده', en: 'Only %n slots left this week' })[lang].replace('%n', WEEK_SLOTS),
checkUrl: ylPage(this.state.landing === 5 ? 'vermoegen' : ['kv', 'vermoegen', 'rente', 'bu', 'immobilien'][tsel], lang),
gdPdf: 'guides/' + ['01-krankenkasse', '02-vermoegen', '03-rente', '04-bu', '05-immobilien'][tsel] + '-' + lang + '.pdf',
gdCover: 'img/guides/cover-' + ['krankenkasse', 'vermoegen', 'rente', 'bu', 'immobilien'][tsel] + '-' + lang + '.webp',
gdThanks: base.bkThanksPre + (lead && lead.name ? (base.bkSep || ', ') + lead.name : '') + '! ' + base.gdThanks.replace('%g', curGuide).replace('%e', lead ? lead.email : ''),
gdOpen: async function (e) { if (self.state.lead) { if (!await window.ylSubmit(e.currentTarget, () => sendLead('guide', self.state.lead, 'bereits im vorherigen Formular erteilt, siehe dort'))) return; markGuide(self.state.lead); } else { self.setState({ gdOpen: true }); } },
gdSubmit: async function (e) {
var f = e && e.currentTarget && e.currentTarget.form;
if (f && f.reportValidity && !f.reportValidity()) return;
var el = f ? f.elements : {};
var gl = { name: el.name ? el.name.value.trim() : '', phone: fullPhone(el), email: el.email ? el.email.value.trim() : '' };
if (!await window.ylSubmit(e.currentTarget, () => sendLead('guide', gl, base.gdConsent))) return;
markGuide(gl);
},
bkSubmit: async function (e) {
var f = e && e.currentTarget && e.currentTarget.form;
if (f && f.reportValidity && !f.reportValidity()) return;
var el = f ? f.elements : {};
var l = { name: el.name ? el.name.value.trim() : '', phone: fullPhone(el), email: el.email ? el.email.value.trim() : '' };
if (!await window.ylSubmit(e.currentTarget, () => sendLead('termin', l, base.bkConsent))) return;
self.setState({ bk: 'cal', bkName: l.name, bkEmail: l.email, lead: l });
},
hlBtnDisplay: (!hlDone && !this.state.hlOpen) ? 'inline-flex' : 'none',
hlFormDisplay: (!hlDone && this.state.hlOpen) ? 'flex' : 'none',
hlThanksDisplay: hlDone ? 'block' : 'none',
hlDlDisplay: hlDone ? 'inline-flex' : 'none',
hlPdf: 'guides/02-vermoegen-' + lang + '.pdf',
hlCover: 'img/guides/cover-vermoegen-' + lang + '.webp',
hlThanks: base.bkThanksPre + (lead && lead.name ? (base.bkSep || ', ') + lead.name : '') + '! ' + base.gdThanks.replace('%g', base.hlTitle).replace('%e', lead ? lead.email : ''),
hlOpenFn: async function (e) { if (self.state.lead) { if (!await window.ylSubmit(e.currentTarget, () => hlSend(self.state.lead, 'bereits im vorherigen Formular erteilt, siehe dort'))) return; self.setState({ hlDone: true }); } else { self.setState({ hlOpen: true }); } },
hlSubmit: async function (e) {
var f = e && e.currentTarget && e.currentTarget.form;
if (f && f.reportValidity && !f.reportValidity()) return;
var el = f ? f.elements : {};
var l = { name: el.name ? el.name.value.trim() : '', phone: fullPhone(el), email: el.email ? el.email.value.trim() : '' };
if (!await window.ylSubmit(e.currentTarget, () => hlSend(l, base.gdConsent))) return;
self.setState({ hlDone: true, hlOpen: false, lead: l });
},
inputStyle: 'min-height: 48px; padding: 0 14px; border: 1px solid #c9ccd6; border-radius: 6px; font: inherit; font-size: 16px; font-weight: 400; background: #ffffff; color: #193329;',
t: t,
navTopics: navTopics,
vidSrc: vidSrc,
vidDisplay: vidSrc ? 'block' : 'none',
vidPhDisplay: 'none',
topicTabs: topicTabs,
cur: texts[lang].topics[tsel],
lang: lang,
dir: ar ? 'rtl' : 'ltr',
langs: langs,
font: ar ? "'Tajawal', 'Poppins', sans-serif" : "'Poppins', sans-serif",
upper: ar ? 'none' : 'uppercase',
arrowFlip: ar ? 'scaleX(-1)' : 'none',
top: texts[lang].reviews[0],
h2: 'margin: 0; font-weight: 800; font-size: clamp(26px, 3vw, 36px); line-height: 1.15; text-transform: ' + (ar ? 'none' : 'uppercase') + ';',
eyebrow: 'display: inline-block; padding: 5px 14px; border-radius: 999px; background: rgba(242,97,77,0.14); color: #c63f2c; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: ' + (ar ? 'none' : 'uppercase') + ';',
ctaStyle: 'display: inline-flex; align-items: center; justify-content: center; min-height: 60px; padding: 0 36px; border-radius: 999px; background: #f2614d; color: #ffffff; font-weight: 700; font-size: 16px; letter-spacing: 0.02em; text-transform: ' + (ar ? 'none' : 'uppercase') + '; text-decoration: none;',
forStyle: 'background: #ffffff; padding: 24px 28px; display: flex; flex-direction: column; gap: 8px; border-' + (ar ? 'right' : 'left') + ': 4px solid;',
accentSide: ar ? 'border-right' : 'border-left',
statStyle: 'display: flex; flex-direction: column; gap: 6px; padding-' + (ar ? 'right' : 'left') + ': 18px; border-' + (ar ? 'right' : 'left') + ': 3px solid #193329;'
};
}
}

ylStart(Component);

;

(function(){
  document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.rev-card');if(c)c.classList.toggle('open');});
  function bar(){var t=document.getElementById('revTrack'),b=document.getElementById('revBar');if(!t||!b)return;var max=t.scrollWidth-t.clientWidth,w=Math.max(12,Math.min(100,t.clientWidth/t.scrollWidth*100));var p=max>0?Math.abs(t.scrollLeft)/max:0;b.style.width=w+'%';b.style.left=(p*(100-w))+'%';}
  document.addEventListener('scroll',function(e){if(e.target&&e.target.id==='revTrack')bar();},true);
  window.addEventListener('resize',bar);setTimeout(bar,300);
})();

;
(function(){function chk(){var b=document.querySelector('#top .hero-cta');var v=false;if(b){var r=b.getBoundingClientRect();v=r.bottom>0&&r.top<innerHeight}document.documentElement.classList.toggle('hero-cta-vis',v)}addEventListener('scroll',chk,{passive:true});addEventListener('resize',chk);addEventListener('load',chk);setInterval(chk,700);chk()})();
