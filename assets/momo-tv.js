/* No YouTube player or media playback is loaded before a visitor presses Play. */
(function(){
'use strict';
const shell=document.querySelector('.momo-tv'),screen=shell?.querySelector('.momo-tv-screen'),button=shell?.querySelector('.momo-tv-play');
if(!button)return;
const copy={en:{play:'Click to play',label:'Play Momo Kids Lab video',note:'Press Play to watch all four videos · Playlist repeats'},th:{play:'กดเพื่อเล่น',label:'เล่นวิดีโอ Momo Kids Lab',note:'กด Play เพื่อชมทั้ง 4 วิดีโอ · เล่นวนทั้งเพลย์ลิสต์'},es:{play:'Pulsa para reproducir',label:'Reproducir vídeo de Momo Kids Lab',note:'Pulsa reproducir para ver los 4 vídeos · La lista se repite'},'zh-CN':{play:'点击播放',label:'播放 Momo Kids Lab 视频',note:'点击播放观看全部4个视频 · 列表循环播放'},ja:{play:'押して再生',label:'Momo Kids Labの動画を再生',note:'再生を押すと4本の動画を順に再生・リストをループ'}};
let iframe=null,videoHasSoundFocus=false;
const background=()=>document.getElementById('momo-background-music');
function pauseBackground(){const audio=background();if(audio){audio.muted=true;audio.pause();}}
function translate(){const text=copy[document.documentElement.lang]||copy.en;document.querySelectorAll('[data-tv]').forEach(el=>el.textContent=text[el.dataset.tv]);button.setAttribute('aria-label',text.label);if(iframe)iframe.title=text.label;}
button.addEventListener('click',event=>{
  event.stopPropagation();
  if(iframe)return;
  document.dispatchEvent(new CustomEvent('momo-media-claim',{detail:{owner:'tv'}}));document.dispatchEvent(new CustomEvent('momo-media-focus'));videoHasSoundFocus=true;pauseBackground();
  iframe=document.createElement('iframe');
  iframe.title=(copy[document.documentElement.lang]||copy.en).label;
  const url=new URL('https://www.youtube-nocookie.com/embed/2603TiR8VqM');
  const params={autoplay:'1',mute:'0',loop:'1',playlist:'2603TiR8VqM,8XTjZ3HhFVI,hiKnaeC-LvI,mo5wdbwEUOU',playsinline:'1',controls:'1',rel:'0',enablejsapi:'1',origin:location.origin};
  Object.entries(params).forEach(([key,value])=>url.searchParams.set(key,value));
  iframe.src=url.href;iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;
  iframe.referrerPolicy='strict-origin-when-cross-origin';
  shell.classList.add('is-loaded');screen.replaceChildren(iframe);iframe.focus();
});
function stopTV(){if(!iframe)return;iframe.remove();iframe=null;videoHasSoundFocus=false;screen.replaceChildren(button);shell.classList.remove('is-loaded');}
document.addEventListener('momo-media-claim',event=>{if(event.detail?.owner!=='tv')stopTV();});
document.addEventListener('momo-media-stop',stopTV);
background()?.addEventListener('play',()=>{if(videoHasSoundFocus)pauseBackground();});
document.addEventListener('click',event=>{
  if(iframe&&event.target.closest('#momo-music-toggle')){
    videoHasSoundFocus=false;
    iframe.contentWindow?.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}), 'https://www.youtube-nocookie.com');
  }
},true);
document.addEventListener('momo-language-change',translate);
new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
translate();
})();

