(function(){
var KEY='ath-theme', NAME="غَيْث", LAT="GHAYTH", DED="صدقة جارية على روح الحاج محمود عبد الصادق", KIND="arch", MED="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 400\" width=\"100%\" role=\"img\" aria-label=\"غيث\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M44,300 L44,110 C44,70 90,40 160,40 C230,40 276,70 276,110 L276,300\"/><path d=\"M53,294 L53,112 C53,80 96,51 160,51 C224,51 267,80 267,112 L267,294\" stroke-width=\"1.1\" opacity=\"0.8\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M22.00,89.51 L25.90,96.58 L33.66,94.34 L31.42,102.10 L38.49,106.00 L31.42,109.90 L33.66,117.66 L25.90,115.42 L22.00,122.49 L18.10,115.42 L10.34,117.66 L12.58,109.90 L5.51,106.00 L12.58,102.10 L10.34,94.34 L18.10,96.58 Z\"/><path d=\"M25.25,98.15 L25.37,102.63 L29.85,102.75 L26.76,106.00 L29.85,109.25 L25.37,109.37 L25.25,113.85 L22.00,110.76 L18.75,113.85 L18.63,109.37 L14.15,109.25 L17.24,106.00 L14.15,102.75 L18.63,102.63 L18.75,98.15 L22.00,101.24 Z\"/><circle cx=\"22\" cy=\"106\" r=\"1.70\" fill=\"currentColor\" stroke=\"none\"/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"><path d=\"M298.00,89.51 L301.90,96.58 L309.66,94.34 L307.42,102.10 L314.49,106.00 L307.42,109.90 L309.66,117.66 L301.90,115.42 L298.00,122.49 L294.10,115.42 L286.34,117.66 L288.58,109.90 L281.51,106.00 L288.58,102.10 L286.34,94.34 L294.10,96.58 Z\"/><path d=\"M301.25,98.15 L301.37,102.63 L305.85,102.75 L302.76,106.00 L305.85,109.25 L301.37,109.37 L301.25,113.85 L298.00,110.76 L294.75,113.85 L294.63,109.37 L290.15,109.25 L293.24,106.00 L290.15,102.75 L294.63,102.63 L294.75,98.15 L298.00,101.24 Z\"/><circle cx=\"298\" cy=\"106\" r=\"1.70\" fill=\"currentColor\" stroke=\"none\"/></g><path d=\"M160,34 L152,18 L160,0 L168,18 Z\" fill=\"currentColor\" stroke=\"none\"/></g><g fill=\"currentColor\" opacity=\"0.95\"><path d=\"M64.00,136.00 C65.95,139.00 67.00,141.25 67.00,143.05 A3.00,3.00 0 0 1 61.00,143.05 C61.00,141.25 62.05,139.00 64.00,136.00 Z\"/><path d=\"M256.00,136.00 C257.95,139.00 259.00,141.25 259.00,143.05 A3.00,3.00 0 0 1 253.00,143.05 C253.00,141.25 254.05,139.00 256.00,136.00 Z\"/></g><text x=\"160\" y=\"326\" text-anchor=\"middle\" font-family=\"DejaVu Serif,serif\" font-size=\"24\" letter-spacing=\"9\" fill=\"currentColor\">GHAYTH</text><path d=\"M78,352 H242\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.55\"/></svg>";
var DEDHTML='<span class="ath-dot"></span>'+DED+'<span class="ath-dot"></span>';
function cur(){var t=localStorage.getItem(KEY);return (t==='1'||t==='2'||t==='3')?t:'1';}
function setTheme(t){localStorage.setItem(KEY,t);document.documentElement.setAttribute('data-ath',t);sync();}
function sync(){
  var t=cur();
  document.querySelectorAll('.ath-sw button').forEach(function(b){
    b.setAttribute('aria-pressed', b.getAttribute('data-t')===t?'true':'false');
  });
}
function setText(el,txt){ if(el && el.textContent!==txt) el.textContent=txt; }
function brand(){
  document.querySelectorAll('.zad-brand b').forEach(function(e){setText(e,NAME)});
  document.querySelectorAll('.zad-brand span').forEach(function(e){setText(e,LAT)});
  document.querySelectorAll('.zad-dedic').forEach(function(e){
    if(e.closest('.zad-splash')) return;
    if(e.innerHTML!==DEDHTML) e.innerHTML=DEDHTML;
  });
  var sp=document.querySelector('.zad-splash');
  if(sp){
    var w=sp.querySelector('.zad-mark-wrap');
    if(w && !w.querySelector('.ath-med')){
      w.innerHTML='<div class="ath-med ath-med-'+KIND+'">'+MED+'<div class="ath-nmwrap"><b class="ath-nm">'+NAME+'</b></div></div>';
      w.style.width='198px'; w.style.height='auto'; w.style.display='block';
    }
    var sub=sp.querySelector('.zad-splash-sub');
    if(sub && sub.innerHTML!==DEDHTML) sub.innerHTML=DEDHTML;
    var d=sp.querySelector('.zad-dedic-s');
    if(d && d.style.display!=='none') d.style.display='none';
  }
  var top=document.querySelector('.zad-top');
  if(top && !top.querySelector('.ath-sw')){
    var box=document.createElement('div');
    box.className='ath-sw'; box.setAttribute('role','group'); box.setAttribute('aria-label','اللون');
    box.innerHTML="<button data-t=\"1\" aria-pressed=\"false\" title=\"فيروزي\" style=\"background:#17756c\"></button><button data-t=\"2\" aria-pressed=\"false\" title=\"بنفسجي عاجي\" style=\"background:#6a3f7d\"></button><button data-t=\"3\" aria-pressed=\"false\" title=\"زمردي ليلي\" style=\"background:#7fcbb0\"></button>";
    box.querySelectorAll('button').forEach(function(b){
      b.addEventListener('click',function(ev){ev.stopPropagation();setTheme(b.getAttribute('data-t'));});
    });
    top.appendChild(box);
    sync();
  }
}
document.documentElement.setAttribute('data-ath',cur());
var t=null;
function queue(){ if(t) return; t=setTimeout(function(){t=null;brand();},120); }
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',brand);
window.addEventListener('load',brand);
brand();
})();