/* Staff mailbox shared by staff.html and superadmin.html */
(function(){
var I={
 mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 5.5 8-5.5"/></svg>',
 send:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h11"/><path d="M20.5 12L4 4.5l2.6 7.5L4 19.5z"/></svg>',
 search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
 back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
 tick:'<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M1.5 8.5l4 4 8-9"/></svg>',
 ticks:'<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M1.5 8.5l4 4 8-9"/><path d="M9.5 12.5l8-9"/></svg>',
 phone:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3.2l1.6 4.2-2.1 1.5a11 11 0 0 0 6.6 6.6l1.5-2.1L20 15.8V19a1.5 1.5 0 0 1-1.6 1.5C10.4 20 4 13.6 3.5 5.6A1.5 1.5 0 0 1 5 4z"/></svg>',
 video:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.5l6-3.5v10l-6-3.5z"/></svg>',
 mic:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',
 micoff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 10V6a3 3 0 0 0-5.8-1M9 9v2a3 3 0 0 0 4.7 2.5M5.5 11a6.5 6.5 0 0 0 10.4 5.2M18.5 11a6.4 6.4 0 0 1-.6 2.7M12 17.5V21M3 3l18 18"/></svg>',
 screen:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4M12 13.5V8M9.2 10.6 12 7.8l2.8 2.8"/></svg>',
 screenoff:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4M9 8l6 6M15 8l-6 6"/></svg>',
 bell:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/></svg>',
 camoff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6h3.5a2 2 0 0 1 2 2v3.5l6-3.5v10l-3-1.7M15.5 15.5V16a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M3 3l18 18"/></svg>',
 hang:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14.5c5-5 13-5 18 0l-1.8 2.3-3.6-1.3v-2.6a10 10 0 0 0-7.2 0v2.6l-3.6 1.3z"/></svg>',
 shield:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z"/></svg>'
};
var css=''+
'.mbi svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'+
'.mb-tabi{display:inline-block;width:17px;height:17px;margin-right:7px;vertical-align:-3px}'+
'.mb{--mb-t:#a9502f;--mb-t2:#c4693f;--mb-g:#c9a05a;--mb-l:#ebe4d8;--mb-s:#6b645b;--mb-bg:#fbf8f3;margin-top:18px;border:1px solid var(--mb-l);border-radius:24px;overflow:hidden;background:#fff;box-shadow:0 24px 60px -30px rgba(60,35,15,.35),0 2px 6px rgba(60,35,15,.05)}'+
'.mb-hd{display:flex;align-items:center;gap:14px;padding:18px 22px;background:linear-gradient(120deg,#fff 0,#fbf4ea 60%,#f6e8d6 100%);border-bottom:1px solid var(--mb-l)}'+
'.mb-logo{width:46px;height:46px;flex:none;border-radius:14px;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,var(--mb-t2),var(--mb-t));box-shadow:0 8px 18px -8px rgba(169,80,47,.8)}.mb-logo .mbi{width:24px;height:24px}'+
'.mb-hd h2{font:600 28px/1 "Cormorant Garamond",Georgia,serif;margin:0}.mb-hd p{margin:3px 0 0;color:var(--mb-s);font-size:13.5px;display:flex;align-items:center;gap:6px}.mb-hd p .mbi{width:14px;height:14px;color:var(--mb-g)}'+
'.mb-chip{margin-left:auto;padding:6px 14px;border-radius:999px;background:#fff;border:1px solid var(--mb-l);font-size:13px;font-weight:600;color:var(--mb-s);white-space:nowrap}.mb-chip.hot{background:var(--mb-t);border-color:var(--mb-t);color:#fff}'+
'.mb-body{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);min-height:560px}'+
'.mb-side{border-right:1px solid var(--mb-l);display:flex;flex-direction:column;background:var(--mb-bg);min-height:0}'+
'.mb-find{position:relative;margin:14px 14px 6px}.mb-find .mbi{position:absolute;left:13px;top:50%;width:17px;height:17px;transform:translateY(-50%);color:#a39a8e}.mb-find input{padding-left:40px;min-height:42px;border-radius:999px;background:#fff;border:1px solid var(--mb-l);font-size:14.5px}'+
'.mb-list{overflow:auto;flex:1;padding:4px 10px 14px}'+
'.mb-g{padding:14px 10px 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:#9a7a3c}'+
'.mb-c{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:2px 12px;align-items:center;width:100%;text-align:left;padding:10px 12px;margin:2px 0;border:1px solid transparent;border-radius:16px;background:transparent;color:#232323;font-weight:400;min-height:0;cursor:pointer;transition:background .15s,border-color .15s,box-shadow .15s}'+
'.mb-c:hover{background:#fff;border-color:var(--mb-l)}.mb-c.on{background:#fff;border-color:#e7c9b6;box-shadow:0 6px 18px -10px rgba(169,80,47,.55)}'+
'.mb-c.self{cursor:default;opacity:.7}.mb-c.self:hover{background:transparent;border-color:transparent}'+
'.mb-av{position:relative;grid-row:span 2;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font:600 15px "IBM Plex Sans",sans-serif;color:#fff;background:linear-gradient(145deg,#c97a55,#a9502f);letter-spacing:.02em}'+
'.mb-av.owner{background:linear-gradient(145deg,#d9b46d,#a77f36)}'+'.mb-av.idav{background:#fff!important;border:1px solid #ecdcc0;box-shadow:0 4px 10px -6px rgba(169,80,47,.6)}.mb-av.idav.owner{border-color:#e8d39f;background:#fffaf0!important}.mb-idi{display:block;width:72%;height:72%}'+
'.mb-idc{right:auto!important;left:-5px;bottom:-5px!important;width:18px!important;height:18px!important}.mb-av i{position:absolute;right:-1px;bottom:-1px;width:13px;height:13px;border-radius:50%;background:#c62828;border:2.5px solid #fff}.mb-av i.on{background:#2e9e4f}'+
'.mb-nm{display:flex;align-items:baseline;gap:8px;min-width:0}.mb-nm b{font-weight:600;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
'.mb-when{font-size:11.5px;color:#9b9287;white-space:nowrap;justify-self:end}'+
'.mb-pv{grid-column:2;color:var(--mb-s);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}.mb-c.unread .mb-pv{color:#232323;font-weight:600}'+
'.mb-n{justify-self:end;min-width:22px;height:22px;padding:0 7px;border-radius:999px;background:var(--mb-t);color:#fff;font-size:12px;font-weight:700;display:grid;place-items:center}'+
'.mb-none{color:var(--mb-s);font-size:13.5px;padding:4px 12px 8px;margin:0}'+
'.mb-main{display:flex;flex-direction:column;min-height:560px;min-width:0}'+
'.mb-top{display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--mb-l);background:#fff;min-height:74px}'+
'.mb-top .mb-av{grid-row:auto;width:42px;height:42px}.mb-top b{display:block;font-size:16px}.mb-top small{display:block;color:var(--mb-s);font-size:13px}'+
'.mb-role{display:inline-block;padding:1px 9px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;background:#f6e9e2;color:var(--mb-t);margin-left:6px;vertical-align:2px}.mb-role.owner{background:#f6eedc;color:#8a6623}'+
'.mb-back{display:none;width:38px;height:38px;min-height:0;padding:0;border-radius:50%;border:1px solid var(--mb-l);background:#fff;color:#232323;place-items:center}.mb-back .mbi{width:18px;height:18px}'+
'.mb-msgs{flex:1;overflow:auto;padding:22px 26px;display:flex;flex-direction:column;gap:3px;max-height:62vh;background-color:var(--mb-bg);background-image:radial-gradient(rgba(169,80,47,.07) 1px,transparent 1px);background-size:18px 18px}'+
'.mb-m{position:relative;max-width:min(76%,560px);padding:10px 15px 8px;border-radius:18px;white-space:pre-wrap;overflow-wrap:anywhere;background:#fff;border:1px solid var(--mb-l);align-self:flex-start;box-shadow:0 2px 6px -3px rgba(60,35,15,.15);line-height:1.5;font-size:15px}'+
'.mb-m.first{margin-top:10px}.mb-m:not(.me).first{border-top-left-radius:6px}'+
'.mb-m.me{align-self:flex-end;color:#fff;background:linear-gradient(145deg,var(--mb-t2),var(--mb-t));border-color:transparent;box-shadow:0 6px 16px -10px rgba(169,80,47,.9)}.mb-m.me.first{border-top-right-radius:6px}'+
'.mb-m time{display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:11px;opacity:.7;margin-top:3px}.mb-m time .mbi{width:16px;height:11px}.mb-m time.read{opacity:1}.mb-m time.read .mbi{color:#ffe2a8}'+
'.mb-day{align-self:center;margin:14px 0 4px;font-size:11.5px;font-weight:600;letter-spacing:.04em;color:var(--mb-s);background:#fff;border:1px solid var(--mb-l);border-radius:999px;padding:3px 14px}'+
'.mb-form{padding:14px 18px 10px;border-top:1px solid var(--mb-l);background:#fff}'+
'.mb-box{display:flex;align-items:flex-end;gap:8px;padding:6px 6px 6px 18px;border:1px solid var(--mb-l);border-radius:26px;background:var(--mb-bg);transition:border-color .15s,box-shadow .15s}'+
'.mb-box:focus-within{border-color:#d9a98f;box-shadow:0 0 0 4px rgba(169,80,47,.12);background:#fff}'+
'.mb-box textarea{flex:1;border:0;background:transparent;min-height:40px;max-height:160px;padding:9px 0;resize:none;outline:0!important;font-size:15px;line-height:1.45}'+
'.mb-send{flex:none;width:44px;height:44px;min-height:0;padding:0;border:0;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,var(--mb-t2),var(--mb-t));box-shadow:0 6px 14px -6px rgba(169,80,47,.9);cursor:pointer;transition:transform .15s}.mb-send:hover{transform:translateY(-1px)}.mb-send:disabled{opacity:.45;transform:none;box-shadow:none}.mb-send .mbi{width:20px;height:20px}'+
'.mb-hint{margin:6px 4px 0;font-size:11.5px;color:#a39a8e}'+
'.mb-empty{margin:auto;text-align:center;padding:40px 24px;max-width:340px;color:var(--mb-s)}.mb-empty .mb-big{width:84px;height:84px;margin:0 auto 16px;border-radius:26px;display:grid;place-items:center;color:var(--mb-t);background:#fff;border:1px solid var(--mb-l);box-shadow:0 14px 30px -18px rgba(169,80,47,.7)}.mb-empty .mb-big .mbi{width:40px;height:40px}'+
'.mb-empty h3{font:600 24px "Cormorant Garamond",Georgia,serif;color:#232323;margin:0 0 6px}.mb-empty p{margin:0;font-size:14.5px}'+
'.mb-err{margin:0;padding:0 20px 10px;color:#b3261e;font-size:13.5px}.mb-err:empty{display:none}'+
'.mb-badge{display:inline-grid;place-items:center;min-width:20px;height:20px;padding:0 6px;margin-left:7px;border-radius:999px;background:#c62828;color:#fff;font-size:11.5px;font-weight:700;line-height:1;vertical-align:1px}'+
'.mb-calls{margin-left:auto;display:flex;gap:8px}.mb-cb{width:42px;height:42px;min-height:0;padding:0;border-radius:50%;border:1px solid var(--mb-l);background:#fff;color:var(--mb-t);display:grid;place-items:center;cursor:pointer;transition:background .15s,color .15s,transform .15s}.mb-cb:hover{background:var(--mb-t);color:#fff;transform:translateY(-1px)}.mb-cb .mbi{width:20px;height:20px}.mb-cb:focus-visible{outline:3px solid var(--mb-g);outline-offset:2px}'+
'.nc{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;background:radial-gradient(700px 500px at 50% 20%,rgba(196,105,63,.45),transparent 60%),rgba(18,12,9,.92);backdrop-filter:blur(6px);color:#fff;font-family:"IBM Plex Sans",sans-serif;animation:ncin .25s ease}'+
'@keyframes ncin{from{opacity:0}}'+
'.mb-al{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 14px;padding:12px 16px;border-radius:16px;background:linear-gradient(120deg,#fbf3e6,#f6e6d6);border:1px solid #ecd6bd;color:#232323;font-size:14px}.mb-al .mbi{width:22px;height:22px;color:#a9502f;flex:none}.mb-al b{font-weight:600}.mb-al span.t{flex:1;min-width:200px;line-height:1.45}.mb-al button{border:0;border-radius:999px;padding:9px 16px;background:#a9502f;color:#fff;font:600 13px/1 inherit;cursor:pointer}.mb-al button:hover{background:#c4693f}.mb-al.ok{background:#eef6ee;border-color:#cfe5cf}.mb-al.ok .mbi{color:#2f7a3b}.mb-al .x{background:transparent;color:#7a6a5a;padding:6px 8px}'+
'.nc.scr .nc-rv{object-fit:contain}.nc.myscr .nc-lv{transform:none;aspect-ratio:16/10;object-fit:contain;width:min(34vw,300px)}.nc-b.on{background:#c9a05a;color:#232323}'+
'.nc-rv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000;display:none}.nc.vid.live .nc-rv{display:block}'+
'.nc-lv{position:absolute;right:20px;top:20px;width:min(28vw,220px);aspect-ratio:3/4;object-fit:cover;border-radius:18px;border:2px solid rgba(255,255,255,.6);background:#222;display:none;transform:scaleX(-1);box-shadow:0 18px 40px -16px rgba(0,0,0,.8)}.nc.vid.hasl .nc-lv{display:block}.nc.vid.camoff .nc-lv{opacity:.25}'+
'.nc-card{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:30px}.nc.vid.live .nc-card{position:absolute;top:22px;left:22px;align-items:flex-start;text-align:left;padding:10px 16px;border-radius:16px;background:rgba(0,0,0,.45)}.nc.vid.live .nc-ring{display:none}'+
'.nc-ring{position:relative;width:132px;height:132px;margin-bottom:18px;display:grid;place-items:center}.nc-ring:before,.nc-ring:after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid rgba(242,201,76,.55);animation:ncp 2s ease-out infinite}.nc-ring:after{animation-delay:1s}.nc.live .nc-ring:before,.nc.live .nc-ring:after{animation:none;opacity:.25}'+
'@keyframes ncp{from{transform:scale(1);opacity:.9}to{transform:scale(1.6);opacity:0}}'+
'.nc-av{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;background:#fff;box-shadow:0 0 0 4px rgba(242,201,76,.7),0 20px 40px -14px rgba(0,0,0,.7)}.nc-av .mb-idi{width:70%;height:70%}'+
'.nc-nm{font:600 34px/1.1 "Cormorant Garamond",Georgia,serif}.nc-st{font-size:15px;color:#e7c27f;letter-spacing:.02em}.nc-tm{font:500 14px "IBM Plex Mono",ui-monospace,monospace;color:#d6c7b8}'+
'.nc-bar{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);display:flex;gap:16px;align-items:center}'+
'.nc-b{width:64px;height:64px;min-height:0;padding:0;border:0;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:#fff;background:rgba(255,255,255,.14);backdrop-filter:blur(8px);transition:transform .15s,background .15s}.nc-b:hover{transform:scale(1.06)}.nc-b .mbi{width:28px;height:28px}.nc-b.off{background:#fff;color:#232323}'+
'.nc-b.end{background:#d93025}.nc-b.end .mbi{transform:rotate(0)}.nc-b.ok{background:#2e9e4f;animation:ncw 1.2s ease-in-out infinite}@keyframes ncw{50%{transform:rotate(-10deg) scale(1.05)}}'+
'.nc-b:focus-visible{outline:3px solid #f2c94c;outline-offset:3px}.nc-lab{position:absolute;top:100%;margin-top:6px;font-size:12px;color:#d6c7b8;white-space:nowrap}.nc-bw{position:relative;display:grid;justify-items:center}'+
'.nc-snd{position:absolute;left:50%;bottom:130px;transform:translateX(-50%);min-height:44px;padding:0 20px;border:0;border-radius:999px;background:#f2c94c;color:#232323;font:600 15px "IBM Plex Sans",sans-serif;cursor:pointer;z-index:2}'+
'.nc-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:201;background:#232323;color:#fff;padding:12px 20px;border-radius:999px;font:500 14px "IBM Plex Sans",sans-serif;box-shadow:0 12px 30px -10px rgba(0,0,0,.5)}'+
'@media(max-width:600px){.nc-lv{width:30vw;right:12px;top:12px}.nc-b{width:58px;height:58px}.nc-bar{gap:12px;bottom:26px}}'+'@media(max-width:760px){.mb-body{grid-template-columns:1fr}.mb.open .mb-side{display:none}.mb:not(.open) .mb-main{display:none}.mb-back{display:grid}.mb-side{border-right:0}.mb-hd{padding:14px 16px}.mb-hd p{display:none}.mb-msgs{padding:16px 14px;max-height:none;min-height:50vh}.mb-m{max-width:86%}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function ic(n){var s=el('span','mbi');s.innerHTML=I[n];return s}
function tm(s){return new Date(s).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}
function dy(s){var d=new Date(s),t=new Date(),y=new Date(Date.now()-864e5);if(d.toDateString()===t.toDateString())return 'Today';if(d.toDateString()===y.toDateString())return 'Yesterday';return d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}
function when(s){if(!s)return '';var d=new Date(s);return d.toDateString()===new Date().toDateString()?tm(s):d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}
function roleName(r){return r==='owner'?'Superadmin':'Admin'}
var KNOWN={'adebowaleadewole@thenarrativeintelligencecompany.ai':'Adebowale Adewole'};
function nameOf(e){if(KNOWN[(e||'').toLowerCase()])return KNOWN[(e||'').toLowerCase()];var n=(e||'').split('@')[0].replace(/[._-]+/g,' ').trim();return n?n.replace(/\b\w/g,function(c){return c.toUpperCase()}):e}
function ini(e){var p=nameOf(e).split(' ').filter(Boolean);return ((p[0]||'?')[0]+(p[1]?p[1][0]:(p[0]||'')[1]||'')).toUpperCase()}
function avatar(c){var a=el('span','mb-av idav'+(c.role==='owner'?' owner':''));var k=el('span','mb-idi');k.setAttribute('data-idi',c.role==='owner'?'owner':'staff');k.setAttribute('data-idk',c.email);a.appendChild(k);var i=el('i',c.online?'on':'');a.appendChild(i);a.title=c.online?'Online':'Offline';return a}

var sb,me,myRole='staff',root,badge,visible=false,contacts=[],withE=null,lastSig='',q='';

function mount(o){
 sb=o.sb;me=o.me;myRole=o.role||'staff';root=o.container;badge=o.badge;root.textContent='';
 if(badge&&badge.parentNode&&!badge.parentNode.querySelector('.mb-tabi')){var ti=ic('mail');ti.className='mbi mb-tabi';badge.parentNode.insertBefore(ti,badge.parentNode.firstChild)}
 var w=el('div','mb');
 var hd=el('div','mb-hd'),lg=el('div','mb-logo');lg.appendChild(ic('mail'));hd.appendChild(lg);
 var ht=el('div');ht.appendChild(el('h2','','Mailbox'));var hp=el('p');hp.appendChild(ic('shield'));hp.appendChild(document.createTextNode(myRole==='owner'?'Private messages with your admins':'Private messages with the superadmin'));ht.appendChild(hp);hd.appendChild(ht);
 var chip=el('span','mb-chip','All caught up');hd.appendChild(chip);w.appendChild(hd);var al=el('div','mb-al');w.appendChild(al);setTimeout(function(){alerts(al)},0);
 var body=el('div','mb-body');
 var side=el('div','mb-side');var fd=el('label','mb-find');fd.appendChild(ic('search'));var fi=el('input');fi.type='search';fi.placeholder='Search people';fi.setAttribute('aria-label','Search people');fd.appendChild(fi);side.appendChild(fd);
 var list=el('div','mb-list');side.appendChild(list);body.appendChild(side);
 var main=el('div','mb-main');var top=el('div','mb-top');var msgs=el('div','mb-msgs');msgs.setAttribute('aria-live','polite');
 var f=el('form','mb-form');var box=el('div','mb-box');var ta=el('textarea');ta.rows=1;ta.placeholder='Write a message…';ta.maxLength=5000;ta.setAttribute('aria-label','Message');
 var sbtn=el('button','mb-send');sbtn.type='submit';sbtn.setAttribute('aria-label','Send message');sbtn.title='Send';sbtn.appendChild(ic('send'));sbtn.disabled=true;
 box.appendChild(ta);box.appendChild(sbtn);f.appendChild(box);f.appendChild(el('p','mb-hint','Press Enter to send · Shift + Enter for a new line'));
 var er=el('p','mb-err');er.setAttribute('role','alert');
 main.appendChild(top);main.appendChild(msgs);main.appendChild(f);main.appendChild(er);body.appendChild(main);w.appendChild(body);root.appendChild(w);
 root._p={w:w,list:list,top:top,msgs:msgs,f:f,ta:ta,sbtn:sbtn,er:er,chip:chip};
 function grow(){ta.style.height='auto';ta.style.height=Math.min(ta.scrollHeight,160)+'px';sbtn.disabled=!ta.value.trim()}
 ta.addEventListener('input',grow);root._p.grow=grow;
 fi.addEventListener('input',function(){q=fi.value.trim().toLowerCase();drawContacts()});
 ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(!sbtn.disabled)f.requestSubmit?f.requestSubmit():sbtn.click()}});
 f.addEventListener('submit',function(e){e.preventDefault();var v=ta.value.trim();if(!withE||!v)return;sbtn.disabled=true;
  sb.rpc('mail_send',{p_to:withE,p_body:v}).then(function(r){if(r.error){er.textContent=r.error.message||'Could not send.';sbtn.disabled=false;return}er.textContent='';ta.value='';grow();loadThread(true);loadContacts()})});
 withE=null;drawEmpty();tick();initCalls();
 sb.rpc('nic_is_owner').then(function(r){if(!r.error){var nr=r.data?'owner':'staff';if(nr!==myRole){myRole=nr;hp.lastChild.textContent=myRole==='owner'?'Private messages with your admins':'Private messages with the superadmin';if(visible)drawContacts();if(!withE)drawEmpty()}}});
}
function emptyBox(h,t){var e=el('div','mb-empty'),b=el('div','mb-big');b.appendChild(ic('mail'));e.appendChild(b);e.appendChild(el('h3','',h));e.appendChild(el('p','',t));return e}
function drawEmpty(){var p=root._p;p.top.style.display='none';p.msgs.textContent='';p.f.style.display='none';
 p.msgs.appendChild(emptyBox('Your messages',myRole==='owner'?'Choose an admin on the left to start or continue a conversation.':'Choose the superadmin on the left to send a message.'))}
