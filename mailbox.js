/* Staff mailbox shared by staff.html and superadmin.html */
(function(){
var css='.mb{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);border:1px solid var(--line,#e4ded4);border-radius:20px;overflow:hidden;background:#fff;min-height:520px;margin-top:16px}'+
'.mb-side{border-right:1px solid var(--line,#e4ded4);display:flex;flex-direction:column;background:#fcfbf8}'+
'.mb-h{padding:16px 18px;font:600 22px "Cormorant Garamond",Georgia,serif;border-bottom:1px solid var(--line,#e4ded4)}'+
'.mb-list{overflow:auto;flex:1}'+
'.mb-c{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:4px 10px;align-items:center;width:100%;text-align:left;padding:12px 16px;border:0;border-bottom:1px solid var(--line,#e4ded4);border-radius:0;background:transparent;color:var(--ink,#232323);font-weight:400;min-height:0;cursor:pointer}'+
'.mb-c:hover{background:#f5f2ec}.mb-c.on{background:#fff;box-shadow:inset 4px 0 0 var(--terra,#a9502f)}'+
'.mb-c .dot{width:10px;height:10px;border-radius:50%;background:#c62828;grid-row:span 2}.mb-c .dot.on{background:#2e9e4f}'+
'.mb-c b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mb-c small{grid-column:2;color:var(--soft,#5c5c5c);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}'+
'.mb-c .n{grid-row:span 2;background:var(--terra,#a9502f);color:#fff;border-radius:999px;font-size:12px;font-weight:700;padding:1px 8px}'+
'.mb-role{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:#8f6d2c;margin-left:6px}'+
'.mb-main{display:flex;flex-direction:column;min-height:520px}'+
'.mb-top{padding:14px 20px;border-bottom:1px solid var(--line,#e4ded4);display:flex;align-items:center;gap:10px;flex-wrap:wrap}.mb-top b{font-size:17px}.mb-top span{color:var(--soft,#5c5c5c);font-size:14px}'+
'.mb-back{display:none}'+
'.mb-msgs{flex:1;overflow:auto;padding:18px 20px;display:flex;flex-direction:column;gap:10px;max-height:60vh;background:#fff}'+
'.mb-m{max-width:78%;padding:10px 14px;border-radius:16px;white-space:pre-wrap;overflow-wrap:anywhere;background:#f5f2ec;align-self:flex-start;border-bottom-left-radius:4px}'+
'.mb-m.me{align-self:flex-end;background:var(--terra,#a9502f);color:#fff;border-bottom-left-radius:16px;border-bottom-right-radius:4px}'+
'.mb-m time{display:block;font-size:11px;opacity:.75;margin-top:4px}'+
'.mb-day{align-self:center;font-size:12px;color:var(--soft,#5c5c5c);background:#f5f2ec;border-radius:999px;padding:2px 12px}'+
'.mb-form{display:flex;gap:10px;padding:14px 16px;border-top:1px solid var(--line,#e4ded4);align-items:flex-end}.mb-form textarea{min-height:48px;max-height:180px;flex:1}'+
'.mb-g{padding:10px 18px 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#8f6d2c;background:#f5f2ec;border-bottom:1px solid var(--line,#e4ded4)}.mb-c.self{cursor:default;opacity:.75}.mb-c.self:hover{background:transparent}'+
'.mb-empty{margin:auto;color:var(--soft,#5c5c5c);text-align:center;padding:40px 20px}'+
'.mb-badge{display:inline-block;min-width:20px;padding:0 6px;margin-left:6px;border-radius:999px;background:#c62828;color:#fff;font-size:12px;line-height:20px;text-align:center}'+
'@media(max-width:760px){.mb{grid-template-columns:1fr}.mb.open .mb-side{display:none}.mb:not(.open) .mb-main{display:none}.mb-back{display:inline-flex}.mb-side{border-right:0}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function tm(s){return new Date(s).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}
function dy(s){return new Date(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}
function roleName(r){return r==='owner'?'Superadmin':'Admin'}

var sb,me,myRole='staff',root,badge,visible=false,contacts=[],withE=null,lastSig='';

function mount(o){
 sb=o.sb;me=o.me;myRole=o.role||'staff';root=o.container;badge=o.badge;root.textContent='';
 var w=el('div','mb');
 var side=el('div','mb-side');side.appendChild(el('div','mb-h','Mailbox'));var list=el('div','mb-list');side.appendChild(list);w.appendChild(side);
 var main=el('div','mb-main');var top=el('div','mb-top');var msgs=el('div','mb-msgs');
 var f=el('form','mb-form');var ta=el('textarea');ta.placeholder='Write a message';ta.maxLength=5000;ta.setAttribute('aria-label','Message');
 var sbtn=el('button','sm','Send');sbtn.type='submit';f.appendChild(ta);f.appendChild(sbtn);
 var er=el('p','err');er.setAttribute('role','alert');er.style.padding='0 16px 10px';
 main.appendChild(top);main.appendChild(msgs);main.appendChild(f);main.appendChild(er);w.appendChild(main);root.appendChild(w);
 root._p={w:w,list:list,top:top,msgs:msgs,f:f,ta:ta,sbtn:sbtn,er:er};
 ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();f.requestSubmit?f.requestSubmit():sbtn.click()}});
 f.addEventListener('submit',function(e){e.preventDefault();var v=ta.value.trim();if(!withE||!v)return;sbtn.disabled=true;
  sb.rpc('mail_send',{p_to:withE,p_body:v}).then(function(r){sbtn.disabled=false;if(r.error){er.textContent=r.error.message||'Could not send.';return}er.textContent='';ta.value='';loadThread(true);loadContacts()})});
 withE=null;drawEmpty();tick();
}
function drawEmpty(){var p=root._p;p.top.textContent='';p.msgs.textContent='';p.f.style.display='none';p.msgs.appendChild(el('p','mb-empty','Choose a person on the left to start a conversation.'))}
function setBadge(n){if(!badge)return;badge.textContent=n>0?n:'';badge.style.display=n>0?'':'none'}
function loadContacts(){
 return sb.rpc('mail_contacts').then(function(r){if(r.error)return;contacts=r.data||[];
  var tot=contacts.reduce(function(a,c){return a+(c.unread||0)},0);setBadge(tot);if(visible)drawContacts()})}
