/* Shared active navigation: games, stories and home page sections. */
(function(){
  'use strict';
  var links=Array.from(document.querySelectorAll('.nav-links a'));
  if(!links.length)return;
  var pathname=location.pathname.replace(/\/+$/,'/')||'/';
  function setActive(){
    var active='';
    if(pathname==='/games/' || /^\/(math-island|puzzle-world|dreamy-puzzleland|yummy-world)\//.test(pathname))active='games';
    else if(pathname==='/bedtime-story/')active='stories';
    else if(pathname==='/') {
      var hash=location.hash.toLowerCase();
      if(hash==='#meet-momo')active='meet';
      else if(hash==='#momo-music')active='music';
      else if(hash==='#parents')active='parents';
      else if(hash==='#contact')active='contact';
      else if(hash==='#games')active='games';
    }
    links.forEach(function(link){
      var href=link.getAttribute('href')||'';
      var section=(href.includes('bedtime-story')?'stories':href.startsWith('/games/')||href==='#games'||href==='/#games'?'games':href.includes('meet-momo')?'meet':href.includes('momo-music')?'music':href.includes('parents')?'parents':href.includes('contact')?'contact':'');
      var on=section && section===active;
      link.classList.toggle('is-active',!!on);
      if(on)link.setAttribute('aria-current',pathname==='/'?'location':'page');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange',setActive);
  window.addEventListener('pageshow',setActive);
  setActive();
})();