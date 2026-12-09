/* Staff mailbox shared by staff.html and superadmin.html */
(function(){
var I={
 mail:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 5.5 8-5.5"/></svg>',
 send:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h11"/><path d="M20.5 12L4 4.5l2.6 7.5L4 19.5z"/></svg>',
 search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
 back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
 tick:'<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M1.5 8.5l4 4 8-9"/></svg>',
 ticks:'<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M1.5 8.5l4 4 8-9"/><path d="M9.5 12.5l8-9"/></svg>',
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
'@media(max-width:760px){.mb-body{grid-template-columns:1fr}.mb.open .mb-side{display:none}.mb:not(.open) .mb-main{display:none}.mb-back{display:grid}.mb-side{border-right:0}.mb-hd{padding:14px 16px}.mb-hd p{display:none}.mb-msgs{padding:16px 14px;max-height:none;min-height:50vh}.mb-m{max-width:86%}}';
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
 var chip=el('span','mb-chip','All caught up');hd.appendChild(chip);w.appendChild(hd);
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
 withE=null;drawEmpty();tick();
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
 t.appendChild(el('small','',c.email+' · '+(c.online?'Online now':'Offline')));p.top.appendChild(t)}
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
window.NICMail={mount:mount,tick:tick,show:show,openOwner:openOwner};
})();

/* Auto-update: reload open admin pages when a new version is published */
(function(){var V='14';
 function busy(){var a=document.activeElement;return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.value}
 function check(){fetch('version.txt?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():null}).then(function(t){
  if(!t||t.trim()===V)return;
  if(!busy()){location.reload();return}
  if(document.getElementById('nic-upd'))return;
  var b=document.createElement('div');b.id='nic-upd';b.style.cssText='position:fixed;left:50%;bottom:20px;transform:translateX(-50%);z-index:99;background:#232323;color:#fff;padding:10px 12px 10px 18px;border-radius:999px;display:flex;gap:12px;align-items:center;font:500 14px "IBM Plex Sans",sans-serif;box-shadow:0 12px 30px -10px rgba(0,0,0,.5)';
  b.textContent='A new version of this page is ready.';var k=document.createElement('button');k.textContent='Reload';k.style.cssText='min-height:34px;padding:0 16px;font-size:14px';k.onclick=function(){location.reload()};b.appendChild(k);document.body.appendChild(b)}).catch(function(){})}
 setInterval(check,120000);document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
})();