function setBadge(n){if(badge){badge.textContent=n>0?n:'';badge.style.display=n>0?'':'none'}
 if(root&&root._p){var c=root._p.chip;c.textContent=n>0?n+' unread':'All caught up';c.className='mb-chip'+(n>0?' hot':'')}}
function loadContacts(){
 return sb.rpc('mail_contacts').then(function(r){if(r.error)return;contacts=r.data||[];
  var tot=contacts.reduce(function(a,c){return a+(c.unread||0)},0);setBadge(tot);if(visible)drawContacts()})}
function drawContacts(){
 var l=root._p.list;l.textContent='';
 var all=contacts.slice();all.push({email:me,role:myRole,online:true,self:true});
 [['owner','Superadmin'],['staff','Admins']].forEach(function(g){
  var rows=all.filter(function(c){return (c.role==='owner')===(g[0]==='owner')&&(!q||c.email.indexOf(q)>=0||nameOf(c.email).toLowerCase().indexOf(q)>=0)});
  l.appendChild(el('div','mb-g',g[1]));
  if(!rows.length){l.appendChild(el('p','mb-none',q?'No matches.':g[0]==='owner'?'No superadmin yet.':'No admins yet.'));return}
  rows.forEach(function(c){
   var b=el('button','mb-c'+(c.self?' self':'')+(c.email===withE?' on':'')+(c.unread?' unread':''));b.type='button';
   b.appendChild(avatar(c));
   var nm=el('span','mb-nm');nm.appendChild(el('b','',nameOf(c.email)+(c.self?' (you)':'')));b.appendChild(nm);
   b.appendChild(el('span','mb-when',c.self?'':when(c.last_at)));
   b.appendChild(el('span','mb-pv',c.self?c.email:c.last_body?(c.last_from_me?'You: ':'')+c.last_body:c.email));
   b.appendChild(c.unread?el('span','mb-n',c.unread):el('span'));
   b.title=c.self?'This is you':c.email+' · '+(c.online?'Online':'Offline');
   if(c.self)b.disabled=true;
   else b.onclick=function(){withE=c.email;lastSig='';root._p.w.classList.add('open');loadThread(true);drawContacts()};
   l.appendChild(b)})})}
