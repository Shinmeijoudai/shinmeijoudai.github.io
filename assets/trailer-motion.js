/* Click feedback only; native trailer navigation is preserved. */
(function(){
'use strict';
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.game-trailer-link').forEach(link=>{
  link.addEventListener('click',()=>{
    if(typeof link.animate!=='function')return;
    const image=link.querySelector('img');
    image.getAnimations().forEach(animation=>animation.cancel());
    if(reduce.matches){
      image.animate([{filter:'brightness(1)'},{filter:'brightness(1.15)'},{filter:'brightness(1)'}],{duration:130});
      return;
    }
    image.animate([
      {transform:'scale(1) rotate(0deg)',offset:0},
      {transform:'scale(.84) rotate(-8deg)',offset:.15},
      {transform:'scale(1.18) rotate(8deg)',offset:.4},
      {transform:'scale(.96) rotate(-3deg)',offset:.7},
      {transform:'scale(1) rotate(0deg)',offset:1}
    ],{duration:540,easing:'cubic-bezier(.2,.8,.3,1)'});
    const burst=document.createElement('span');
    burst.className='trailer-click-burst';
    burst.setAttribute('aria-hidden','true');
    link.appendChild(burst);
    burst.addEventListener('animationend',()=>burst.remove(),{once:true});
    setTimeout(()=>burst.remove(),800);
  });
});
})();