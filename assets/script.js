// interactive script
const paragraphs = ["You're The Best Thing That Ever Happened To Me. I Love Your Face, Your Smile, Personality, Everything. You're Absolutely Perfect In My Eyes. You Mean So Much To Me.", "You've Made Me A Better, Brighter Person. I Love You Through Your Worst, And Your Best, And Everything In Between. I Feel Like The Luckiest Person In The World When I'm With You.", "I Love You More Than Words Can Express. Don't Think Could Live Without You, Without Your Presence. I Support You Through Everything You Do. I Feel So Safe When I'm With You, I Can Be Myself.", "When You're Happy, I'm Even Happier Seeing You Happy. I'm Here For You No Matter What, I Want You To Tell Me Your Problems And I Want You To Tell Me Your Successes. I Think About You All The Time.", "I LOVE YOU SOOO MUCH MY LOVE, MY WIFE. Good Night Jaana. Sweet Dreams And Take Care.", "There's This Poetry And The Moment I Read It My First Thought Was You: 'I Wish I Was One Of Your Tears So That I'd Be Born In Your Eyes, Run Down Your Cheeks And Die On Your Lips.' No words can come close to define your beauty. You look perfect, my love."];


function createHeart(x,y){
  const el = document.createElement('div');
  el.className = 'floating-heart';
  el.style.left = x + 'px';
  el.style.top = y + 'px';
  el.innerText = '💖';
  document.getElementById('heartsLayer').appendChild(el);
  const dx = (Math.random()-0.5)*100;
  el.animate([
    { transform: 'translateY(0px) scale(1)', opacity:1 },
    { transform: `translateY(-220px) translateX(${dx}px) scale(1.4)`, opacity:0 }
  ], {duration: 1700 + Math.random()*900, easing:'cubic-bezier(.2,.8,.2,1)'});
  setTimeout(()=> el.remove(), 2600);
}

document.addEventListener('DOMContentLoaded', ()=>{
  const playBtn = document.getElementById('playBtn');
  const messageArea = document.getElementById('messageArea');
  const typeBtn = document.getElementById('typeBtn');
  const confettiBtn = document.getElementById('confettiBtn');
  const downloadBtn = document.getElementById('downloadBtn');

  messageArea.innerHTML = '<p class=\"small\">Press \"Type My Message\" to reveal what I feel for you, Ilma.</p>';

  playBtn.addEventListener('click', (e)=>{
    const rect = playBtn.getBoundingClientRect();
    for(let i=0;i<16;i++){
      const x = rect.left + rect.width/2 + (Math.random()-0.5)*260;
      const y = rect.top + rect.height/2 + (Math.random()-0.5)*140;
      createHeart(x,y);
    }
    playBtn.animate([{transform:'scale(1)'},{transform:'scale(1.06)'},{transform:'scale(1)'}],{duration:420});
  });

  function typeParagraphs(){
    messageArea.innerHTML = '';
    let idx = 0;
    function typeNext(){
      if(idx >= paragraphs.length) return;
      const p = document.createElement('p');
      messageArea.appendChild(p);
      const text = paragraphs[idx];
      let i = 0;
      const t = setInterval(()=>{
        p.innerHTML = text.slice(0,i) + (i % 2 === 0 ? '<span class=\"cursor\">|</span>' : '<span class=\"cursor\"> </span>');
        i++;
        if(i > text.length){
          clearInterval(t);
          p.innerHTML = text;
          createHeart(window.innerWidth/2, messageArea.getBoundingClientRect().top + (idx+1)*40);
          idx++;
          setTimeout(typeNext, 650);
        }
      }, 18);
    }
    typeNext();
  }

  typeBtn.addEventListener('click', ()=> typeParagraphs());

  confettiBtn.addEventListener('click', ()=>{
    for(let i=0;i<70;i++){ createHeart(Math.random()*window.innerWidth, Math.random()*window.innerHeight); }
  });

  downloadBtn.addEventListener('click', ()=>{ window.print(); });

  let altDown = false;
  window.addEventListener('keydown', (e)=> altDown = e.altKey);
  window.addEventListener('keyup', (e)=> altDown = e.altKey);
  window.addEventListener('mousemove', (e)=>{ if(altDown){ createHeart(e.clientX, e.clientY); } });
});

// append style for floating hearts and cursor
const style = document.createElement('style');
style.textContent = `.floating-heart{position:absolute;font-size:26px;will-change:transform,opacity;pointer-events:none;filter:drop-shadow(0 6px 16px rgba(0,0,0,0.12))} .cursor{opacity:0.8;color:var(--accent-dark)}`;
document.head.appendChild(style);



// Message modal logic
(function(){
  const msgBtn = document.getElementById('msgBtn');
  const modal = document.getElementById('messageModal');
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalClose');
  const sendBtn = document.getElementById('modalSend');
  const saveBtn = document.getElementById('modalSaveDraft');
  const textarea = document.getElementById('modalText');
  const status = document.getElementById('modalStatus');

  function openModal(){
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
    // load draft if exists
    const draft = localStorage.getItem('ilma_message_draft');
    if(draft) textarea.value = draft;
    textarea.focus();
  }
  function closeModal(){
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
  }

  msgBtn && msgBtn.addEventListener('click', openModal);
  backdrop && backdrop.addEventListener('click', closeModal);
  closeBtn && closeBtn.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });

  saveBtn && saveBtn.addEventListener('click', ()=>{
    const text = textarea.value || '';
    localStorage.setItem('ilma_message_draft', text);
    status.textContent = 'Draft saved locally.';
    setTimeout(()=> status.textContent = '', 2400);
  });

  sendBtn && sendBtn.addEventListener('click', ()=>{
    const text = textarea.value && textarea.value.trim();
    if(!text){
      status.textContent = 'Please write something before sending.';
      return;
    }
    // simulate send: store to localStorage as "sent message" and clear draft
    const sent = { message: text, time: new Date().toISOString() };
    localStorage.setItem('ilma_message_sent', JSON.stringify(sent));
    localStorage.removeItem('ilma_message_draft');
    status.textContent = 'Message sent — Ilma will see your message ❤️';
    // small heart burst
    for(let i=0;i<12;i++){
      createHeart(window.innerWidth/2 + (Math.random()-0.5)*160, window.innerHeight/2 + (Math.random()-0.5)*120);
    }
    // close after a moment
    setTimeout(()=>{ closeModal(); status.textContent = ''; textarea.value = ''; }, 1200);
  });
})();