function drawTop(c){
 var p=root._p;p.top.textContent='';p.top.style.display='';
 var bk=el('button','mb-back');bk.type='button';bk.setAttribute('aria-label','Back to people');bk.appendChild(ic('back'));
 bk.onclick=function(){withE=null;root._p.w.classList.remove('open');drawEmpty();drawContacts()};p.top.appendChild(bk);
 p.top.appendChild(avatar(c));
 var t=el('div');var b=el('b','',nameOf(c.email));var rc=el('span','mb-role'+(c.role==='owner'?' owner':''));var ri=el('span','idb');ri.setAttribute('data-idi',c.role==='owner'?'owner':'staff');ri.setAttribute('data-idk',c.email);ri.style.cssText='width:15px;height:15px;margin-right:4px;vertical-align:-3px';rc.appendChild(ri);rc.appendChild(document.createTextNode(roleName(c.role)));b.appendChild(rc);t.appendChild(b);
 t.appendChild(el('small','',c.email+' · '+(c.online?'Online now':'Offline')));p.top.appendChild(t);
 var cs=el('div','mb-calls');[['phone',false,'Voice call'],['video',true,'Video call']].forEach(function(x){var b=el('button','mb-cb');b.type='button';b.appendChild(ic(x[0]));b.title=x[2]+' '+nameOf(c.email)+(c.online?'':' (offline)');b.setAttribute('aria-label',x[2]+' '+nameOf(c.email));b.onclick=function(){startCall(c.email,x[1])};cs.appendChild(b)});p.top.appendChild(cs)}
