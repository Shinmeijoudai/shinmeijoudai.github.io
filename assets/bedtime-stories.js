/* Load stories only after a click. Only one story plays at a time. */
(function(){
'use strict';
const players=Array.from(document.querySelectorAll('.story-player'));
const covers=new Map(players.map(p=>[p,p.innerHTML]));
function stop(player){const frame=player.querySelector('iframe');if(frame){frame.remove();player.innerHTML=covers.get(player);}}
document.addEventListener('click',function(event){
const button=event.target.closest('.story-start');if(!button)return;
const player=button.closest('.story-player');
players.forEach(other=>{if(other!==player)stop(other)});
const music=document.getElementById('momo-background-music');if(music){music.muted=true;music.pause()}
const frame=document.createElement('iframe');
const params=new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',start:player.dataset.start||'0'});
frame.src='https://www.youtube-nocookie.com/embed/'+player.dataset.video+'?'+params;
frame.title=player.querySelector('h2')?.textContent||document.getElementById(button.getAttribute('aria-labelledby').split(' ')[1]).textContent;
frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
player.replaceChildren(frame);
});
window.addEventListener('pagehide',()=>players.forEach(stop));
})();