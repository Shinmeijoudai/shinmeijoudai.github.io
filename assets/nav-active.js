/* Shared nav: preserve homepage previews, smooth in-page navigation, and /games/ URL. */
(function(){
 'use strict';
 var links=Array.from(document.querySelectorAll('.nav-links a'));
 if(!links.length)return;
 var isLanding=document.querySelector('#games') && document.querySelector('#meet-momo');
 var menuSections={games:'games',meet:'meet-momo',music:'momo-music',parents:'parents',contact:'contact'};
 var activeSection='';
 function sectionOf(link){
  var href=link.getAttribute('href')||'';
  if(href.indexOf('bedtime-story/')>=0)return 'stories';
  if(href==='/games/' || href==='#games' || href==='/#games')return 'games';
  if(href.indexOf('meet-momo')>=0)return 'meet';
  if(href.indexOf('momo-music')>=0)return 'music';
  if(href.indexOf('parents')>=0)return 'parents';
  if(href.indexOf('contact')>=0)return 'contact';
  return '';
 }
 function render(){
  var path=location.pathname.replace(/\/+$/,'/')||'/';
  var current='';
  if(path==='/games/')current='games';
  else if(/^\/(math-island|puzzle-world|dreamy-puzzleland|yummy-world|mathtopia|color-wonderland|bubble-roll)\//.test(path))current='games';
  else if(path==='/bedtime-story/')current='stories';
  else if(path==='/') current=activeSection;
  links.forEach(function(link){
   var selected=sectionOf(link)===current;
   link.classList.toggle('is-active',selected);
   if(selected)link.setAttribute('aria-current',current==='stories'||current==='games'?'page':'location');
   else link.removeAttribute('aria-current');
  });
 }
 function scrollToSection(section,smooth){
  var target=document.getElementById(menuSections[section]);
  if(!target)return;
  target.scrollIntoView({behavior:smooth && !matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'instant',block:'start'});
 }
 function routeTo(section,writeHistory){
  if(!isLanding)return;
  activeSection=section;
  var url=section==='games'?'/games/':'/';
  if(writeHistory && location.pathname!==url)history.pushState({momoSection:section},'',url);
  else if(writeHistory && location.hash)history.replaceState({momoSection:section},'',url);
  render();
  scrollToSection(section,true);
 }
 if(isLanding){
  links.forEach(function(link){
   var section=sectionOf(link);
   if(!menuSections[section])return;
   link.addEventListener('click',function(event){
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    routeTo(section,true);
   });
  });
  // Also catch "Explore our games" and footer section links, not only header tabs.
  // The address stays clean while preserving normal anchor links as a fallback.
  Array.from(document.querySelectorAll('a[href]')).forEach(function(link){
   if(link.closest('.nav-links'))return;
   var raw=link.getAttribute('href')||'';
   var target;
   try{target=new URL(link.href,location.href);}catch(_){return;}
   var section=Object.keys(menuSections).find(function(key){return '#'+menuSections[key]===target.hash;});
   if(!section || target.origin!==location.origin || !['/','/games/'].includes(target.pathname))return;
   link.addEventListener('click',function(event){
    if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    routeTo(section,true);
   });
  });
  window.addEventListener('popstate',function(){
   if(location.pathname==='/games/'){activeSection='games';render();scrollToSection('games',true);}
   else if(location.pathname==='/'){
    var section=location.hash.slice(1);
    activeSection=Object.keys(menuSections).find(function(k){return menuSections[k]===section;})||'';
    render();
    if(activeSection)scrollToSection(activeSection,true);
    else window.scrollTo({top:0,behavior:'smooth'});
   }
  });
  if(location.pathname==='/games/'){
   activeSection='games';
   render();
   // The /games/ route renders the same home document: preserve the video cards.
   window.addEventListener('load',function(){scrollToSection('games',false);},{once:true});
  } else if(location.pathname==='/'){
   var fromHash=location.hash.slice(1);
   activeSection=Object.keys(menuSections).find(function(k){return menuSections[k]===fromHash;})||'';
  }
 }
 window.addEventListener('hashchange',function(){
  if(location.pathname==='/'){
   var hash=location.hash.slice(1);
   activeSection=Object.keys(menuSections).find(function(k){return menuSections[k]===hash;})||'';
  }
  render();
 });
 window.addEventListener('pageshow',render);
 render();
})();