function loadThread(scroll){
 if(!withE)return;var p=root._p,c=contacts.filter(function(x){return x.email===withE})[0]||{email:withE,role:'staff'};
 drawTop(c);p.f.style.display='';
 var who=withE;
 sb.rpc('mail_thread',{p_with:who}).then(function(r){
  if(who!==withE)return;if(r.error){p.er.textContent='Could not load messages.';return}
  var rows=r.data||[],sig=rows.length+':'+(rows.length?rows[rows.length-1].id+':'+rows[rows.length-1].read_at:0);
  if(sig===lastSig&&!scroll)return;lastSig=sig;
  var atBottom=p.msgs.scrollHeight-p.msgs.scrollTop-p.msgs.clientHeight<40;
  p.msgs.textContent='';var lastDay='',prev=null;
  if(!rows.length)p.msgs.appendChild(emptyBox('Start the conversation','Say hello to '+nameOf(c.email)+'. Only the two of you can see these messages.'));
  rows.forEach(function(m){var dd=dy(m.created_at);if(dd!==lastDay){p.msgs.appendChild(el('div','mb-day',dd));lastDay=dd;prev=null}
   var mine=m.sender===me,first=!prev||prev.sender!==m.sender||(new Date(m.created_at)-new Date(prev.created_at))>5*60000;
   var b=el('div','mb-m'+(mine?' me':'')+(first?' first':''),m.body);
   var t=el('time',mine&&m.read_at?'read':'',tm(m.created_at));if(mine){t.appendChild(ic(m.read_at?'ticks':'tick'));t.title=m.read_at?'Read':'Sent'}
   b.appendChild(t);p.msgs.appendChild(b);prev=m});
  if(scroll||atBottom)p.msgs.scrollTop=p.msgs.scrollHeight;
  if(scroll)p.ta.focus();
  loadContacts()})}
