/* Dark-theme contrast audit: walks every route, resolves the real background behind each text element and flags anything under a readable ratio. Gradiented surfaces are skipped. Run: NODE_PATH=/tmp/pp/node_modules node gen/contrast-audit.js */
const puppeteer=require('puppeteer-core');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const BASE=process.env.BASE||'http://localhost:8811/';
const ROUTES=['#/','#/learn','#/level/a1','#/review','#/progress','#/plan','#/challenge','#/alphabet','#/dict','#/stories','#/dialogues','#/podcast','#/interests','#/speak','#/kids','#/settings','#/placement','#/mywords','#/compare','#/mistakes'];
(async()=>{
 const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu']});
 const p=await b.newPage();
 await p.setViewport({width:390,height:844,deviceScaleFactor:2,isMobile:true,hasTouch:true});
 await p.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'}]);
 await p.goto(BASE,{waitUntil:'networkidle2'});
 await p.evaluate(()=>localStorage.clear());
 await p.goto(BASE,{waitUntil:'networkidle2'});
 await sleep(700);
 await p.evaluate(()=>{const b=document.getElementById('obBtn'); if(b)b.click();});
 await sleep(500);
 for (const r of ROUTES) {
   await p.evaluate(h=>{location.hash=h;}, r);
   await sleep(650);
   const bad = await p.evaluate(()=>{
     const parse=c=>{const m=c.match(/rgba?\(([^)]+)\)/); if(!m) return null; const a=m[1].split(',').map(Number); return {r:a[0],g:a[1],b:a[2],a:a.length>3?a[3]:1};};
     const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);};
     const eff=el=>{let e=el;while(e){const cs=getComputedStyle(e);const c=parse(cs.backgroundColor);if(c&&c.a>0.6)return c;e=e.parentElement;}return {r:10,g:17,b:32,a:1};};
     const out=[];
     const els=[...document.querySelectorAll('#app *')];
     for(const el of els){
       if(el.closest('.topbar')||el.closest('.d5-top')||el.closest('.lv-hero')||el.closest('.nav'))continue;
       const hasText=[...el.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim().length>1);
       if(!hasText)continue;
       const cs=getComputedStyle(el);
       if(cs.visibility==='hidden'||cs.display==='none'||parseFloat(cs.opacity)<0.5)continue;
       if(cs.backgroundImage&&cs.backgroundImage!=='none')continue;
       const fg=parse(cs.color); if(!fg)continue;
       const bg=eff(el);
       const L1=lum(fg),L2=lum(bg);
       const ratio=(Math.max(L1,L2)+0.05)/(Math.min(L1,L2)+0.05);
       if(ratio<3.2) out.push({t:(el.textContent||'').trim().slice(0,26),cls:(el.className||'').toString().slice(0,24),fg:cs.color,bg:'rgb('+bg.r+','+bg.g+','+bg.b+')',r:Math.round(ratio*10)/10});
     }
     return out.slice(0,6);
   });
   console.log(r, bad.length?JSON.stringify(bad):'OK');
 }
 await b.close();
})();
