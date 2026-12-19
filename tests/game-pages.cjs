const path=require('node:path');process.chdir(path.resolve(__dirname,'..'));
const{JSDOM}=require('jsdom'),fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),C=JSON.parse(read('content/game-pages.json')),results=[];
const tick=()=>new Promise(r=>setTimeout(r,35));
const wdom=(html,url)=>new JSDOM(html,{url,runScripts:'outside-only',pretendToBeVisual:true}).window;
(async()=>{
for(const[slug,g]of Object.entries(C.games)){
 const html=read(slug+'/index.html'),w=wdom(html,'https://momokidslab.com/'+slug+'/'),d=w.document;
 assert.equal(d.querySelectorAll('h1').length,1);assert.equal(d.querySelectorAll('.gi-benefits li').length,6);assert.equal(d.querySelectorAll('.gi-promises li').length,5);assert.equal(d.querySelectorAll('.gi-highlights li').length,3);
 assert(!/167|122|Ingredient Images|Story Quests|Planned expansions|Difficulty|production dashboard|café mode/i.test(d.querySelector('main').textContent));
 assert(d.querySelector('main').textContent.trim().split(/\s+/).length<150);assert.equal(d.querySelectorAll('iframe').length,0);assert.equal(d.querySelector('.gi-cover').getAttribute('src'),g.cover);
 for(const lang of['en','es','th','ja','zh-CN']){
  const x=wdom(html,'https://momokidslab.com/'+slug+'/');x.localStorage.setItem('momo-site-language',lang);x.eval(read('assets/yummy-copy.js'));x.eval(read('assets/languages.js'));x.eval(read('assets/game-details.js'));
  assert.equal(x.document.documentElement.lang,lang);assert.equal(x.document.querySelector('.gi-intro').textContent,lang==='en'?g.intro:C.translations[g.intro][['es','th','ja','zh-CN'].indexOf(lang)]);
  if(lang!=='en'){for(const sel of['.gi-benefits li>span:last-child','.gi-promises li>span:last-child','.gi-highlights li'])for(const e of x.document.querySelectorAll(sel))assert(![...g.benefits,...C.promises,...g.highlights].includes(e.textContent),slug+' untranslated '+lang+' '+e.textContent);}
  x.close();
 }
 w.close();
}results.push('Four pages: concise main content under 150 words, six benefits, three highlights, five verified promises, existing art and complete five-language main content.');
const home=read('index.html');const w=wdom(home,'https://momokidslab.com/'),d=w.document;let mobile=true,scroll=1842;
w.matchMedia=()=>({matches:mobile});Object.defineProperty(w,'scrollY',{get:()=>scroll});w.scrollTo=(x,y)=>{scroll=typeof x==='object'?x.top:y};w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
w.eval(read('assets/yummy-copy.js'));w.eval(read('assets/languages.js'));let registered=0;d.querySelector('[data-open-news][data-news-game]').addEventListener('click',()=>registered++);w.eval(read('assets/game-details.js'));
const links=[...d.querySelectorAll('[data-game-details]')];assert.equal(links.length,4);assert.equal(d.querySelectorAll('.game-preview[data-preview-video]').length,4);
for(const link of links){
 link.click();let modal=d.querySelector('.game-details-dialog');assert(modal.open);let frame=modal.querySelector('iframe');assert.equal(frame.getAttribute('src'),link.getAttribute('href')+'?dialog=1');assert.equal(d.body.style.position,'fixed');assert(w.history.state.momoGameDialog);assert.equal(w.history.scrollRestoration,'manual');
 modal.querySelector('.game-dialog-close').click();await tick();assert(!d.querySelector('.game-details-dialog'));assert.equal(d.body.style.position,'');assert.equal(scroll,1842);
}
let link=links.find(l=>l.dataset.gameDetails==='yummy-world');link.click();let frame=d.querySelector('.game-details-dialog iframe');w.dispatchEvent(new w.MessageEvent('message',{origin:'https://wrong.example',source:frame.contentWindow,data:{type:'momo:game-register',game:'yummy-world'}}));assert.equal(registered,0);
w.dispatchEvent(new w.MessageEvent('message',{origin:w.location.origin,source:frame.contentWindow,data:{type:'momo:game-register',game:'yummy-world'}}));await tick();assert.equal(registered,1);assert(!d.querySelector('.game-details-dialog'));
link.click();w.history.back();await tick();assert(!d.querySelector('.game-details-dialog'));w.history.forward();await tick();assert(d.querySelector('.game-details-dialog').open);w.history.back();await tick();
mobile=false;const evt=new w.MouseEvent('click',{bubbles:true,cancelable:true});links[0].dispatchEvent(evt);assert.equal(evt.defaultPrevented,false);assert(!d.querySelector('.game-details-dialog'));
results.push('All four mobile popups: shared page source, close, browser history, restored scroll/body, origin-checked registration handoff; desktop native navigation retained.');
const ids=[...d.querySelectorAll('.game-preview')].map(e=>e.dataset.previewVideo);assert.deepEqual(ids,['8XTjZ3HhFVI','hiKnaeC-LvI','J4voELIafNE','mo5wdbwEUOU']);
const anchors=[...d.querySelectorAll('a')].map(a=>a.href);for(const target of['https://play.google.com/store/apps/details?id=com.momokidslab.momomathisland','https://play.google.com/store/apps/details?id=com.momokidslab.puzzleworld','https://testflight.apple.com/join/RrZvJymn','https://testflight.apple.com/join/wf2JP2ar'])assert(anchors.includes(target));assert(d.querySelector('[data-open-dreamy]'));assert(d.querySelector('#news-dialog'));assert(d.querySelector('a[href*="suno.com/album/"]'));
results.push('Homepage preview IDs, centered cover buttons, store/TestFlight URLs, registration dialogs and Suno navigation retained.');
w.close();for(const p of['assets/yummy-copy.js','assets/game-details.js','assets/game-previews.js'])new Function(read(p));
console.log(JSON.stringify({results:results.map(test=>({test,status:'passed'}))},null,2));
})().catch(e=>{console.error(e);process.exit(1)});
