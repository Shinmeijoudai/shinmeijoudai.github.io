/* Keep the video box and episode/action row the same size while playing. */
(function(){
'use strict';
const players=Array.from(document.querySelectorAll('.story-player'));
const covers=new Map(players.map(player=>[player,player.innerHTML]));
function stop(player){
  const frame=player.querySelector('iframe, video');
  if(frame)player.innerHTML=covers.get(player);
  const button=player.closest('.story-card')?.querySelector('.story-start');
  if(button){button.disabled=false;button.setAttribute('aria-pressed','false');}
}
document.addEventListener('click',function(event){
  const button=event.target.closest('.story-start');
  if(!button)return;
  const card=button.closest('.story-card');
  const player=card?.querySelector('.story-player[data-video], .story-player[data-source]');
  if(!player)return;
  players.forEach(other=>{if(other!==player)stop(other)});
  const music=document.getElementById('momo-background-music');
  if(music){music.muted=true;music.pause();}
  if(player.querySelector('iframe, video'))return;
  if(player.dataset.source){
    const video=document.createElement('video');
    video.src=player.dataset.source;
    video.controls=true;
    video.playsInline=true;
    video.setAttribute('aria-label',player.dataset.storyTitle||'Bedtime story');
    player.replaceChildren(video);
    button.disabled=true;
    button.setAttribute('aria-pressed','true');
    video.play().catch(()=>{});
    return;
  }
  const frame=document.createElement('iframe');
  const params=new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',start:player.dataset.start||'0'});
  frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(player.dataset.video)+'?'+params;
  frame.title=player.dataset.storyTitle||'Bedtime story';
  frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen=true;
  frame.referrerPolicy='strict-origin-when-cross-origin';
  player.replaceChildren(frame);
  button.disabled=true;
  button.setAttribute('aria-pressed','true');
});
document.addEventListener('bedtime-chapter-change',()=>{
  players.filter(player=>player.closest('[data-chapter][hidden]')).forEach(stop);
});
window.addEventListener('pagehide',()=>players.forEach(stop));
})();