/* Shared animations, sounds and usability touches. Follows the Settings page motion choice and the device setting. */
(function(){
var d=document, root=d.documentElement;
function calm(){return root.getAttribute('data-motion')==='reduced'||matchMedia('(prefers-reduced-motion:reduce)').matches;}
var css=d.createElement('style');
css.textContent=`
.don-jump{display:flex;gap:10px;flex-wrap:wrap;margin:28px 0 8px}
.don-jump a{padding:10px 20px;border:1px solid var(--line);border-radius:99px;text-decoration:none;color:inherit;font-weight:600}
.don-jump a:hover{background:var(--ace);color:#0F2019}
.don-head{margin:44px 0 18px;scroll-margin-top:100px}.don-head p{color:var(--muted);margin-top:8px}
.don-totals{display:flex;gap:40px;flex-wrap:wrap;margin-bottom:24px}
.don-totals strong{display:block;font:600 clamp(36px,6vw,60px)/1 Fraunces,serif}
.don-received{margin-top:20px}
.story-cards.don-two{grid-template-columns:repeat(2,1fr)}
@media(max-width:900px){.story-cards.don-two{grid-template-columns:1fr}}
.story-card-media{transition:transform .5s}.story-card:hover .story-card-media{transform:scale(1.04)}
.story-cards [data-reveal]:nth-child(2){transition-delay:.12s}
.fx-bar{position:fixed;top:0;left:0;height:4px;width:100%;background:var(--ace);transform-origin:0 0;transform:scaleX(0);z-index:999;pointer-events:none}
.fx-ball{position:fixed;width:18px;height:18px;margin:-9px;border-radius:50%;background:var(--ace);box-shadow:inset -3px -3px 0 var(--ace-dim);pointer-events:none;z-index:999}
.fx-sound{position:fixed;left:16px;bottom:16px;z-index:998;padding:10px 16px;border-radius:99px;border:1px solid var(--line);background:var(--paper);color:var(--ink);font:600 14px Inter,sans-serif;cursor:pointer}
a:focus-visible,button:focus-visible{outline:3px solid var(--sunset);outline-offset:3px}
`;
d.head.appendChild(css);

var bar=d.createElement('div');bar.className='fx-bar';d.body.appendChild(bar);
function progress(){var max=root.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?scrollY/max:0)+')';}
addEventListener('scroll',progress,{passive:true});progress();

/* Sound is off until the visitor turns it on */
var on=false, ac;
try{on=localStorage.getItem('acesSound')==='on';}catch(e){}
function tone(from,to,len,vol){
  if(!on)return;
  var C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  ac=ac||new C();ac.resume();
  var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
  o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+len);
}
var btn=d.createElement('button');btn.type='button';btn.className='fx-sound';
function label(){btn.textContent=on?'Sound effects: on':'Sound effects: off';btn.setAttribute('aria-pressed',on);}
btn.onclick=function(){on=!on;label();try{localStorage.setItem('acesSound',on?'on':'off');}catch(e){}tone(700,180,.14,.25);};
label();d.body.appendChild(btn);

d.addEventListener('click',function(e){
  var el=e.target.closest('a,button');if(!el||el===btn)return;
  var card=el.matches('.story-card,.partner-spotlight');
  tone(card?520:700,180,.12,.2);   /* racket "pock" */
  if(!calm()&&el.matches('.btn,.don-jump a')&&e.clientX&&d.body.animate){
    var b=d.createElement('span');b.className='fx-ball';b.style.left=e.clientX+'px';b.style.top=e.clientY+'px';d.body.appendChild(b);
    b.animate([{transform:'translate(0,0)'},{transform:'translate(25px,-60px) rotate(180deg)',offset:.45},{transform:'translate(55px,30px) rotate(360deg)',opacity:0}],{duration:650,easing:'ease-out'}).onfinish=function(){b.remove();};
  }
},true);

/* Escape closes the phone menu */
d.addEventListener('keydown',function(e){
  var m=d.getElementById('mobileMenu'),h=d.getElementById('hamburger');
  if(e.key==='Escape'&&m&&m.classList.contains('open')){m.classList.remove('open');h.setAttribute('aria-expanded','false');h.focus();}
});
})();