function openOwner(prefill){
 var go=function(){var o=contacts.filter(function(c){return c.role==='owner'})[0];
  if(!o){root._p.er.textContent='There is no superadmin to message yet.';return}
  withE=o.email;lastSig='';root._p.w.classList.add('open');drawContacts();loadThread(true);
  if(prefill){root._p.ta.value=prefill;root._p.grow();setTimeout(function(){var t=root._p.ta;t.focus();t.setSelectionRange(t.value.length,t.value.length)},50)}};
 if(contacts.length)go();else loadContacts().then(go)}
function tick(){loadContacts();if(visible&&withE)loadThread(false)}
function show(v){visible=v;if(v){drawContacts();loadContacts();if(withE)loadThread(true)}}

/* ---------- Call alerts (Web Push, works with the tab closed) ---------- */
var VAPID='BIYwFCAnnw0Z_WKC17opSNPnMnOGzg9NCa-D0qsyr3iHfjpKZhu-ZqIZDuv_yi8pSTiub_eJaHl-Zd56VyOFY8w';
function b64u(s){s=(s+'===='.slice(s.length%4)).replace(/-/g,'+').replace(/_/g,'/');var r=atob(s),a=new Uint8Array(r.length);for(var i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a}
function pushOK(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window}
function isIOS(){return /iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function standalone(){return (window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true}
function swReg(){return navigator.serviceWorker.register('sw.js',{scope:'./'})}
function subscribe(){return swReg().then(function(){return navigator.serviceWorker.ready}).then(function(r){return r.pushManager.getSubscription().then(function(s){return s||r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID)})})})
 .then(function(s){var page=/superadmin/.test(location.pathname)?'superadmin.html':'staff.html';return sb.rpc('push_save',{p_sub:s.toJSON(),p_page:page}).then(function(r){if(r&&r.error)throw r.error})})}
function alerts(box){box.textContent='';box.className='mb-al';
 function row(icon,html,btnTxt,fn,ok){box.textContent='';if(ok)box.classList.add('ok');box.appendChild(ic(icon));var t=el('span','t');t.innerHTML=html;box.appendChild(t);if(btnTxt){var b=el('button','',btnTxt);b.type='button';b.onclick=fn;box.appendChild(b)}}
 if(isIOS()&&!standalone()){row('bell','<b>Get calls on this iPhone even when Safari is closed:</b> tap the Share button, choose <b>Add to Home Screen</b>, then open the dashboard from the new icon and turn on call alerts.');return}
 if(!pushOK()){box.style.display='none';return}
 if(Notification.permission==='denied'){row('bell','<b>Call alerts are blocked</b> in this browser. Allow notifications for this site in your browser settings to get calls when the tab is closed.');return}
 if(Notification.permission==='granted'){subscribe().then(function(){row('bell','<b>Call alerts are on.</b> Calls will reach you on this device even when this page is closed.','',null,true)}).catch(function(){row('bell','<b>Turn on call alerts</b> to get calls when this page is closed.','Turn on',go)});return}
 function go(){Notification.requestPermission().then(function(p){if(p==='granted')subscribe().then(function(){row('bell','<b>Call alerts are on.</b> Calls will reach you on this device even when this page is closed.','',null,true)}).catch(function(){row('bell','Could not turn on call alerts. Please try again.','Try again',go)});else alerts(box)})}
 row('bell','<b>Turn on call alerts</b> so voice and video calls reach you even when this page or your browser is closed.','Turn on',go)}
