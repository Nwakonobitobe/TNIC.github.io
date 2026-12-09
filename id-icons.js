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
 return '<svg class="idi" viewBox="0 0 32 32" role="img" aria-label="'+(s?'Superadmin ID':'Admin ID')+'" xmlns="http://www.w3.org/2000/svg">'+t+
 '<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'+
 /* lanyard clip */
 '<rect x="12.5" y="'+(s?'7':'3')+'" width="7" height="4" rx="1.6" fill="'+ink+'"/>'+
 /* card */
 '<rect x="3" y="'+(s?'9':'6')+'" width="26" height="'+(s?'19':'21')+'" rx="4" fill="url(#'+g+')"/>'+
 '<rect x="3" y="'+(s?'9':'6')+'" width="26" height="'+(s?'19':'21')+'" rx="4" fill="none" stroke="#fff" stroke-opacity=".35"/>'+
 /* photo */
 '<rect x="6.5" y="'+(s?'13':'11')+'" width="8.5" height="10" rx="2" fill="#fff"/>'+
 '<circle cx="10.75" cy="'+(s?'16.6':'14.6')+'" r="2.1" fill="'+b+'"/>'+
 '<path d="M7.6 '+(s?'22.2':'20.2')+'c.6-2 1.7-2.9 3.15-2.9s2.55.9 3.15 2.9" fill="'+b+'"/>'+
 /* details */
 '<rect x="17.5" y="'+(s?'14':'12')+'" width="8.5" height="1.8" rx=".9" fill="#fff"/>'+
 '<rect x="17.5" y="'+(s?'17.4':'15.4')+'" width="6" height="1.8" rx=".9" fill="#fff" fill-opacity=".8"/>'+
 (s?
  /* crown */
  '<path d="M9 8.6L11.2 3.4l2.8 2.9L16 1.8l2 4.5 2.8-2.9L23 8.6z" fill="#f2c94c" stroke="'+ink+'" stroke-width="1.3" stroke-linejoin="round"/><circle cx="16" cy="1.9" r="1.1" fill="#c0392b"/>'+
  '<rect x="17.5" y="20.8" width="8" height="3.6" rx="1.8" fill="#fff"/><path d="M19 22.6h5" stroke="'+ink+'" stroke-width="1.2" stroke-linecap="round"/>'
 :
  /* shield check */
  '<path d="M22.2 19.2l3.6 1.4v2.6c0 2.1-1.5 3.7-3.6 4.3-2.1-.6-3.6-2.2-3.6-4.3v-2.6z" fill="#fff"/>'+
  '<path d="M20.6 23.1l1.1 1.1 2.1-2.2" fill="none" stroke="'+b+'" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>'
 )+'</svg>'}
function decorate(root){(root||document).querySelectorAll('[data-idi]').forEach(function(e){var k=e.getAttribute('data-idi')+'|'+(e.getAttribute('data-idk')||'');if(e.getAttribute('data-idi-done')===k)return;e.innerHTML=svg(e.getAttribute('data-idi'),'',e.getAttribute('data-idk'));e.setAttribute('data-idi-done',k)})}
window.NICID={svg:svg,decorate:decorate};
var st=document.createElement('style');st.textContent='.idi{display:block;width:100%;height:100%}.idb{display:inline-block;width:20px;height:20px;vertical-align:-5px;flex:none}.id-corner{position:absolute;right:-6px;bottom:-6px;width:20px;height:20px;border-radius:6px;background:#fff;padding:1px;box-shadow:0 2px 6px rgba(0,0,0,.18)}';
document.head.appendChild(st);
var mr=document.querySelector('meta[name=nic-role]');if(mr){var ln=document.createElement('link');ln.rel='icon';ln.href='data:image/svg+xml,'+encodeURIComponent(svg(mr.content).replace('class="idi" ',''));document.head.appendChild(ln)}
if(document.readyState!=='loading')decorate();else document.addEventListener('DOMContentLoaded',function(){decorate()});
new MutationObserver(function(m){m.forEach(function(x){if(x.type==='attributes'){decorate(x.target.parentNode||document);return}x.addedNodes.forEach(function(nd){if(nd.nodeType===1){if(nd.hasAttribute&&nd.hasAttribute('data-idi'))decorate(nd.parentNode);else if(nd.querySelector&&nd.querySelector('[data-idi]'))decorate(nd)}})})}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-idi','data-idk']});
})();
