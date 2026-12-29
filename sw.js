/* TNIC call alerts service worker */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){
  var d={};try{d=e.data?e.data.json():{}}catch(x){}
  var base='call-'+(d.id||'x'),tag=base,page=d.page==='superadmin.html'?'superadmin.html':'staff.html';
  e.waitUntil(self.registration.getNotifications().then(function(list){
    if(d.t==='cancel'){list.forEach(function(n){if(n.tag&&n.tag.indexOf(base)===0&&!/-m$/.test(n.tag))n.close()});
      return self.registration.showNotification('Missed '+(d.video?'video':'voice')+' call',{body:(d.name||'A colleague')+' tried to call you.',tag:tag+'-m',icon:'img/app-icon-192.png',badge:'img/app-badge.png',silent:true,data:{page:page}})}
    if(list.some(function(n){return n.tag===base+'-m'}))return;
    list.forEach(function(n){if(n.tag&&n.tag.indexOf(base)===0&&!/-m$/.test(n.tag))n.close()});tag=base+'-r'+Date.now();
    return self.registration.showNotification((d.video?'\uD83C\uDFA5 Incoming video call':'\uD83D\uDCDE Incoming voice call'),{
      body:(d.name||'A colleague')+' is calling you… Tap to answer.',tag:tag,renotify:true,requireInteraction:true,
      icon:page==='staff.html'?'img/staff-icon-192.png':'img/sa-icon-192.png',badge:'img/app-badge.png',
      vibrate:d.video?[150,100,150,100,150,400,150,100,150,100,150]:[500,250,500,250,500,250,500],
      data:{page:page,id:d.id,ts:Date.now()}})}))});
self.addEventListener('notificationclick',function(e){e.notification.close();var pg=(e.notification.data&&e.notification.data.page)||'staff.html';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for(var i=0;i<cs.length;i++){var c=cs[i];if(/staff\.html|superadmin\.html/.test(c.url)&&'focus' in c)return c.focus()}
    return self.clients.openWindow(pg)}))});
self.addEventListener('message',function(e){if(e.data&&e.data.t==='clear')self.registration.getNotifications().then(function(l){l.forEach(function(n){if(/^call-/.test(n.tag)&&!/-m$/.test(n.tag))n.close()})})});
/* Offline app shell: always try the network first so updates show straight away, fall back to the saved copy */
var CACHE='tnic-admin-v6',SHELL=['staff.html','superadmin.html','admin-ui.css?v=7','staff-ui.css?v=1','config.js','id-icons.js','install.js','img/app-icon-192.png','img/staff-icon-192.png','img/sa-icon-192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL).catch(function(){})}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return /^tnic-admin-/.test(n)&&n!==CACHE}).map(function(n){return caches.delete(n)}))}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==self.location.origin)return;
  e.respondWith(fetch(r).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)})}return res}).catch(function(){return caches.match(r,{ignoreSearch:false}).then(function(m){return m||caches.match(r,{ignoreSearch:true})})}))});