function pushCall(to,t,video){try{sb.functions.invoke('call-push',{body:{to:to,t:t,id:call&&call.id,video:!!video,name:nameOf(me)}}).catch(function(){})}catch(e){}}

/* ---------- Calls (WebRTC, signalled over private Supabase Realtime channels) ---------- */
var ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']},{urls:'stun:global.stun.twilio.com:3478'},
 {urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turn:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}];
var call=null,inbox=null,actx=null,tone=null;
function lc(e){return (e||'').toLowerCase()}
function send(to,m){m.from=lc(me);return sb.rpc('call_send',{p_to:lc(to),p_payload:m}).then(function(r){if(r&&r.error)throw r.error}).catch(function(){})}
function initCalls(){try{if(pushOK())swReg().catch(function(){})}catch(e){}try{sb.rpc('call_ice').then(function(r){if(r&&r.data&&r.data.length)ICE=r.data.concat(ICE)})}catch(e){}

 if(inbox)return;inbox=true;var busyPoll=false,lastPoll=0;
 function poll(){if(busyPoll)return;var gap=document.hidden?4000:1500;if(Date.now()-lastPoll<gap-50)return;busyPoll=true;lastPoll=Date.now();
  sb.rpc('call_poll',{p_vis:!document.hidden&&document.hasFocus()}).then(function(r){busyPoll=false;(r.data||[]).forEach(function(x){var m=x.payload||{};m.from=x.sender;onSig(m)})}).catch(function(){busyPoll=false})}
 setInterval(poll,500);poll();
 window.addEventListener('pagehide',function(){if(call)send(call.peer,{t:'end',id:call.id})});
}
function actxGet(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume()}catch(e){actx=null}return actx}
['pointerdown','keydown','touchstart'].forEach(function(ev){document.addEventListener(ev,function(){var a=actxGet();if(a&&!a.__u){a.__u=1;var b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}},{passive:true})});
function note(a,f,t,d,v){var o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();o.type='sine';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2;
 var g2=a.createGain();g2.gain.value=.25;o.connect(g);o2.connect(g2);g2.connect(g);g.connect(a.destination);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)}
function beep(kind){stopTone();var a=actxGet();if(!a)return;var on=true;
 var run=function(){if(!on)return;var t=a.currentTime+.02;
  if(kind==='ringv'){var V=[[1046.5,0],[1318.5,.12],[1568,.24],[2093,.36],[1568,.62],[2093,.74]];for(var r2=0;r2<3;r2++)V.forEach(function(x){note(a,x[0],t+r2*1.0+x[1],.28,.17)});
   try{navigator.vibrate&&navigator.vibrate([150,100,150,100,150,400])}catch(e){}}
  else if(kind==='ring'){var N=[659.3,830.6,987.8,1318.5,987.8,830.6];for(var r=0;r<2;r++)N.forEach(function(f,i){note(a,f,t+r*1.05+i*.14,.5,.22)});
   try{navigator.vibrate&&navigator.vibrate([400,200,400])}catch(e){}}
  else{[0,.45].forEach(function(dt){var o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();o.frequency.value=440;o2.frequency.value=480;o.connect(g);o2.connect(g);g.connect(a.destination);
   var t0=t+dt;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.05,t0+.02);g.gain.setValueAtTime(.05,t0+.38);g.gain.linearRampToValueAtTime(0,t0+.4);o.start(t0);o2.start(t0);o.stop(t0+.42);o2.stop(t0+.42)})}};
 run();var iv=setInterval(run,kind==='ring'?3200:kind==='ringv'?3600:3000);tone=function(){on=false;clearInterval(iv);try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}}}
function clearNote(){try{navigator.serviceWorker&&navigator.serviceWorker.controller&&navigator.serviceWorker.controller.postMessage({t:'clear'})}catch(e){}}
function stopTone(){if(tone){tone();tone=null}}
function toast(t){var d=el('div','nc-toast',t);document.body.appendChild(d);setTimeout(function(){d.remove()},4200)}
function fmt(ms){var s=Math.round(ms/1000);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function logCall(text){if(!call||!call.outgoing)return;sb.rpc('mail_send',{p_to:call.peer,p_body:text}).then(function(){if(withE)loadThread(false);loadContacts()})}
function ui(){
 var c=call,u=el('div','nc'+(c.video?' vid':''));u.setAttribute('role','dialog');u.setAttribute('aria-label',(c.video?'Video':'Voice')+' call with '+nameOf(c.peer));
 var rv=el('video','nc-rv');rv.autoplay=true;rv.playsInline=true;u.appendChild(rv);
 var lv=el('video','nc-lv');lv.autoplay=true;lv.playsInline=true;lv.muted=true;u.appendChild(lv);
 var cd=el('div','nc-card'),rg=el('div','nc-ring'),av=el('div','nc-av'),k=el('span','mb-idi');var pc=contacts.filter(function(x){return lc(x.email)===c.peer})[0]||{role:'staff'};k.setAttribute('data-idi',pc.role==='owner'?'owner':'staff');k.setAttribute('data-idk',c.peer);av.appendChild(k);rg.appendChild(av);cd.appendChild(rg);
 cd.appendChild(el('div','nc-nm',nameOf(c.peer)));var stt=el('div','nc-st','');var tmr=el('div','nc-tm','');cd.appendChild(stt);cd.appendChild(tmr);u.appendChild(cd);
 var bar=el('div','nc-bar');u.appendChild(bar);document.body.appendChild(u);
 c.u={root:u,rv:rv,lv:lv,st:stt,tm:tmr,bar:bar};if(window.NICID&&NICID.decorate)try{NICID.decorate(u)}catch(e){}
}
function btn(icon,cls,label,fn){var w=el('div','nc-bw'),b=el('button','nc-b '+cls);b.type='button';b.appendChild(ic(icon));b.setAttribute('aria-label',label);b.title=label;b.onclick=fn;w.appendChild(b);w.appendChild(el('span','nc-lab',label));call.u.bar.appendChild(w);return b}
function setState(s,txt){if(!call)return;call.state=s;call.u.st.textContent=txt;var bar=call.u.bar;bar.textContent='';
 if(s==='incoming'){btn('hang','end','Decline',decline);btn(call.video?'video':'phone','ok','Accept',accept)}
 else{var mb=btn('mic','','Mute',function(){var on=!call.muted;call.muted=on;call.local&&call.local.getAudioTracks().forEach(function(t){t.enabled=!on});mb.classList.toggle('off',on);mb.firstChild.innerHTML=I[on?'micoff':'mic'];mb.nextSibling&&0});if(call.muted){mb.classList.add('off');mb.firstChild.innerHTML=I.micoff}
  if(call.video){var vb=btn('video','','Camera',function(){var off=!call.camoff;call.camoff=off;call.local&&call.local.getVideoTracks().forEach(function(t){t.enabled=!off});vb.classList.toggle('off',off);vb.firstChild.innerHTML=I[off?'camoff':'video'];call.u.root.classList.toggle('camoff',off)});if(call.camoff){vb.classList.add('off');vb.firstChild.innerHTML=I.camoff}}
  btn('hang','end',s==='calling'?'Cancel':'End call',function(){hangup(true)})}}
function vsender(){return call&&call.pc&&call.pc.getSenders().filter(function(x){return x.track&&x.track.kind==='video'})[0]}
function startShare(){if(!call||call.sharing)return;navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:15}},audio:false}).then(function(ss){
  if(!call){ss.getTracks().forEach(function(t){t.stop()});return}var tr=ss.getVideoTracks()[0],snd=vsender();if(!snd){ss.getTracks().forEach(function(t){t.stop()});toast('Screen sharing is not available on this call.');return}
  try{tr.contentHint='detail'}catch(e){}
  snd.replaceTrack(tr).then(function(){call.sharing=ss;call.u.lv.srcObject=ss;call.u.root.classList.add('myscr');tr.onended=stopShare;send(call.peer,{t:'screen',id:call.id,on:true});setState('live',call.u.st.textContent);toast('You are sharing your screen')})
 }).catch(function(e){if(e&&e.name!=='NotAllowedError')toast('Could not share your screen.')})}
