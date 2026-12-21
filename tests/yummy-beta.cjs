const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),{JSDOM}=require('jsdom');
process.chdir(path.resolve(__dirname,'..'));
const read=p=>fs.readFileSync(p,'utf8'),tick=()=>new Promise(r=>setTimeout(r,20));
function setup(lang='en',url='https://momokidslab.com/'){
 const w=new JSDOM(read('index.html'),{url,runScripts:'outside-only',pretendToBeVisual:true}).window;w.document.documentElement.lang=lang;w.matchMedia=()=>({matches:false});w.scrollTo=()=>{};w.sessionStorage.setItem('dreamy-beta-popup-seen-v1','1');
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))};
 const requests=[];w.fetch=async(url,opts)=>{requests.push({url,body:JSON.parse(opts.body)});return{ok:true,json:async()=>({success:true})}};
 w.eval(read('assets/dreamy-beta.js'));w.eval(read('assets/yummy-beta.js'));return{w,d:w.document,requests};
}
(async()=>{
 for(const lang of ['en','es','th','ja','zh-CN']){
  const{w,d,requests}=setup(lang);assert.equal(d.querySelectorAll('#yummy-beta-dialog').length,1);assert.equal(d.querySelectorAll('#dreamy-beta-dialog').length,1);
  assert(d.querySelector('[data-dd-cta]').textContent.includes('Dreamy'));assert(d.querySelector('[data-yb-cta]').textContent.includes('Yummy'));assert(!d.querySelector('#yummy-beta-dialog').open);
  d.querySelector('[data-open-yummy]').click();const dialog=d.querySelector('#yummy-beta-dialog');assert(dialog.open);assert(!d.querySelector('#dreamy-beta-dialog').open);assert.equal(dialog.querySelector('#yb-title').textContent,'Momo’s Yummy World');assert(!/Dreamy/i.test(dialog.textContent));
  const form=dialog.querySelector('form');form.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await tick();assert.equal(requests.length,0);assert(!dialog.querySelector('#yb-status').hidden);
  form.elements.email.value='parent@example.invalid';form.querySelector('[name=ageGroups]').checked=true;form.elements.adult.checked=true;form.elements.testerConsent.checked=true;form.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await tick();
  assert.equal(requests.length,1);assert.equal(requests[0].url,'https://formsubmit.co/ajax/Momokidslab@gmail.com');const p=requests[0].body;assert.equal(p.game,'Momo’s Yummy World');assert.equal(p.platforms,'android');assert.equal(p.language,lang);assert.equal(p._replyto,'parent@example.invalid');assert.equal(p.registration_version,'yummy-beta-v1');assert(!JSON.stringify(p).includes('Dreamy'));assert(p._subject.includes('Yummy'));assert(p.tester_consent.includes('Yummy'));assert(!dialog.querySelector('#yb-done').hidden);
  dialog.querySelector('.yb-close').click();d.querySelector('[data-open-dreamy]').click();assert(d.querySelector('#dreamy-beta-dialog').open);assert(!dialog.open);w.close();
 }
 const{w,d,requests}=setup('en','https://momokidslab.com/?register=yummy-world#games');w.eval(read('assets/game-details.js'));assert(d.querySelector('#yummy-beta-dialog').open);assert(!d.querySelector('#news-dialog').open);assert(!d.querySelector('#dreamy-beta-dialog').open);assert.equal(requests.length,0);w.close();
 const page=read('yummy-world/index.html');assert(page.includes('Android · Closed beta'));assert(page.includes('Join Yummy closed beta'));assert(!page.includes('Coming soon'));assert(!page.includes('>Register for updates</a>'));
 console.log('PASS: five-language Yummy/Dreamy isolation, validation, mocked email payload, direct registration route, and Yummy page status. No real email submitted.');
})().catch(e=>{console.error(e);process.exit(1)});
