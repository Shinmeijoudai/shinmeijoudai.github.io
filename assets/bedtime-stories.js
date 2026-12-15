/* User-started stories, with one active player and a persistent page-level music guard. */
(function(){
'use strict';
const players=[...document.querySelectorAll('.story-player')],covers=new Map(players.map(p=>[p,p.innerHTML]));let active=null,apiPromise=null;
const labels={en:{close:'Close story',error:'Video could not be played. You can try the original YouTube link below.'},es:{close:'Cerrar cuento',error:'No se pudo reproducir el vídeo. Prueba el enlace original de YouTube que aparece abajo.'},th:{close:'ปิดนิทาน',error:'เล่นวิดีโอไม่ได้ สามารถลองลิงก์ YouTube ต้นฉบับด้านล่าง'},ja:{close:'お話を閉じる',error:'動画を再生できませんでした。下のYouTubeリンクからお試しください。'},'zh-CN':{close:'关闭故事',error:'无法播放视频，请尝试下方的原始YouTube链接。'}};
const text=()=>labels[document.documentElement.lang]||labels.en;
function silence(){const a=document.getElementById('momo-background-music');if(a){a.muted=true;a.pause()}}
function stop(player){
 const hadMedia=!!player.querySelector('iframe,video');const card=player.closest('.story-card');if(active?.element===player){try{active.api?.destroy()}catch(_){}active=null;}
 if(hadMedia)player.innerHTML=covers.get(player);
 card.querySelector('.story-close')?.remove();card.querySelector('.story-player-error')?.remove();const b=card.querySelector('.story-start');if(b){b.disabled=false;b.setAttribute('aria-pressed','false')}
}
function ready(){if(window.YT?.Player)return Promise.resolve();if(apiPromise)return apiPromise;apiPromise=new Promise((resolve,reject)=>{const old=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{old?.();resolve()};const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.async=true;s.onerror=reject;document.head.append(s)});return apiPromise;}
document.addEventListener('click',e=>{
 const button=e.target.closest('.story-start');if(!button)return;const card=button.closest('.story-card'),p=card?.querySelector('.story-player');if(!p||p.querySelector('iframe,video'))return;
 players.forEach(other=>{if(other!==p)stop(other)});silence();
 const close=document.createElement('button');close.className='story-close';close.type='button';close.textContent='×';close.setAttribute('aria-label',text().close);close.onclick=()=>{stop(p);button.focus({preventScroll:true})};
 const frame=document.createElement('iframe');const params=new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',enablejsapi:'1',origin:location.origin,start:p.dataset.start||'0'});
 frame.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(p.dataset.video)+'?'+params;frame.title=card.querySelector('h3,h2')?.textContent||p.dataset.storyTitle;frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';p.replaceChildren(frame);p.append(close);button.disabled=true;button.setAttribute('aria-pressed','true');active={element:p,api:null};const current=active;close.focus({preventScroll:true});
 ready().then(()=>{if(active!==current)return;current.api=new YT.Player(frame,{events:{onError(){if(active!==current)return;const error=document.createElement('p');error.className='story-player-error';error.setAttribute('role','status');error.textContent=text().error;p.append(error)}}})}).catch(()=>{});
});
document.addEventListener('bedtime-chapter-change',()=>players.filter(p=>p.closest('[data-chapter][hidden]')).forEach(stop));
document.addEventListener('momo-language-change',()=>{if(!active)return;active.element.querySelector('.story-close')?.setAttribute('aria-label',text().close);const f=active.element.querySelector('iframe');if(f)f.title=active.element.closest('.story-card').querySelector('h3').textContent;});
window.addEventListener('pagehide',()=>players.forEach(stop));
})();