function stopShare(){if(!call||!call.sharing)return;var ss=call.sharing;call.sharing=null;var cam=call.local&&call.local.getVideoTracks()[0],snd=vsender();
 if(snd&&cam)snd.replaceTrack(cam).catch(function(){});ss.getTracks().forEach(function(t){t.stop()});call.u.lv.srcObject=call.local;call.u.root.classList.remove('myscr');send(call.peer,{t:'screen',id:call.id,on:false});if(call.state==='live')setState('live',call.u.st.textContent)}
function media(video){return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:video?{width:{ideal:1280},height:{ideal:720},facingMode:'user'}:false})}
function peer(){var pc=new RTCPeerConnection({iceServers:ICE});call.pc=pc;
 call.local.getTracks().forEach(function(t){pc.addTrack(t,call.local)});
 call.pend=call.pend||[];call.cand={host:0,srflx:0,relay:0,prflx:0};
 pc.onicecandidate=function(e){if(!call)return;if(e.candidate){var ty=(/ typ (\w+)/.exec(e.candidate.candidate)||[])[1];if(ty&&call.cand[ty]!=null)call.cand[ty]++;send(call.peer,{t:'ice',id:call.id,c:e.candidate.toJSON()})}};
 pc.ontrack=function(e){if(!call)return;var v=call.u.rv;v.srcObject=e.streams[0];var p=v.play&&v.play();if(p&&p.catch)p.catch(function(){if(!call||call.u.root.querySelector('.nc-snd'))return;var b=el('button','nc-snd','Tap to turn on sound');b.type='button';b.onclick=function(){v.play();b.remove()};call.u.root.appendChild(b)})};
 pc.onconnectionstatechange=function(){if(!call)return;var st=pc.connectionState;
  if(st==='connected'&&call.state!=='live'){setTimeout(function(){report('connected')},1500);call.state='live';call.t0=Date.now();stopTone();call.u.root.classList.add('live');call.u.st.textContent=call.video?'Video call':'Voice call';
   call.tick=setInterval(function(){call&&(call.u.tm.textContent=fmt(Date.now()-call.t0))},1000);setState('live',call.video?'Video call':'Voice call');call.u.root.classList.add('live')}
  if(st==='failed'){report('failed');toast('The call could not connect. Check your internet and try again.');hangup(true,true)}
  if(st==='disconnected'){call.u.st.textContent='Reconnecting…'}};
 return pc}
function flushIce(){if(!call||!call.pc)return;var q=call.pend||[];call.pend=[];q.forEach(function(c){call.pc.addIceCandidate(c).catch(function(){})})}
function report(kind){if(!call||!call.pc||call['rep_'+kind])return;call['rep_'+kind]=1;var pc=call.pc,out={kind:kind,video:call.video,outgoing:call.outgoing,peer:call.peer,ua:navigator.userAgent,local:call.cand,conn:pc.connectionState,ice:pc.iceConnectionState,gather:pc.iceGatheringState};
 pc.getStats().then(function(st){var rem={},sel=null,loc={};st.forEach(function(r){if(r.type==='remote-candidate')rem[r.candidateType]=(rem[r.candidateType]||0)+1;if(r.type==='local-candidate')loc[r.candidateType]=(loc[r.candidateType]||0)+1;if(r.type==='candidate-pair'&&(r.nominated||r.selected)&&r.state==='succeeded')sel=r});out.remoteCand=rem;out.localStats=loc;
  if(sel){var l=st.get(sel.localCandidateId),r=st.get(sel.remoteCandidateId);out.pair=[l&&l.candidateType,r&&r.candidateType,l&&l.protocol]}sb.rpc('call_report',{p_report:out})}).catch(function(){sb.rpc('call_report',{p_report:out})})}
