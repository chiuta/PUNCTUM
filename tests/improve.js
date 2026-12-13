// Verifică: contoare anunțate, aria-pressed la Favorite, titlul paginii urmează vizualizarea.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}).catch(()=>chromium.launch({args:['--no-sandbox']}));
const p=await b.newPage();const U='file://'+path.resolve(process.argv[2]||'index.html');let f=0;const OK=(c,m)=>{console.log((c?'OK   ':'FAIL ')+m);if(!c)f++};
await p.addInitScript(()=>{try{localStorage.setItem('punctum',JSON.stringify({profSeen:true}))}catch(e){}});
await p.goto(U+'#pts');await p.waitForTimeout(200);
OK(await p.evaluate(()=>document.getElementById('pcount').getAttribute('role')==='status'),'contor puncte: role=status');
const fb=p.locator('button[data-h-click="8"]');OK((await fb.getAttribute('aria-pressed'))==='false','Favorite: aria-pressed=false');
await fb.click();OK((await fb.getAttribute('aria-pressed'))==='true','Favorite: aria-pressed=true după clic');
await p.goto(U+'#tech');await p.waitForTimeout(200);
OK(await p.evaluate(()=>document.getElementById('vcount').getAttribute('role')==='status'),'contor variante: role=status');
await p.goto(U+'#home');await p.waitForTimeout(150);
const a=p.locator('#nav a[data-k="pts"]');await a.focus();await p.keyboard.press('Enter');await p.waitForTimeout(250);
OK(await p.evaluate(()=>/^.+ — PUNCTUM$/.test(document.title)&&!/atlas/.test(document.title)),'titlul paginii urmează vizualizarea ('+await p.title()+')');
OK(await p.evaluate(()=>document.activeElement&&document.activeElement.closest('#nav')!==null),'focusul rămâne pe linkul de navigare');
await p.goto(U+'#home');await p.waitForTimeout(150);
await p.focus('#q');await p.keyboard.type('a');OK(await p.evaluate(()=>document.activeElement.id==='q'),'focusul din căutare nu este furat');
await b.close();console.log('probleme:',f);process.exit(f?1:0)})();
