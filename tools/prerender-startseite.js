// Rendert die Startseite (DE, Standardansicht) und schreibt das Ergebnis als statisches HTML in <div id="app">,
// damit Suchmaschinen und KI-Crawler ohne JavaScript den Inhalt sehen. JS ersetzt es beim Laden (morphdom).
const {chromium}=require('playwright'); const fs=require('fs');
const file=process.argv[2], url=process.argv[3];
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:'de-DE'});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
let src=fs.readFileSync(file,'utf8').replace(/<div id="app">[\s\S]*?<\/div><!--\/app-->/,'<div id="app"></div>');
fs.writeFileSync(file,src);
await p.goto(url+'?lang=de',{waitUntil:'networkidle'});await p.waitForTimeout(500);
let h=await p.evaluate(()=>document.getElementById('app').innerHTML);
h=h.replace(/ data-yl-click="\d+"/g,'');
if(errs.length) {console.error(errs);process.exit(1);}
src=src.replace('<div id="app"></div>','<div id="app">'+h+'</div><!--/app-->');
fs.writeFileSync(file,src);console.log('snapshot',h.length);await b.close();})();
