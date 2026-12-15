/* A single static information page is also the mobile fullscreen content. */
(function(){
'use strict';
const inDialog=new URLSearchParams(location.search).has('dialog')&&window.parent!==window;
const text=en=>window.momoAdditionalTranslations?.[en]?.[document.documentElement.lang]||en;
function updateMetadata(){const intro=document.querySelector('.gi-intro');if(!intro)return;document.querySelector('meta[name="description"]')?.setAttribute('content',intro.textContent);document.title=(document.querySelector('h1')?.textContent||'Momo Kids Lab')+' | Momo Kids Lab';}
document.addEventListener('momo-language-change',updateMetadata);updateMetadata();
if(inDialog){
 document.querySelector('[data-back-games]')?.addEventListener('click',e=>{e.preventDefault();parent.postMessage({type:'momo:game-details-close'},location.origin)});
 document.querySelector('[data-game-register]')?.addEventListener('click',e=>{e.preventDefault();parent.postMessage({type:'momo:game-register',game:e.currentTarget.dataset.gameRegister},location.origin)});
 return;
}
const links=[...document.querySelectorAll('[data-game-details]')];if(!links.length)return;
let dialog=null,frame=null,trigger=null,savedBody='',savedScroll=0,pendingRegistration=null,closing=false,savedRestoration='auto';
function showRegistration(game){const target=game==='dreamy-puzzleland'?document.querySelector('[data-open-dreamy]'):game==='yummy-world'?document.querySelector('[data-open-news][data-news-game="Momo\'s Yummy World"]'):null;if(target){document.querySelector('dialog[open]')?.close();target.click();}}
function restore(){if(!dialog)return;const d=dialog;dialog=null;frame=null;d.close();d.remove();document.body.style.cssText=savedBody;const restoreY=savedScroll,restoreMode=savedRestoration;window.scrollTo({left:0,top:restoreY,behavior:'instant'});trigger?.focus({preventScroll:true});requestAnimationFrame(()=>{if(!dialog){window.scrollTo({left:0,top:restoreY,behavior:'instant'});history.scrollRestoration=restoreMode;}});closing=false;if(pendingRegistration){const game=pendingRegistration;pendingRegistration=null;showRegistration(game);}}
function close(){if(closing||!dialog)return;closing=true;if(history.state?.momoGameDialog)history.back();else restore();}
function open(link,push){
 if(dialog)return;trigger=link;savedScroll=window.scrollY;savedBody=document.body.style.cssText;savedRestoration=history.scrollRestoration||'auto';history.scrollRestoration='manual';
 dialog=document.createElement('dialog');dialog.className='game-details-dialog';dialog.setAttribute('aria-labelledby','game-dialog-title');
 const bar=document.createElement('div');bar.className='game-dialog-bar';const title=document.createElement('h2');title.id='game-dialog-title';title.textContent=text('Game details');const button=document.createElement('button');button.type='button';button.className='game-dialog-close';button.textContent='×';button.setAttribute('aria-label',text('Close game details'));button.onclick=close;bar.append(title,button);
 frame=document.createElement('iframe');frame.title=link.dataset.gameName+' — '+text('Game details');const frameUrl=new URL(link.getAttribute('href'),location.origin);frameUrl.searchParams.set('dialog','1');frame.src=frameUrl.href;dialog.append(bar,frame);document.body.append(dialog);
 document.dispatchEvent(new CustomEvent('momo-media-stop'));document.body.style.position='fixed';document.body.style.top=-savedScroll+'px';document.body.style.width='100%';document.body.style.overflow='hidden';
 dialog.addEventListener('cancel',e=>{e.preventDefault();close()});dialog.showModal();button.focus();
 if(push)history.pushState({...history.state,momoGameDialog:link.dataset.gameDetails},'','#'+link.dataset.gameDetails+'-details');
}
// Keep the home page (and its music) alive while visitors read game details.
links.forEach(link=>link.addEventListener('click',e=>{
 if(e.defaultPrevented || e.button!==0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || link.target==='_blank')return;
 e.preventDefault();
 open(link,true);
}));
window.addEventListener('popstate',()=>{const slug=history.state?.momoGameDialog;if(slug){const link=links.find(l=>l.dataset.gameDetails===slug);if(link)open(link,false)}else restore()});
window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==frame?.contentWindow)return;if(e.data?.type==='momo:game-details-close')close();if(e.data?.type==='momo:game-register'&&['yummy-world','dreamy-puzzleland'].includes(e.data.game)){pendingRegistration=e.data.game;close()}});
document.addEventListener('momo-language-change',()=>{if(!dialog)return;dialog.querySelector('h2').textContent=text('Game details');dialog.querySelector('button').setAttribute('aria-label',text('Close game details'))});
const params=new URLSearchParams(location.search),registration=params.get('register');if(['yummy-world','dreamy-puzzleland'].includes(registration)){showRegistration(registration);params.delete('register');history.replaceState(history.state,'',location.pathname+(params.size?'?'+params:'')+location.hash);}
})();
