/* Privacy-enhanced players load on demand; one media source owns the sound. */
(function(){
'use strict';
const previews=Array.from(document.querySelectorAll('.game-preview[data-preview-video]'));
if(!previews.length)return;
let active=null,ytPromise=null;
const text=en=>window.momoAdditionalTranslations?.[en]?.[document.documentElement.lang]||en;
function youtubeReady(){
 if(window.YT?.Player)return Promise.resolve();
 if(ytPromise)return ytPromise;
 ytPromise=new Promise((resolve,reject)=>{const previous=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{previous?.();resolve()};const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;script.onerror=reject;document.head.append(script)});return ytPromise;
}
function close(resume=true,focus=true){
 if(!active)return;const old=active;active=null;try{old.player?.destroy()}catch(_){}old.stage.replaceChildren(...old.cover);old.close.remove();old.shell.querySelector('.game-preview-error')?.remove();old.shell.classList.remove('is-playing');
 if(focus)old.button.focus({preventScroll:true});
 if(resume)document.dispatchEvent(new CustomEvent('momo-media-release'));
}
previews.forEach(shell=>{
 const stage=shell.querySelector('.game-preview-stage'),button=shell.querySelector('.game-preview-play');
 button.addEventListener('click',event=>{
  event.stopPropagation();close(false,false);document.dispatchEvent(new CustomEvent('momo-media-claim',{detail:{owner:'game'}}));document.dispatchEvent(new CustomEvent('momo-media-focus'));
  const cover=Array.from(stage.childNodes);const frame=document.createElement('iframe');frame.title=text(button.dataset.previewLabel);frame.src='https://www.youtube-nocookie.com/embed/'+shell.dataset.previewVideo+'?'+new URLSearchParams({autoplay:'1',playsinline:'1',rel:'0',enablejsapi:'1',origin:location.origin});frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';
  const stop=document.createElement('button');stop.type='button';stop.className='game-preview-close';stop.textContent='×';stop.setAttribute('aria-label',text('Close video'));stop.onclick=()=>close();shell.append(stop);shell.classList.add('is-playing');stage.replaceChildren(frame);active={shell,stage,cover,button,close:stop,frame,player:null};const current=active;stop.focus({preventScroll:true});
  youtubeReady().then(()=>{if(active!==current)return;current.player=new YT.Player(frame,{events:{onStateChange(e){if(e.data===0&&active===current)close()},onError(){if(active!==current)return;const error=document.createElement('p');error.className='game-preview-error';error.setAttribute('role','status');error.textContent=text('Video could not be played. Please close it and try again.');shell.append(error)}}})}).catch(()=>{});
 });
});
document.addEventListener('momo-media-claim',e=>{if(e.detail?.owner!=='game')close(false,false)});
document.addEventListener('momo-media-stop',()=>close(false,false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){e.preventDefault();close()}});
document.addEventListener('momo-language-change',()=>{previews.forEach(shell=>{const button=shell.querySelector('.game-preview-play');if(button)button.setAttribute('aria-label',text(button.dataset.previewLabel))});if(active){active.close.setAttribute('aria-label',text('Close video'));active.frame.title=text(active.button.dataset.previewLabel)}});
window.addEventListener('pagehide',()=>close(false,false));
})();
