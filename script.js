const answerPop = document.getElementById('answerPop');
document.querySelectorAll('.question-card').forEach((button, index) => {
  button.addEventListener('click', () => {
    answerPop.textContent = button.dataset.message;
    answerPop.classList.remove('pop');
    void answerPop.offsetWidth;
    answerPop.classList.add('pop');
    if (index === 2) {
      setTimeout(() => document.getElementById('surpriseModal').hidden = false, 450);
    }
  });
});

const modal = document.getElementById('surpriseModal');
function closeModal(){ modal.hidden = true; }
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOkay').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const wishBtn = document.getElementById('wishBtn');
const flame = document.getElementById('flame');
const wishMessage = document.getElementById('wishMessage');
wishBtn.addEventListener('click', () => {
  flame.classList.add('out');
  wishMessage.textContent = 'Wish sent to the universe. May it come true. ✨';
  wishBtn.textContent = 'Wish made ♡';
  wishBtn.disabled = true;
  confetti();
});

function confetti(){
  const symbols = ['✦','♡','✧','♥'];
  for(let i=0;i<24;i++){
    const el=document.createElement('span');
    el.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    el.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:${25+Math.random()*35}vh;color:#d98eaa;font-size:${12+Math.random()*18}px;z-index:20;pointer-events:none;transition:transform 1.8s ease,opacity 1.8s ease`;
    document.body.appendChild(el);
    requestAnimationFrame(()=>{el.style.transform=`translate(${(Math.random()-.5)*180}px,${180+Math.random()*260}px) rotate(${Math.random()*240}deg)`;el.style.opacity='0'});
    setTimeout(()=>el.remove(),1900);
  }
}

// Gentle floating hearts; decorative only.
const heartLayer=document.querySelector('.floating-hearts');
function addHeart(){
  const h=document.createElement('span');
  h.textContent=Math.random()>.5?'♡':'♥';
  h.style.left=Math.random()*100+'vw';
  h.style.fontSize=(10+Math.random()*15)+'px';
  h.style.animationDuration=(10+Math.random()*9)+'s';
  heartLayer.appendChild(h);
  setTimeout(()=>h.remove(),20000);
}
for(let i=0;i<9;i++) setTimeout(addHeart,i*700);
setInterval(addHeart,2200);

// The page stays silent by default. This toggle gives a gentle visual response,
// without unexpectedly playing audio on someone's device.
const soundToggle=document.getElementById('soundToggle');
soundToggle.addEventListener('click',()=>{
  const active=soundToggle.getAttribute('aria-pressed')!=='true';
  soundToggle.setAttribute('aria-pressed',String(active));
  soundToggle.innerHTML=active?'♫ <span>sound on · no audio file</span>':'♫ <span>sound off</span>';
});
