/* TNIC call alerts service worker */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){
  var d={};try{d=e.data?e.data.json():{}}catch(x){}
  var tag='call-'+(d.id||'x'),page=d.page==='superadmin.html'?'superadmin.html':'staff.html';
  e.waitUntil(self.registration.getNotifications().then(function(list){
    if(d.t==='cancel'){list.forEach(function(n){if(n.tag===tag)n.close()});
      return self.registration.showNotification('Missed '+(d.video?'video':'voice')+' call',{body:(d.name||'A colleague')+' tried to call you.',tag:tag+'-m',icon:'img/app-icon-192.png',badge:'img/app-badge.png',silent:true,data:{page:page}})}
    return self.registration.showNotification((d.video?'\uD83C\uDFA5 Incoming video call':'\uD83D\uDCDE Incoming voice call'),{
      body:(d.name||'A colleague')+' is calling you. Tap to answer.',tag:tag,renotify:true,requireInteraction:true,
      icon:'img/app-icon-192.png',badge:'img/app-badge.png',
      vibrate:d.video?[150,100,150,100,150,400,150,100,150,100,150]:[500,250,500,250,500,250,500],
      data:{page:page,id:d.id,ts:Date.now()}})}))});
self.addEventListener('notificationclick',function(e){e.notification.close();var pg=(e.notification.data&&e.notification.data.page)||'staff.html';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for(var i=0;i<cs.length;i++){var c=cs[i];if(/staff\.html|superadmin\.html/.test(c.url)&&'focus' in c)return c.focus()}
    return self.clients.openWindow(pg)}))});
self.addEventListener('message',function(e){if(e.data&&e.data.t==='clear')self.registration.getNotifications().then(function(l){l.forEach(function(n){if(/^call-/.test(n.tag)&&!/-m$/.test(n.tag))n.close()})})});
