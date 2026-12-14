/* One information page serves desktop navigation and the mobile fullscreen dialog. */
(function(){
'use strict';
const inDialog=new URLSearchParams(location.search).has('dialog')&&window.parent!==window;
if(inDialog){document.querySelector('[data-back-games]')?.addEventListener('click',e=>{e.preventDefault();parent.postMessage({type:'momo:yummy-close'},location.origin)});return;}
const link=document.querySelector('[data-yummy-details]');if(!link)return;
let dialog=null,frame=null,scrollY=0,trigger=null,savedBody=null,closing=false;
const text=en=>window.momoAdditionalTranslations?.[en]?.[document.documentElement.lang]||en;
function restore(){if(!dialog?.open)return;dialog.close();dialog.remove();dialog=null;frame=null;document.body.style.cssText=savedBody;window.scrollTo(0,scrollY);trigger?.focus({preventScroll:true});closing=false;}
function hide(){if(!dialog?.open||closing)return;closing=true;dialog.classList.remove('is-visible');if(matchMedia('(prefers-reduced-motion: reduce)').matches)restore();else setTimeout(restore,210);}
function close(){if(history.state?.momoYummyDialog)history.back();else hide();}
function open(push){
 if(dialog?.open)return;scrollY=window.scrollY;trigger=link;savedBody=document.body.style.cssText;
 dialog=document.createElement('dialog');dialog.className='yummy-details-dialog';dialog.setAttribute('aria-labelledby','yummy-dialog-title');
 const bar=document.createElement('div');bar.className='yummy-dialog-bar';const title=document.createElement('h2');title.id='yummy-dialog-title';title.textContent=text('Yummy World details');
 const button=document.createElement('button');button.type='button';button.className='yummy-dialog-close';button.textContent='×';button.setAttribute('aria-label',text('Close game details'));button.onclick=close;bar.append(title,button);
 frame=document.createElement('iframe');frame.title=text('Yummy World details');frame.src='/yummy-world/?dialog=1';dialog.append(bar,frame);document.body.append(dialog);
 document.body.style.position='fixed';document.body.style.top=-scrollY+'px';document.body.style.width='100%';document.body.style.overflow='hidden';
 dialog.addEventListener('cancel',e=>{e.preventDefault();close()});dialog.showModal();requestAnimationFrame(()=>dialog?.classList.add('is-visible'));button.focus();
 if(push)history.pushState({...history.state,momoYummyDialog:true},'','#yummy-world-details');
}
link.addEventListener('click',e=>{if(!matchMedia('(max-width: 767px)').matches||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();open(true)});
window.addEventListener('popstate',()=>{if(history.state?.momoYummyDialog)open(false);else hide()});
window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===frame?.contentWindow&&e.data?.type==='momo:yummy-close')close()});
document.addEventListener('momo-language-change',()=>{if(!dialog)return;dialog.querySelector('h2').textContent=text('Yummy World details');dialog.querySelector('button').setAttribute('aria-label',text('Close game details'));frame.title=text('Yummy World details')});
})();
