/* TNIC Admin app: install button + platform guide (works on Windows, Mac, Linux, Android, iPhone, iPad) */
(function(){
var css=''+
'.ia-btn{display:inline-flex;align-items:center;gap:8px;margin-right:12px;border:1px solid rgba(169,80,47,.35);background:#fff8ee;color:#a9502f;border-radius:999px;padding:8px 14px;font:600 13px/1 "IBM Plex Sans",sans-serif;cursor:pointer;transition:background .2s,color .2s}'+
'.ia-btn:hover{background:#a9502f;color:#fff}.ia-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'+
'.ia-ov{position:fixed;inset:0;z-index:9998;background:rgba(35,35,35,.55);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px;animation:iaF .25s ease}'+
'@keyframes iaF{from{opacity:0}to{opacity:1}}@keyframes iaU{from{transform:translateY(18px);opacity:0}to{transform:none;opacity:1}}'+
'.ia-box{width:min(520px,100%);max-height:90vh;overflow:auto;background:#fbf6ef;border-radius:26px;box-shadow:0 40px 80px -30px rgba(0,0,0,.6);font-family:"IBM Plex Sans",sans-serif;color:#232323;animation:iaU .3s ease}'+
'.ia-hd{position:relative;padding:26px 28px 22px;background:linear-gradient(135deg,#a9502f,#c4693f 60%,#c9a05a);color:#fff;border-radius:26px 26px 0 0;display:flex;gap:16px;align-items:center}'+
'.ia-hd img{flex:none;width:64px;height:64px;border-radius:18px;box-shadow:0 10px 24px -10px rgba(0,0,0,.5);border:2px solid rgba(255,255,255,.6)}'+
'.ia-hd h2{margin:0;font:600 30px/1.05 "Cormorant Garamond",serif}.ia-hd p{margin:4px 0 0;font-size:13.5px;opacity:.92}'+
'.ia-x{position:absolute;top:12px;right:14px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:20px;cursor:pointer}'+
'.ia-bd{padding:22px 28px 26px;display:grid;gap:16px}'+
'.ia-go{border:0;border-radius:16px;padding:15px 18px;background:#232323;color:#fff;font:600 15px/1 "IBM Plex Sans",sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px}.ia-go:hover{background:#a9502f}'+
'.ia-st{display:grid;gap:10px;margin:0;padding:0;list-style:none;counter-reset:s}.ia-st li{counter-increment:s;display:grid;grid-template-columns:30px 1fr;gap:12px;align-items:start;font-size:14.5px;line-height:1.5}'+
'.ia-st li:before{content:counter(s);width:30px;height:30px;border-radius:50%;background:#f2e3d3;color:#a9502f;font:600 14px/30px "IBM Plex Sans",sans-serif;text-align:center}'+
'.ia-st b{font-weight:600}.ia-ic{display:inline-block;vertical-align:-3px;width:17px;height:17px;fill:none;stroke:#a9502f;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'+
'.ia-pl{display:flex;flex-wrap:wrap;gap:6px}.ia-pl button{border:1px solid #e4d6c4;background:#fff;border-radius:999px;padding:7px 12px;font:500 12.5px/1 "IBM Plex Sans",sans-serif;color:#5c5c5c;cursor:pointer}.ia-pl button.on{background:#a9502f;border-color:#a9502f;color:#fff}'+
'.ia-dl{background:#fff;color:#a9502f;border:2px solid #a9502f}.ia-dl:hover{background:#a9502f;color:#fff}'+
'.ia-note{margin:0;font-size:13px;color:#6b5f55;line-height:1.5;padding:12px 14px;background:#f3ebe0;border-radius:14px}.ia-ok{color:#2f7a3b;font-weight:600}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var ua=navigator.userAgent,isIOS=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),
 isAnd=/Android/i.test(ua),isMac=/Macintosh/.test(ua)&&!isIOS,isFF=/Firefox\//.test(ua),isEdge=/Edg\//.test(ua),
 isSaf=/Safari\//.test(ua)&&!/Chrome|CriOS|FxiOS|EdgiOS|Edg\//.test(ua),isWin=/Windows/.test(ua);
var prompt=null,admin=/superadmin/.test(location.pathname),APP=admin?'TNIC Superadmin':'TNIC Admin';
function standalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
var SH='<svg class="ia-ic" viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8"/></svg>',
 PL='<svg class="ia-ic" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
 DOTS='<svg class="ia-ic" viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/></svg>',
 INS='<svg class="ia-ic" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 7.5v6M9.5 11l2.5 2.5 2.5-2.5M8 21h8"/></svg>';
var BR=/Brave/.test(ua)?'brave':/SamsungBrowser/.test(ua)?'samsung':/Edg(e|A|iOS)?\//.test(ua)?'edge':/OPR\/|Opera/.test(ua)?'opera':/Firefox\/|FxiOS/.test(ua)?'firefox':/CriOS|Chrome\//.test(ua)?((navigator.brave)?'brave':'chrome'):isSaf?'safari':'other';
var BRN={samsung:'Samsung Internet',edge:'Microsoft Edge',opera:'Opera',firefox:'Firefox',chrome:'Chrome',brave:'Brave',safari:'Safari',other:'your browser'}[BR];
function iosShare(){return BR==='chrome'?'Tap the <b>Share</b> button '+SH+' in the address bar.':BR==='edge'?'Tap the menu <b>⋯</b>, then <b>Share</b> '+SH+'.':BR==='firefox'?'Tap the menu <b>☰</b>, then <b>Share</b> '+SH+'.':BR==='brave'?'Tap <b>⋯</b> at the bottom, then <b>Share</b> '+SH+'.':BR==='safari'?'Tap the <b>Share</b> button '+SH+'. On newer iPhones it is inside the <b>⋯</b> button next to the address bar.':'Open the browser menu and tap <b>Share</b> '+SH+'.'}
function andStep(){return BR==='samsung'?'Tap the menu <b>☰</b>, then <b>Add page to → Home screen</b>.':BR==='firefox'?'Tap the menu <b>⋮</b>, then <b>Add app to Home screen</b> (or <b>Install</b>).':BR==='edge'?'Tap the menu <b>⋯</b>, then <b>Add to phone</b> (or <b>Install app</b>).':BR==='opera'?'Tap the menu <b>⋮</b>, then <b>Add to → Home screen</b>.':'Tap the menu '+DOTS+', then <b>Install app</b> (or <b>Add to Home screen</b>).'}
function deskStep(){return BR==='safari'?'In the menu bar choose <b>File → Add to Dock</b>, then <b>Add</b>.':BR==='firefox'?'Firefox on computers can’t install web apps, so use <b>Download shortcut</b> below — it works in every browser.':BR==='edge'?'Click the install icon '+INS+' in the address bar, or the menu <b>⋯ → Apps → Install this site as an app</b>.':BR==='opera'?'Click the install icon '+INS+' in the address bar, or the menu → <b>Install</b>.':'Click the install icon '+INS+' at the right end of the address bar (or the menu '+DOTS+' → <b>Cast, save and share → Install page as app</b>).'}
var GUIDE={
 iphone:{t:'iPhone & iPad',s:function(){return ['Open this page in the <b>Safari app</b> itself (or Chrome, Edge, Firefox, Brave), not inside another app like WhatsApp or Claude. You are using <b>'+BRN+'</b>.',iosShare(),'<b>Swipe up</b> on the Share screen and tap <b>Add to Home Screen</b> '+PL+', then <b>Add</b>. Not there? Scroll to the bottom, tap <b>Edit Actions…</b> and add it.','Open <b>'+APP+'</b> from your Home Screen and sign in. Turn on call alerts inside the app.']}},
 android:{t:'Android',s:function(){return ['Works in Chrome, Samsung Internet, Edge, Firefox, Opera and Brave. You are using <b>'+BRN+'</b>.',andStep(),'Confirm with <b>Install</b> or <b>Add</b>.','Open <b>'+APP+'</b> from your apps and sign in.']}},
 windows:{t:'Windows',s:function(){return ['You are using <b>'+BRN+'</b>.',deskStep(),BR==='firefox'?'Double-click the downloaded file to open '+APP+'. Move it to your desktop to keep it handy.':'Click <b>Install</b>. '+APP+' opens in its own window and is added to your Start menu and desktop.']}},
 mac:{t:'Mac',s:function(){return ['You are using <b>'+BRN+'</b>.',deskStep(),BR==='firefox'?'Open the downloaded file to start '+APP+'. Drag it to the Dock to keep it handy.':'Open <b>'+APP+'</b> from the Dock or Launchpad and sign in.']}},
 linux:{t:'Linux / Chromebook',s:function(){return ['You are using <b>'+BRN+'</b>.',deskStep(),BR==='firefox'?'Open the downloaded file (allow it to run if asked) to start '+APP+'.':'Click <b>Install</b>. The app appears in your app launcher.']}}
};
function shortcut(k){var url=new URL(admin?'superadmin.html':'staff.html',location.href).href,ico=new URL(admin?'img/sa-icon.ico':'img/staff-icon.ico',location.href).href,f,body,type='application/octet-stream';
 if(k==='mac'){f=APP+'.webloc';body='<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0"><dict><key>URL</key><string>'+url+'</string></dict></plist>\n'}
 else if(k==='linux'){f=APP.replace(/\s+/g,'-')+'.desktop';body='[Desktop Entry]\nType=Link\nName='+APP+'\nComment=The Narrative Intelligence Company\nURL='+url+'\nIcon='+new URL(admin?'img/sa-icon-192.png':'img/staff-icon-192.png',location.href).href+'\n'}
 else{f=APP+'.url';body='[InternetShortcut]\r\nURL='+url+'\r\nIconFile='+ico+'\r\nIconIndex=0\r\n'}
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:type}));a.download=f;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)}
function cur(){return isIOS?'iphone':isAnd?'android':isMac?'mac':isWin?'windows':'linux'}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function open(){if(document.querySelector('.ia-ov'))return;
 var ov=el('div','ia-ov'),bx=el('div','ia-box');ov.appendChild(bx);ov.onclick=function(e){if(e.target===ov)ov.remove()};
 var hd=el('div','ia-hd','<img src="img/'+(admin?'sa':'staff')+'-icon-192.png" alt=""><div><h2>'+APP+' app</h2><p>The Narrative Intelligence Company · same look, same account, same settings</p></div>');
 var x=el('button','ia-x','&times;');x.type='button';x.setAttribute('aria-label','Close');x.onclick=function(){ov.remove()};hd.appendChild(x);bx.appendChild(hd);
 var bd=el('div','ia-bd');bx.appendChild(bd);
 if(standalone()){bd.appendChild(el('p','ia-note','<span class="ia-ok">✓ You are using the installed app.</span> It updates itself whenever the dashboard is updated.'));}
 else{
  if(prompt){var g=el('button','ia-go','<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>Install '+APP);g.type='button';
   g.onclick=function(){prompt.prompt();prompt.userChoice.then(function(c){if(c&&c.outcome==='accepted'){bd.innerHTML='';bd.appendChild(el('p','ia-note','<span class="ia-ok">✓ Installed.</span> Open '+APP+' from your desktop, Start menu, Dock or Home Screen.'))}prompt=null})};bd.appendChild(g)}
  var pl=el('div','ia-pl'),steps=el('ol','ia-st'),note=el('p','ia-note'),dl=el('button','ia-go ia-dl','<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>Download shortcut');dl.type='button';
  function show(k){[].forEach.call(pl.children,function(b){b.classList.toggle('on',b.dataset.k===k)});steps.innerHTML=GUIDE[k].s().map(function(x){return '<li><span>'+x+'</span></li>'}).join('');
   var desk=k==='windows'||k==='mac'||k==='linux';dl.style.display=desk?'':'none';dl.onclick=function(){shortcut(k)};
   note.innerHTML=desk?'<b>Download shortcut</b> works in <b>every</b> browser: it saves a small file that opens '+APP+' straight away. Installing gives you its own app window where your browser supports it.'+(prompt?'':' <br><b>No install icon?</b> If the other TNIC app was installed on this computer before 29 December, open it, go to its menu ⋮ → <b>Uninstall</b>, reload this page and install again.'):'The app uses your normal dashboard sign-in. Updates arrive automatically, so there is nothing to re-download.'}
  Object.keys(GUIDE).forEach(function(k){var b=el('button','',GUIDE[k].t);b.type='button';b.dataset.k=k;b.onclick=function(){show(k)};pl.appendChild(b)});
  bd.appendChild(el('p','',prompt?'<b>Or install by hand</b> — pick your device:':'<b>Pick your device</b> and follow the steps:'));bd.appendChild(pl);bd.appendChild(steps);bd.appendChild(dl);bd.appendChild(note);show(cur())}
 document.body.appendChild(ov)}
function addBtn(){var br=document.querySelector('.brand > span:last-child');if(!br||document.querySelector('.ia-btn'))return;
 var b=el('button','ia-btn','<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg><span>'+(standalone()?'App':'Get the app')+'</span>');b.type='button';b.onclick=open;br.insertBefore(b,br.firstChild)}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();prompt=e});
window.addEventListener('appinstalled',function(){prompt=null});
if('serviceWorker' in navigator)try{navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(function(){})}catch(e){}
function go(){addBtn();if(/install/.test(location.hash))setTimeout(open,400)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
window.NICInstall={open:open};
})();