function gathered(pc,ms){return new Promise(function(res){if(pc.iceGatheringState==='complete')return res();var t=setTimeout(res,ms||2500);pc.addEventListener('icegatheringstatechange',function(){if(pc.iceGatheringState==='complete'){clearTimeout(t);res()}})})}
function startCall(to,video){
 if(call){toast('You are already on a call.');return}
 if(!window.RTCPeerConnection||!navigator.mediaDevices){toast('This browser does not support calls.');return}
 call={id:Math.random().toString(36).slice(2)+Date.now().toString(36),peer:lc(to),video:!!video,outgoing:true,state:'starting'};ui();setState('calling','Starting…');
 media(video).then(function(st){if(!call)return st.getTracks().forEach(function(t){t.stop()});call.local=st;call.u.lv.srcObject=st;call.u.root.classList.add('hasl');
  var pc=peer();return pc.createOffer().then(function(o){return pc.setLocalDescription(o)}).then(function(){return gathered(pc,700)}).then(function(){
   if(!call)return;setState('calling','Calling…');beep('back');
   pushCall(call.peer,'ring',call.video);(function(id,peer,v){var n=0,iv=setInterval(function(){if(!call||call.id!==id||call.state!=='calling'||++n>9){clearInterval(iv);return}pushCall(peer,'ring',v)},4000)})(call.id,call.peer,call.video);return send(call.peer,{t:'ring',id:call.id,video:call.video,sdp:pc.localDescription.sdp})}).then(function(){
   if(!call)return;call.timeout=setTimeout(function(){if(call&&call.state==='calling'){send(call.peer,{t:'cancel',id:call.id});pushCall(call.peer,'cancel',call.video);logCall('\uD83D\uDCDE Missed '+(call.video?'video':'voice')+' call');toast(nameOf(call.peer)+' did not answer.');close()}},40000)})})
 .catch(function(e){toast(e&&e.name==='NotAllowedError'?'Allow '+(video?'camera and microphone':'microphone')+' access to make calls.':'Could not start the call.');close()})}
function onSig(m){var f=lc(m.from);if(!m.t||f===lc(me))return;
 if(m.t==='ring'){
  if(call){send(f,{t:'busy',id:m.id});return}
  call={id:m.id,peer:f,video:!!m.video,outgoing:false,offer:m.sdp,state:'incoming',title:document.title};ui();setState('incoming',(m.video?'Incoming video call':'Incoming voice call'));beep(m.video?'ringv':'ring');clearNote();
  if(document.hidden){try{document.title='\uD83D\uDCDE '+nameOf(f)+' is calling…'}catch(e){}}
  call.timeout=setTimeout(function(){if(call&&call.state==='incoming'){toast('Missed call from '+nameOf(f));close()}},45000);return}
 if(m.t==='ice'){if(call&&m.id===call.id){if(call.pc&&call.pc.remoteDescription)call.pc.addIceCandidate(m.c).catch(function(){});else{call.pend=call.pend||[];call.pend.push(m.c)}}return}
 if(!call||m.id!==call.id)return;
 if(m.t==='answer'&&call.outgoing&&call.pc){clearTimeout(call.timeout);call.u.st.textContent='Connecting…';stopTone();call.answered=true;call.pc.setRemoteDescription({type:'answer',sdp:m.sdp}).then(flushIce).catch(function(){hangup(true,true)})}
 else if(m.t==='decline'){logCall('\uD83D\uDCDE '+(call.video?'Video':'Voice')+' call declined');toast(nameOf(call.peer)+' declined the call.');close()}
 else if(m.t==='busy'){logCall('\uD83D\uDCDE Missed '+(call.video?'video':'voice')+' call');toast(nameOf(call.peer)+' is on another call.');close()}
 else if(m.t==='cancel'){toast('Missed call from '+nameOf(call.peer));close()}
 else if(m.t==='screen'){call.u.root.classList.toggle('scr',!!m.on);if(m.on)toast(nameOf(call.peer)+' is sharing their screen')}
 else if(m.t==='end'){toast('Call ended');finish()}}
function accept(){if(!call)return;stopTone();clearTimeout(call.timeout);setState('connecting','Connecting…');
 media(call.video).then(function(st){if(!call)return st.getTracks().forEach(function(t){t.stop()});call.local=st;call.u.lv.srcObject=st;call.u.root.classList.add('hasl');var pc=peer();
  return pc.setRemoteDescription({type:'offer',sdp:call.offer}).then(flushIce).then(function(){return pc.createAnswer()}).then(function(a){return pc.setLocalDescription(a)}).then(function(){return gathered(pc,700)}).then(function(){if(call)return send(call.peer,{t:'answer',id:call.id,sdp:pc.localDescription.sdp})})})
 .catch(function(e){toast(e&&e.name==='NotAllowedError'?'Allow '+(call&&call.video?'camera and microphone':'microphone')+' access to answer calls.':'Could not answer the call.');if(call)send(call.peer,{t:'decline',id:call.id});close()})}
function decline(){if(!call)return;send(call.peer,{t:'decline',id:call.id});close()}
function hangup(notify,failed){if(!call)return;if(call.state!=='live'&&call.pc)report('ended-before-connect');if(notify)send(call.peer,{t:call.state==='calling'?'cancel':'end',id:call.id});if(notify&&call.state==='calling')pushCall(call.peer,'cancel',call.video);
 if(call.state==='calling')logCall('\uD83D\uDCDE Missed '+(call.video?'video':'voice')+' call');else finish(failed);close()}
function finish(failed){if(!call)return;if(call.t0)logCall('\uD83D\uDCDE '+(call.video?'Video':'Voice')+' call \u00B7 '+fmt(Date.now()-call.t0));else if(failed)logCall('\uD83D\uDCDE '+(call.video?'Video':'Voice')+' call could not connect');call.logged=true;close()}
function close(){if(!call)return;stopTone();if(call.sharing)try{call.sharing.getTracks().forEach(function(t){t.stop()})}catch(e){}clearTimeout(call.timeout);clearInterval(call.tick);try{call.pc&&call.pc.close()}catch(e){}
 call.local&&call.local.getTracks().forEach(function(t){t.stop()});call.u&&call.u.root.remove();try{if(call.title)document.title=call.title}catch(e){}call=null}
window.NICMail={mount:mount,tick:tick,show:show,openOwner:openOwner,call:startCall};
})();

/* Auto-update: reload open admin pages when a new version is published */
(function(){var V='24';
 function busy(){var a=document.activeElement;return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.value}
 function check(){fetch('version.txt?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():null}).then(function(t){
  if(!t||t.trim()===V)return;
  if(!busy()){location.reload();return}
  if(document.getElementById('nic-upd'))return;
  var b=document.createElement('div');b.id='nic-upd';b.style.cssText='position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:99;background:#232323;color:#fff;padding:10px 12px 10px 18px;border-radius:999px;display:flex;gap:12px;align-items:center;font:500 14px "IBM Plex Sans",sans-serif;box-shadow:0 12px 30px -10px rgba(0,0,0,.5)';
  b.textContent='A new version of this page is ready.';var k=document.createElement('button');k.textContent='Reload';k.style.cssText='min-height:34px;padding:0 16px;font-size:14px';k.onclick=function(){location.reload()};b.appendChild(k);document.body.appendChild(b)}).catch(function(){})}
 setInterval(check,120000);document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
})();
