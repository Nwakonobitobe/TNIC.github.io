/* Role ID icons for the admin pages: NICID.svg('owner'|'staff') */
(function(){
var n=0;
var PAL={owner:[['#e4c27a','#a67a2c','#7a5714'],['#6f9be0','#2c4f8f','#1d3561'],['#5fc29a','#1e6b50','#134634'],['#b07fd0','#5d3480','#3d1f57'],['#e08a7a','#9e3a2c','#6b2219']],
 staff:[['#d0815c','#a9502f','#7f3a20'],['#5bb8b8','#23787a','#165456'],['#8d8fe0','#4245a8','#2b2d73'],['#e48aa0','#b0456a','#7a2a47'],['#b5bd6a','#6d7a2a','#4a531b']]};
var FIX={'adebowaleadewole@thenarrativeintelligencecompany.ai':['#4a4f5c','#1c1f27','#0c0e13'],'alghul193@gmail.com':PAL.owner[0],'tobentc17@outlook.com':PAL.staff[0]};
function pal(role,key){key=(key||'').toLowerCase();if(FIX[key])return FIX[key];var L=PAL[role==='owner'?'owner':'staff'];if(!key)return L[0];var h=0;for(var i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))|0;return L[1+Math.abs(h)%(L.length-1)]}
function svg(role,title,key){
 n++;var g='idg'+n,s=role==='owner',P=pal(role,key);
 var a=P[0],b=P[1],ink=P[2];
 var t=title?'<title>'+title+'</title>':'';
 if(!s){var c='idc'+n,sh='ids'+n;
  return '<svg class="idi" viewBox="0 0 32 32" role="img" aria-label="Admin ID" xmlns="http://www.w3.org/2000/svg">'+t+
  '<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'+
  '<linearGradient id="'+sh+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
  '<clipPath id="'+c+'"><rect x="2.5" y="7" width="27" height="21" rx="4"/></clipPath></defs>'+
  /* lanyard ring + clip */
  '<rect x="13.2" y="1.2" width="5.6" height="5.2" rx="2.4" fill="none" stroke="#141414" stroke-width="2.2"/><rect x="13.2" y="1.2" width="5.6" height="5.2" rx="2.4" fill="none" stroke="#b5bcc4" stroke-width="1"/>'+
  '<rect x="11.5" y="5" width="9" height="3.4" rx="1.3" fill="#c9ced4" stroke="#141414" stroke-width="1"/>'+
  /* card */
  '<rect x="2.5" y="7" width="27" height="21" rx="4" fill="url(#'+g+')"/>'+
  '<g clip-path="url(#'+c+')">'+
   '<rect x="2.5" y="7" width="27" height="5" fill="'+ink+'" fill-opacity=".55"/>'+
   '<path d="M8 7h6L6 28H0z" fill="url(#'+sh+')"/>'+
   '<circle cx="5.6" cy="9.5" r="1" fill="#fff"/><rect x="8" y="8.8" width="9" height="1.4" rx=".7" fill="#fff" fill-opacity=".85"/>'+
   '<rect x="21.5" y="8.6" width="5.5" height="1.8" rx=".9" fill="#f2c94c"/>'+
  '</g>'+
  '<rect x="3.1" y="7.6" width="25.8" height="19.8" rx="3.4" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/><rect x="2.5" y="7" width="27" height="21" rx="4" fill="none" stroke="#141414" stroke-width="1.2"/>'+
  /* photo */
  '<rect x="5" y="14" width="8.6" height="10.4" rx="2" fill="#fff" stroke="#141414" stroke-width=".9"/>'+
  '<rect x="5.8" y="14.8" width="7" height="8.8" rx="1.4" fill="'+a+'" fill-opacity=".35"/>'+
  '<circle cx="9.3" cy="17.6" r="2" fill="'+b+'" stroke="#141414" stroke-width=".6"/>'+
  '<path d="M6.3 23.2c.6-2.1 1.6-3 3-3s2.4.9 3 3z" fill="'+b+'" stroke="#141414" stroke-width=".6" stroke-linejoin="round"/>'+
  /* details */
  '<rect x="16" y="14.2" width="10.5" height="1.7" rx=".85" fill="#fff"/>'+
  '<rect x="16" y="17.1" width="7" height="1.5" rx=".75" fill="#fff" fill-opacity=".75"/>'+
  /* barcode */
  '<g fill="#fff" fill-opacity=".9"><rect x="16" y="20.6" width=".7" height="3.8"/><rect x="17.3" y="20.6" width="1.2" height="3.8"/><rect x="19.1" y="20.6" width=".5" height="3.8"/><rect x="20.2" y="20.6" width="1" height="3.8"/></g>'+
  /* medallion with ribbon */
  '<path d="M23.3 27.2l-1.2 4.2 2-1 1.4 1.6.9-4.3zM27.9 27.2l1.2 4.2-2-1-1.4 1.6-.9-4.3z" fill="'+ink+'" stroke="#141414" stroke-width=".7" stroke-linejoin="round"/>'+
  '<circle cx="25.6" cy="24.2" r="4.3" fill="#f2c94c" stroke="#141414" stroke-width="1.2"/>'+
  '<circle cx="25.6" cy="24.2" r="3" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".6"/>'+
  '<path d="M25.6 21.9l.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2z" fill="#141414"/>'+
  '</svg>'}
 var c2='idc'+n,sh2='ids'+n;
 return '<svg class="idi" viewBox="0 0 32 32" role="img" aria-label="Superadmin ID" xmlns="http://www.w3.org/2000/svg">'+t+
 '<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'+
 '<linearGradient id="'+sh2+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
 '<clipPath id="'+c2+'"><rect x="2.5" y="9.5" width="27" height="19.5" rx="4"/></clipPath></defs>'+
 '<rect x="2.5" y="9.5" width="27" height="19.5" rx="4" fill="url(#'+g+')"/>'+
 '<g clip-path="url(#'+c2+')">'+
  '<rect x="2.5" y="9.5" width="27" height="4.4" fill="'+ink+'" fill-opacity=".55"/>'+
  '<path d="M9 9.5h6L7 29H1z" fill="url(#'+sh2+')"/>'+
  '<rect x="5" y="11" width="8" height="1.4" rx=".7" fill="#fff" fill-opacity=".85"/>'+
  '<circle cx="26.4" cy="11.7" r=".9" fill="#f2c94c"/><circle cx="23.8" cy="11.7" r=".9" fill="#fff" fill-opacity=".8"/>'+
 '</g>'+
 '<rect x="2.5" y="9.5" width="27" height="19.5" rx="4" fill="none" stroke="#fff" stroke-opacity=".45"/>'+
 /* photo */
 '<rect x="5" y="15.5" width="8.6" height="10.6" rx="2" fill="#fff"/>'+
 '<rect x="5.8" y="16.3" width="7" height="9" rx="1.4" fill="'+a+'" fill-opacity=".35"/>'+
 '<circle cx="9.3" cy="19.2" r="2" fill="'+b+'"/>'+
 '<path d="M6.3 24.9c.6-2.1 1.6-3 3-3s2.4.9 3 3" fill="'+b+'"/>'+
 /* details */
 '<rect x="16" y="15.8" width="10.5" height="1.7" rx=".85" fill="#fff"/>'+
 '<rect x="16" y="18.7" width="7" height="1.5" rx=".75" fill="#fff" fill-opacity=".75"/>'+
 /* smart chip */
 '<rect x="16" y="21.6" width="5.6" height="4.4" rx="1" fill="#f2c94c" stroke="'+ink+'" stroke-width=".7"/>'+
 '<path d="M16 23.8h5.6M18.8 21.6v4.4M17.6 21.6v1.3M20 21.6v1.3M17.6 26v-1.3M20 26v-1.3" stroke="'+ink+'" stroke-width=".5" fill="none"/>'+
 /* crown */
 '<path d="M8.6 9.2L10.9 3.6l3 3.1L16 1.9l2.1 4.8 3-3.1 2.3 5.6z" fill="#f2c94c" stroke="'+ink+'" stroke-width="1.2" stroke-linejoin="round"/>'+
 '<circle cx="16" cy="1.9" r="1.2" fill="#c0392b"/><circle cx="10.9" cy="3.6" r=".8" fill="#fff"/><circle cx="21.1" cy="3.6" r=".8" fill="#fff"/>'+
 '<rect x="10" y="7.4" width="12" height="1.6" rx=".6" fill="'+ink+'" fill-opacity=".85"/>'+
 '</svg>'}
function decorate(root){(root||document).querySelectorAll('[data-idi]').forEach(function(e){var k=e.getAttribute('data-idi')+'|'+(e.getAttribute('data-idk')||'');if(e.getAttribute('data-idi-done')===k)return;e.innerHTML=svg(e.getAttribute('data-idi'),'',e.getAttribute('data-idk'));e.setAttribute('data-idi-done',k)})}
window.NICID={svg:svg,decorate:decorate};
var st=document.createElement('style');st.textContent='.idi{display:block;width:100%;height:100%}.idb{display:inline-block;width:20px;height:20px;vertical-align:-5px;flex:none}.id-corner{position:absolute;right:-6px;bottom:-6px;width:20px;height:20px;border-radius:6px;background:#fff;padding:1px;box-shadow:0 2px 6px rgba(0,0,0,.18)}';
document.head.appendChild(st);
var mr=document.querySelector('meta[name=nic-role]');if(mr){var ln=document.createElement('link');ln.rel='icon';ln.href='data:image/svg+xml,'+encodeURIComponent(svg(mr.content).replace('class="idi" ',''));document.head.appendChild(ln)}
if(document.readyState!=='loading')decorate();else document.addEventListener('DOMContentLoaded',function(){decorate()});
new MutationObserver(function(m){m.forEach(function(x){if(x.type==='attributes'){decorate(x.target.parentNode||document);return}x.addedNodes.forEach(function(nd){if(nd.nodeType===1){if(nd.hasAttribute&&nd.hasAttribute('data-idi'))decorate(nd.parentNode);else if(nd.querySelector&&nd.querySelector('[data-idi]'))decorate(nd)}})})}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-idi','data-idk']});
})();
