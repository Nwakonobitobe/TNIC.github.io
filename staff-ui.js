/* Staff Admin & Superadmin — "Studio" layout: sidebar navigation on computers, bottom tab bar on phones.
   Only moves existing elements (ids and click handlers are kept). */
(function(){
 var brand=document.querySelector('body > .brand'),tabs=document.querySelector('#app .tabs'),main=document.querySelector('main');
 if(!brand||!tabs||!main)return;
 document.body.classList.add('sx');
 var side=document.createElement('aside');side.className='sx-side';side.setAttribute('aria-label','Staff admin navigation');
 document.body.insertBefore(side,main);side.appendChild(brand);
 var nav=document.createElement('nav');nav.className='sx-nav';
 var cap=document.createElement('p');cap.className='sx-cap';cap.textContent='Workspace';nav.appendChild(cap);
 nav.appendChild(tabs);side.appendChild(nav);
 var out=document.getElementById('out');if(out){var ft=document.createElement('div');ft.className='sx-out';ft.appendChild(out);side.appendChild(ft)}
 /* short labels for the phone tab bar */
 [['tabT','Requests'],['tabX','Mailbox'],['msgSA','Superadmin'],['tabM','Team'],['out','Sign out']].forEach(function(x){var b=document.getElementById(x[0]);if(b)b.setAttribute('data-short',x[1])});
 [].forEach.call(tabs.querySelectorAll('[data-tab]'),function(b){b.setAttribute('data-short',{ov:'Overview',tk:'Tasks',ac:'Activity',tm:'Admins',mb:'Mailbox'}[b.getAttribute('data-tab')]||b.textContent)});
 if(/superadmin/.test(location.pathname))document.body.classList.add('sx-owner');
 var t=document.getElementById('tabT');if(t&&t.firstChild&&t.firstChild.nodeType===3)t.firstChild.textContent='Requests';
 cap.textContent=document.body.classList.contains('sx-owner')?'Control centre':'Workspace';
 /* greeting above the page title */
 var dh=document.querySelector('#app .dh-t > div');
 if(dh){var g=document.createElement('p');g.className='sx-hi';dh.insertBefore(g,dh.firstChild);
  function name(){var w=(document.getElementById('who')||{}).textContent||'',n=w.split('@')[0].replace(/[._-]+/g,' ').replace(/\d+/g,'').trim();return n?n.replace(/\b\w/g,function(c){return c.toUpperCase()}):''}
  function hi(){var h=new Date().getHours(),p=h<12?'Good morning':h<17?'Good afternoon':'Good evening',n=name();
   g.textContent=p+(n?', '+n:'')+' · '+new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}
  hi();setInterval(hi,60000);var who=document.getElementById('who');if(who&&window.MutationObserver)new MutationObserver(hi).observe(who,{childList:true,characterData:true,subtree:true})}
 /* on phones, jump to the request details after tapping one */
 var ls=document.getElementById('list');if(ls)ls.addEventListener('click',function(e){if(window.innerWidth<960&&e.target.closest&&e.target.closest('.row'))setTimeout(function(){var d=document.getElementById('detail');d&&d.scrollIntoView({behavior:'smooth',block:'start'})},120)});
 /* label the tools bar */
 var bar=document.querySelector('#app .bar');if(bar){bar.setAttribute('role','search')}
})();
