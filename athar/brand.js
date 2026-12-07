(function(){
var KEY='ath-theme', NAME="أثر", LAT="ATHAR", DED="صدقة جارية على روح الحاج مهران عبد العال", KIND="ring", MED="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 400\" width=\"100%\" role=\"img\" aria-label=\"أثر\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linejoin=\"round\"><path d=\"M254.00,150.00 A16.64,16.64 0 0 1 251.73,171.62M251.73,171.62 A16.64,16.64 0 0 1 245.01,192.30M245.01,192.30 A16.64,16.64 0 0 1 234.14,211.13M234.14,211.13 A16.64,16.64 0 0 1 219.59,227.29M219.59,227.29 A16.64,16.64 0 0 1 202.00,240.07M202.00,240.07 A16.64,16.64 0 0 1 182.14,248.91M182.14,248.91 A16.64,16.64 0 0 1 160.87,253.43M160.87,253.43 A16.64,16.64 0 0 1 139.13,253.43M139.13,253.43 A16.64,16.64 0 0 1 117.86,248.91M117.86,248.91 A16.64,16.64 0 0 1 98.00,240.07M98.00,240.07 A16.64,16.64 0 0 1 80.41,227.29M80.41,227.29 A16.64,16.64 0 0 1 65.86,211.13M65.86,211.13 A16.64,16.64 0 0 1 54.99,192.30M54.99,192.30 A16.64,16.64 0 0 1 48.27,171.62M48.27,171.62 A16.64,16.64 0 0 1 46.00,150.00M46.00,150.00 A16.64,16.64 0 0 1 48.27,128.38M48.27,128.38 A16.64,16.64 0 0 1 54.99,107.70M54.99,107.70 A16.64,16.64 0 0 1 65.86,88.87M65.86,88.87 A16.64,16.64 0 0 1 80.41,72.71M80.41,72.71 A16.64,16.64 0 0 1 98.00,59.93M98.00,59.93 A16.64,16.64 0 0 1 117.86,51.09M117.86,51.09 A16.64,16.64 0 0 1 139.13,46.57M139.13,46.57 A16.64,16.64 0 0 1 160.87,46.57M160.87,46.57 A16.64,16.64 0 0 1 182.14,51.09M182.14,51.09 A16.64,16.64 0 0 1 202.00,59.93M202.00,59.93 A16.64,16.64 0 0 1 219.59,72.71M219.59,72.71 A16.64,16.64 0 0 1 234.14,88.87M234.14,88.87 A16.64,16.64 0 0 1 245.01,107.70M245.01,107.70 A16.64,16.64 0 0 1 251.73,128.38M251.73,128.38 A16.64,16.64 0 0 1 254.00,150.00\"/><circle cx=\"150\" cy=\"150\" r=\"95\" stroke-width=\"1.1\" opacity=\"0.85\"/></g><g fill=\"currentColor\"><path d=\"M150,18 L143,32 L150,46 L157,32 Z\"/></g><text x=\"150\" y=\"322\" text-anchor=\"middle\" font-family=\"DejaVu Serif,serif\" font-size=\"26\" letter-spacing=\"10\" fill=\"currentColor\">ATHAR</text><path d=\"M60,348 H240\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\"0.55\"/></svg>";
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
    box.innerHTML="<button data-t=\"1\" aria-pressed=\"false\" title=\"وردي هادئ\" style=\"background:#a34a5a\"></button><button data-t=\"2\" aria-pressed=\"false\" title=\"زيتوني\" style=\"background:#5f7040\"></button><button data-t=\"3\" aria-pressed=\"false\" title=\"دخاني ونحاسي\" style=\"background:#c98a4b\"></button>";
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