function drawContacts(){
 var l=root._p.list;l.textContent='';
 var all=contacts.slice();all.push({email:me,role:myRole,online:true,self:true});
 [['owner','Superadmin'],['staff','Admins']].forEach(function(g){
  var rows=all.filter(function(c){return (c.role==='owner')===(g[0]==='owner')});
  l.appendChild(el('div','mb-g',g[1]));
  if(!rows.length){l.appendChild(el('p','mb-empty',g[0]==='owner'?'No superadmin yet.':'No admins yet.'));return}
  rows.forEach(function(c){
   var b=el('button','mb-c'+(c.self?' self':'')+(c.email===withE?' on':''));b.type='button';
   b.appendChild(el('span','dot'+(c.online?' on':'')));
   var nm=el('b','',c.email+(c.self?' (you)':''));b.appendChild(nm);
   if(c.unread)b.appendChild(el('span','n',c.unread));else b.appendChild(el('span'));
   b.appendChild(el('small','',c.self?'Signed in':c.last_body?(c.last_from_me?'You: ':'')+c.last_body:(c.online?'Online':'Offline')));
   b.title=c.self?'This is you':(c.online?'Online':'Offline');
   if(c.self)b.disabled=true;
   else b.onclick=function(){withE=c.email;lastSig='';root._p.w.classList.add('open');loadThread(true);drawContacts()};
   l.appendChild(b)})})}
function loadThread(scroll){
 if(!withE)return;var p=root._p,c=contacts.filter(function(x){return x.email===withE})[0]||{email:withE,role:'staff'};
 p.top.textContent='';var bk=el('button','sm alt mb-back','← Back');bk.type='button';bk.onclick=function(){withE=null;root._p.w.classList.remove('open');drawEmpty();drawContacts()};p.top.appendChild(bk);
 var dot=el('span');dot.style.cssText='width:10px;height:10px;border-radius:50%;display:inline-block;background:'+(c.online?'#2e9e4f':'#c62828');p.top.appendChild(dot);
 p.top.appendChild(el('b','',c.email));p.top.appendChild(el('span','',roleName(c.role)+' · '+(c.online?'Online':'Offline')));p.f.style.display='';
 var who=withE;
 sb.rpc('mail_thread',{p_with:who}).then(function(r){
  if(who!==withE)return;if(r.error){p.er.textContent='Could not load messages.';return}
  var rows=r.data||[],sig=rows.length+':'+(rows.length?rows[rows.length-1].id:0);
  if(sig===lastSig&&!scroll)return;lastSig=sig;
  var atBottom=p.msgs.scrollHeight-p.msgs.scrollTop-p.msgs.clientHeight<40;
  p.msgs.textContent='';var lastDay='';
  if(!rows.length)p.msgs.appendChild(el('p','mb-empty','No messages yet. Say hello.'));
  rows.forEach(function(m){var dd=dy(m.created_at);if(dd!==lastDay){p.msgs.appendChild(el('div','mb-day',dd));lastDay=dd}
   var b=el('div','mb-m'+(m.sender===me?' me':''),m.body);var t=el('time','',tm(m.created_at)+(m.sender===me?(m.read_at?' · Read':' · Sent'):''));b.appendChild(t);p.msgs.appendChild(b)});
  if(scroll||atBottom)p.msgs.scrollTop=p.msgs.scrollHeight;
  if(scroll)p.ta.focus();
  loadContacts()})}
function openOwner(prefill){
 var go=function(){var o=contacts.filter(function(c){return c.role==='owner'})[0];
  if(!o){root._p.er.textContent='There is no superadmin to message yet.';return}
  withE=o.email;lastSig='';root._p.w.classList.add('open');drawContacts();loadThread(true);
  if(prefill){root._p.ta.value=prefill;setTimeout(function(){var t=root._p.ta;t.focus();t.setSelectionRange(t.value.length,t.value.length)},50)}};
 if(contacts.length)go();else loadContacts().then(go)}
function tick(){loadContacts();if(visible&&withE)loadThread(false)}
function show(v){visible=v;if(v){drawContacts();loadContacts();if(withE)loadThread(true)}}
window.NICMail={mount:mount,tick:tick,show:show,openOwner:openOwner};
})();
