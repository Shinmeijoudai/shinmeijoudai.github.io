/* Website sign-ups (news pop-up, Yummy World and Dreamy Puzzleland closed-beta forms) go to Momo Kids Lab's own
   registration service on Cloudflare (security round 2, S-29). Parents' emails are stored there only; nothing is sent
   to a third-party form service, and no studio address is needed in the page. */
(function(){
'use strict';
const API='https://momo-kids-lab-register.pages.dev/api/interest';
/* Cloudflare Turnstile SITE key (public, not a secret). Empty = no widget; the server still checks the hidden field,
   the fill time and per-IP / per-email limits. The matching secret key lives only in Cloudflare Pages settings. */
const TURNSTILE_SITE_KEY='0x4AAAAAAG-zLJPTwACv0UZf';
let loading=null;
function loadTurnstile(){
  if(!TURNSTILE_SITE_KEY)return Promise.resolve(null);
  if(window.turnstile)return Promise.resolve(window.turnstile);
  if(!loading)loading=new Promise(ok=>{const s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.async=true;s.onload=()=>ok(window.turnstile||null);s.onerror=()=>ok(null);document.head.appendChild(s);});
  return loading;
}
/* Renders the Turnstile check into `box` (only when a site key is set) and returns {token(), reset()}. */
function widget(box){
  const h={id:null,failed:false,token(){return h.id!==null&&window.turnstile?(window.turnstile.getResponse(h.id)||''):'';},reset(){h.failed=false;if(h.id!==null&&window.turnstile)window.turnstile.reset(h.id);},
    /* The check needs a few seconds after the form opens; a quick parent waits here (up to ms) instead of failing. */
    async ready(ms){const end=Date.now()+ms;while(!h.failed&&!h.token()&&Date.now()<end)await new Promise(r=>setTimeout(r,250));return h.token();}};
  if(TURNSTILE_SITE_KEY&&box)loadTurnstile().then(ts=>{if(ts&&h.id===null)h.id=ts.render(box,{sitekey:TURNSTILE_SITE_KEY,size:'flexible',language:document.documentElement.lang||'auto','error-callback':()=>{h.failed=true;return true;},'expired-callback':()=>{h.reset();}});});
  return h;
}
function newId(){
  if(crypto.randomUUID)return crypto.randomUUID();
  const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;
  const x=Array.from(b,v=>v.toString(16).padStart(2,'0')).join('');
  return `${x.slice(0,8)}-${x.slice(8,12)}-${x.slice(12,16)}-${x.slice(16,20)}-${x.slice(20)}`;
}
async function submit(data,{signal,widget}={}){
  if(TURNSTILE_SITE_KEY&&widget&&!data.turnstileToken)data={...data,turnstileToken:await widget.ready(8000)};
  const res=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',signal,body:JSON.stringify(data)});
  let out=null;try{out=await res.json();}catch(_){}
  return {ok:res.ok&&!!out&&out.ok===true,status:res.status,error:out&&out.error};
}
window.MomoSignup={widget,submit,newId};
})();
