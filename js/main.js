/* Upgraded interactions for the premium Valentine site */
document.addEventListener('DOMContentLoaded',async ()=>{
  // page fade-in
  document.querySelectorAll('.page-fade').forEach(el=>setTimeout(()=>el.classList.add('show'),60));

  // Navigation between pages (multi-page step flow)
  function navigateTo(url){
    const pageEls = document.querySelectorAll('.page-fade');
    pageEls.forEach(el=>el.classList.remove('show'));
    setTimeout(()=>{ window.location.href = url; }, 560);
  }
  document.querySelectorAll('.nav-btn').forEach(btn=>{
    btn.addEventListener('click',(e)=>{
      const target = btn.getAttribute('data-target');
      if(target){ e.preventDefault(); navigateTo(target); }
    });
  });

  // Smooth scroll from hero button
  const seeBtn=document.getElementById('seeLoveBtn');
  if(seeBtn){
    seeBtn.addEventListener('click',()=>{const target=document.getElementById('why'); if(target) target.scrollIntoView({behavior:'smooth'})});
  }

  // Quotes: typewriter with fade between quotes
  const quotes=['Forever isn\'t long enough with you.','We were destined to find each other.','My heart is home when I\'m with you.','You are my today, tomorrow and always.'];
  const typeEl=document.getElementById('typewriter');
  let qi=0;
  if(typeEl){
    async function showQuote(i){
      typeEl.style.opacity=0;await new Promise(r=>setTimeout(r,220));
      typeEl.textContent='';
      const text=quotes[i];
      for(let k=0;k<text.length;k++){typeEl.textContent+=text[k];await new Promise(r=>setTimeout(r,40))}
      typeEl.style.opacity=1;await new Promise(r=>setTimeout(r,2000));
      for(let k=text.length;k>=0;k--){typeEl.textContent=text.slice(0,k);await new Promise(r=>setTimeout(r,18))}
    }
    (async function cycle(){while(true){await showQuote(qi);qi=(qi+1)%quotes.length}})();
  }

  // Reveal on scroll with staggered animations
  const revealElems=document.querySelectorAll('.fade-in, .timeline-item, .bubbles, .polaroid');
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('show');
        if(e.target.classList.contains('bubbles')){
          Array.from(e.target.querySelectorAll('.bubble')).forEach((b,i)=>setTimeout(()=>b.classList.add('show'),i*120));
        }
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.15});
  revealElems.forEach(el=>io.observe(el));

  // timeline items slide-in
  document.querySelectorAll('.timeline-item').forEach(item=>{
    const obs=new IntersectionObserver((ents)=>{
      ents.forEach(en=>{
        if(en.isIntersecting){
          en.target.classList.add('visible');
          obs.unobserve(en.target);
        }
      });
    }, {threshold:.2});
    obs.observe(item);
  });

  // Polaroid lightbox gallery
  const lightbox=document.getElementById('lightbox');
  const lightboxImg=document.getElementById('lightboxImg');
  document.querySelectorAll('.polaroid').forEach(p=>{
    p.addEventListener('click',()=>{
      const src=p.getAttribute('data-src')|| (p.querySelector('img') && p.querySelector('img').src);
      if(lightbox && lightboxImg && src){lightboxImg.src=src;lightbox.classList.add('show')}
    })
  });
  if(lightbox){lightbox.addEventListener('click',()=>{if(lightboxImg) lightboxImg.src='';lightbox.classList.remove('show')})}

  // Modal letter
  const openLetter=document.getElementById('openLetter');
  const modal=document.getElementById('letterModal');
  const closeLetter=document.getElementById('closeLetter');
  if(openLetter && modal){openLetter.addEventListener('click',()=>{modal.classList.add('show');modal.setAttribute('aria-hidden','false')})}
  if(closeLetter && modal){closeLetter.addEventListener('click',()=>{modal.classList.remove('show');modal.setAttribute('aria-hidden','true')})}

  // Confetti (enhanced)
  function launchConfetti(x,y){
    const canvas=document.createElement('canvas');canvas.style.position='fixed';canvas.style.left=0;canvas.style.top=0;canvas.style.pointerEvents='none';canvas.width=window.innerWidth;canvas.height=window.innerHeight;document.body.appendChild(canvas);
    const ctx=canvas.getContext('2d');const particles=[];for(let i=0;i<140;i++){particles.push({x,y, vx:(Math.random()-0.5)*12, vy:(Math.random()-2.5)*12, r:2+Math.random()*7, c:['#ff6fa3','#ffd1e6','#f7c4ff','#fff1f6'][Math.floor(Math.random()*4)]})}
    let t=0;const id=setInterval(()=>{t++;ctx.clearRect(0,0,canvas.width,canvas.height);particles.forEach(p=>{p.vy+=0.28;p.x+=p.vx;p.y+=p.vy;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()});if(t>180){clearInterval(id);canvas.remove()}},16);
  }

  const yesBtn=document.getElementById('yesBtn');
  const ofCourseBtn=document.getElementById('ofCourseBtn');
  [yesBtn,ofCourseBtn].filter(Boolean).forEach(b=>b.addEventListener('click',e=>{const r=e.target.getBoundingClientRect();launchConfetti(r.left+r.width/2,r.top+r.height/2);b.disabled=true}));
  const bigHeartEl=document.getElementById('bigHeart'); if(bigHeartEl){bigHeartEl.addEventListener('click',e=>{const r=e.target.getBoundingClientRect();launchConfetti(r.left+r.width/2,r.top+r.height/2)})}

  // Music toggle — soft pad synthesized with WebAudio
  const musicToggle=document.getElementById('musicToggle');let musicOn=false;let audioCtx=null;let padMaster=null;let padInterval=null;let musicSaverInterval = null;
  function createAudioContext(){if(!audioCtx){audioCtx=new (window.AudioContext||window.webkitAudioContext)()}if(!padMaster){padMaster=audioCtx.createGain();padMaster.gain.value=0;padMaster.connect(audioCtx.destination)}}
  function playChord(root){if(!audioCtx) return [];const now=audioCtx.currentTime;const freqs=[root, root*1.5, root*2.02];const voices=[];freqs.forEach((f,i)=>{const osc=audioCtx.createOscillator();const g=audioCtx.createGain();osc.type = i===1? 'triangle' : 'sine';osc.frequency.value=f*(1 + (Math.random()-0.5)*0.03);g.gain.value=0;osc.connect(g); g.connect(padMaster);osc.start(now + 0);g.gain.linearRampToValueAtTime(0.06/(i+1), now+0.6);voices.push({osc,g});setTimeout(()=>{g.gain.linearRampToValueAtTime(0, audioCtx.currentTime+0.6); try{osc.stop(audioCtx.currentTime+0.7)}catch(e){}},3800 + i*30)});return voices}
  async function startPad(){createAudioContext();if(audioCtx.state==='suspended') await audioCtx.resume();const now=audioCtx.currentTime;padMaster.gain.cancelScheduledValues(now);padMaster.gain.setValueAtTime(padMaster.gain.value || 0, now);padMaster.gain.linearRampToValueAtTime(0.12, now+0.9);playChord(220*(0.9 + Math.random()*0.2));padInterval=setInterval(()=>{playChord(220*(0.85 + Math.random()*0.3))},3800)}
  function stopPad(){if(!audioCtx) return;const now=audioCtx.currentTime;padMaster.gain.cancelScheduledValues(now);padMaster.gain.setValueAtTime(padMaster.gain.value || 0, now);padMaster.gain.linearRampToValueAtTime(0.0, now+0.9);if(padInterval){clearInterval(padInterval);padInterval=null}setTimeout(()=>{try{audioCtx.close();}catch(e){};audioCtx=null;padMaster=null},1200)}
  // Ensure a toggle exists (create floating control if missing)
  let musicBtn = musicToggle;
  if(!musicBtn){
    musicBtn = document.createElement('button');
    musicBtn.id = 'musicToggle';
    musicBtn.className = 'btn';
    musicBtn.textContent = 'Music: Off';
    Object.assign(musicBtn.style, {position:'fixed',right:'18px',bottom:'18px',zIndex:9999});
    document.body.appendChild(musicBtn);
  }
  // attribution element next to the music button
  let musicAttrib = document.getElementById('musicAttrib');
  if(!musicAttrib){
    musicAttrib = document.createElement('div');
    musicAttrib.id = 'musicAttrib';
    musicAttrib.textContent = '';
    Object.assign(musicAttrib.style, {position:'fixed',right:'18px',bottom:'64px',zIndex:9999,fontSize:'0.85rem',color:'rgba(255,255,255,0.92)',backdropFilter:'blur(4px)',padding:'6px 10px',borderRadius:'8px',background:'linear-gradient(180deg, rgba(0,0,0,0.18), rgba(0,0,0,0.06))',display:'none'});
    document.body.appendChild(musicAttrib);
  }

  // Try to use the provided Gulaab file, otherwise fall back to synth pad
  let audioEl = new Audio('assets/gulaab.mp3');
  audioEl.loop = true; audioEl.preload = 'auto'; audioEl.volume = 0.22;
  audioEl.addEventListener('error', ()=>{ audioEl = null; });

  async function enableMusic(){
    if(audioEl){
      try{
        // try resume from saved time
        const saved = parseFloat(localStorage.getItem('val_music_time') || '0') || 0;
        const setTime = ()=>{ try{ if(saved && audioEl.duration && saved < audioEl.duration) audioEl.currentTime = Math.max(0, saved - 0.3); }catch(e){} };
        if(audioEl.readyState >= 1){ setTime(); }
        else { audioEl.addEventListener('loadedmetadata', setTime, {once:true}); }
        await audioEl.play();
        musicAttrib.style.display='block'; musicAttrib.textContent = 'Playing: Gulaab';
      }catch(e){ await startPad(); musicAttrib.style.display='block'; musicAttrib.textContent = 'Playing: ambient pad (fallback)'; }
    } else {
      await startPad(); musicAttrib.style.display='block'; musicAttrib.textContent = 'Playing: ambient pad';
    }
    // start saver loop
    try{ localStorage.setItem('val_music_on','1'); localStorage.setItem('val_music_mode', audioEl ? 'file' : 'pad'); }catch(e){}
    if(typeof musicSaverInterval === 'undefined' || musicSaverInterval === null){
      musicSaverInterval = setInterval(()=>{
        try{
          if(audioEl && !isNaN(audioEl.currentTime)) localStorage.setItem('val_music_time', String(audioEl.currentTime));
        }catch(e){}
      }, 600);
    }
  }
  function disableMusic(){
    if(audioEl){ try{ audioEl.pause(); audioEl.currentTime = 0; }catch(e){} }
    else { stopPad(); }
    musicAttrib.style.display='none';
    try{ localStorage.setItem('val_music_on','0'); }catch(e){}
    if(typeof musicSaverInterval !== 'undefined' && musicSaverInterval !== null){ clearInterval(musicSaverInterval); musicSaverInterval = null; }
  }

  musicBtn.addEventListener('click', async ()=>{
    musicOn = !musicOn;
    musicBtn.textContent = `Music: ${musicOn? 'On' : 'Off'}`;
    if(musicOn){ await enableMusic(); } else { disableMusic(); }
  });

  // persist/resume across pages: if previous page left music on, resume here
  try{
    const wasOn = localStorage.getItem('val_music_on');
    if(wasOn === '1'){
      // simulate user clicking to avoid autoplay blocks; show UI and attempt play
      musicOn = true;
      musicBtn.textContent = `Music: On`;
      // if audio exists and metadata loaded resume time, else enableMusic will handle readyState
      await enableMusic();
    }
  }catch(e){}

  // Cursor glow
  const cursor=document.createElement('div');cursor.className='cursor-glow';document.body.appendChild(cursor);
  document.addEventListener('pointermove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';cursor.style.transform='translate(-50%,-50%) scale(1)'});
  document.addEventListener('pointerdown',()=>{cursor.style.transform='translate(-50%,-50%) scale(0.85)'});
  document.addEventListener('pointerup',()=>{cursor.style.transform='translate(-50%,-50%) scale(1)'});

  // Button ripple effect
  document.querySelectorAll('.btn').forEach(btn=>{btn.addEventListener('click',e=>{const r=document.createElement('span');r.className='ripple';const rect=btn.getBoundingClientRect();const size=Math.max(rect.width,rect.height);r.style.width=r.style.height=size+'px';r.style.left=(e.clientX-rect.left-size/2)+'px';r.style.top=(e.clientY-rect.top-size/2)+'px';btn.appendChild(r);setTimeout(()=>r.remove(),650)})});

  // Interactive bubbles
  const bubbles=document.querySelectorAll('.bubble');
  const overlay=document.getElementById('bubbleOverlay');
  // legacy bubble behavior left in place (no-op if no .bubble elements present)
  bubbles.forEach(b=>{b.addEventListener('click',()=>{if(overlay) overlay.classList.add('show');b.classList.add('expanded');const text=b.getAttribute('data-text')||b.textContent||'';b.innerHTML=`<div class="label">${text}</div>`;if(overlay) overlay.onclick=()=>{overlay.classList.remove('show');b.classList.remove('expanded');b.innerHTML=`<div class="label">${(b.getAttribute('data-text')||'Love').split(' — ')[0]}</div>`}})});

  // Page-specific: Big editable letter on page3
  const bigLetter = document.getElementById('bigLetterText');
  if(bigLetter){
    // load saved content
    try{ const saved = localStorage.getItem('val_letter_text'); if(saved) bigLetter.innerHTML = saved; }catch(e){}
    // auto-save on input and on blur
    let saveTimer = null;
    function saveLetter(){ try{ localStorage.setItem('val_letter_text', bigLetter.innerHTML); }catch(e){} }
    bigLetter.addEventListener('input', ()=>{ if(saveTimer) clearTimeout(saveTimer); saveTimer = setTimeout(saveLetter, 700); });
    bigLetter.addEventListener('blur', saveLetter);
    const saveBtn = document.getElementById('saveLetter');
    const clearBtn = document.getElementById('clearLetter');
    if(saveBtn) saveBtn.addEventListener('click', ()=>{ saveLetter(); saveBtn.textContent = 'Saved ✓'; setTimeout(()=>saveBtn.textContent='Save',1000); });
    if(clearBtn) clearBtn.addEventListener('click', ()=>{ bigLetter.innerHTML=''; saveLetter(); });
  }

  // Page-specific: Memories navigation (page4)
  const memoryList = document.getElementById('memoryList');
  if(memoryList){
    const items = Array.from(memoryList.querySelectorAll('.timeline-item'));
    let cur = 0;
    function showMemory(i){ items.forEach((it,idx)=>{ if(idx===i){ it.classList.add('visible'); it.scrollIntoView({behavior:'smooth',block:'center'}); } else { it.classList.remove('visible'); } }); }
    showMemory(0);
    const nextBtn=document.getElementById('nextMemory');
    const prevBtn=document.getElementById('prevMemory');
    if(nextBtn) nextBtn.addEventListener('click',()=>{ cur = Math.min(items.length-1, cur+1); showMemory(cur); });
    if(prevBtn) prevBtn.addEventListener('click',()=>{ cur = Math.max(0, cur-1); showMemory(cur); });
  }

  // Page-specific: Book page-turn (page2) - sliding cover animation
  const bookPagesContainer = document.querySelector('.book-pages');
  if(bookPagesContainer){
    const pages = Array.from(bookPagesContainer.querySelectorAll('.book-page'));
    let bookIndex = 0;
    // helper to compute final stacking z-index after animations
    const finalZ = (i, idx) => {
      const n = pages.length;
      if(i >= idx) return n - (i - idx);
      return i + 1;
    };

    function updateBook(){
      pages.forEach((p,i)=>{
        const shouldBeSlid = i < bookIndex;
        const isSlid = p.classList.contains('slid');
        // if state unchanged, ensure final zIndex
        if(isSlid === shouldBeSlid){
          p.style.zIndex = finalZ(i, bookIndex);
          return;
        }
        // bring animating page to top while it moves
        p.style.zIndex = 9999;
        const onEnd = ()=>{
          p.removeEventListener('transitionend', onEnd);
          p.style.zIndex = finalZ(i, bookIndex);
        };
        p.addEventListener('transitionend', onEnd);
        // trigger the slide or reverse-slide
        if(shouldBeSlid){
          // move page left to cover previous pages
          // force reflow then start transition
          p.getBoundingClientRect();
          console.log('book: sliding page', i, '->', bookIndex);
          requestAnimationFrame(()=>{ p.classList.add('slid'); });
        } else {
          p.getBoundingClientRect();
          console.log('book: un-sliding page', i, '->', bookIndex);
          requestAnimationFrame(()=>{ p.classList.remove('slid'); });
        }
      });
      // announce title for assistive tech
      const active = pages[bookIndex] || pages[pages.length-1];
      if(active) bookPagesContainer.setAttribute('aria-label', active.getAttribute('data-title') || 'Book page');
    }

    // initialize stacking
    pages.forEach((p,i)=>{ p.style.zIndex = finalZ(i, bookIndex); });
    updateBook();

    const nextBtn = document.getElementById('bookNext');
    const prevBtn = document.getElementById('bookPrev');
    if(nextBtn){ nextBtn.addEventListener('click', ()=>{
      if(bookIndex < pages.length - 1){ bookIndex++; updateBook(); } else { navigateTo('page3.html'); }
    }); }
    if(prevBtn){ prevBtn.addEventListener('click', ()=>{
      if(bookIndex > 0){ bookIndex--; updateBook(); }
    }); }

    // keyboard support
    document.addEventListener('keydown', (e)=>{
      if(!document.querySelector('.book-pages')) return;
      if(e.key === 'ArrowRight') { if(bookIndex < pages.length -1){ bookIndex++; updateBook(); } }
      if(e.key === 'ArrowLeft') { if(bookIndex > 0){ bookIndex--; updateBook(); } }
    });
  }

  // Page-specific: Envelope & love letter (page6)
  const envelope = document.getElementById('envelope');
  const letterModalBox = document.getElementById('letterModalBox');
  const letterText = document.getElementById('letterText');
  if(envelope && letterModalBox && letterText){
    const fullLetter = "To my velentine,\n\n loving you is the finest fate that ever found me . Today the roses will gather arround you to tell you you're the pulse in my hands , you're my heart infront of me And that i absolutely love you... I love you more than my eyes love to see you . I love you beyond the calender, Beyond the tremble of years, Beyond stars themselves . I LOVE YOU❤️.....\n\n";
    envelope.addEventListener('click', async ()=>{
      envelope.style.transform='translateY(-6px)';
      setTimeout(()=>envelope.style.transform='',200);
      letterModalBox.style.display='block';
      letterText.textContent='';
      for(let i=0;i<fullLetter.length;i++){ letterText.textContent += fullLetter[i]; await new Promise(r=>setTimeout(r,18)); }
    });
  }

  // Timeline parallax subtle movement
  const parallaxSection=document.querySelector('[data-parallax]');
  window.addEventListener('scroll',()=>{if(!parallaxSection) return;const rect=parallaxSection.getBoundingClientRect();const pct=Math.min(Math.max((window.innerHeight-rect.top)/ (window.innerHeight+rect.height),0),1);parallaxSection.style.backgroundPosition=`50% ${50 + (pct*6 -3)}%`});

  // Heart particles on canvas
  const canvas=document.getElementById('bgCanvas');
  if(canvas){const ctx=canvas.getContext('2d');function resize(){canvas.width=window.innerWidth;canvas.height=window.innerHeight}resize();window.addEventListener('resize',resize);const parts=[];function spawn(){const x=Math.random()*canvas.width;const y=canvas.height+20;const vx=(Math.random()-0.5)*1.2;const vy=-1.2 - Math.random()*1.6;const r=6+Math.random()*10;const c=['#ff6fa3','#ffd1e6','#f7c4ff'][Math.floor(Math.random()*3)];parts.push({x,y,vx,vy,r,c,rot:Math.random()*Math.PI*2})}for(let i=0;i<18;i++){spawn()}let tick=0;function loop(){tick++;ctx.clearRect(0,0,canvas.width,canvas.height);if(Math.random()<0.08)spawn();for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=0.002;p.rot+=0.02;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.c;ctx.beginPath();ctx.moveTo(0,-p.r);ctx.bezierCurveTo(p.r,p.r,p.r*2,p.r/2,0,p.r*1.6);ctx.bezierCurveTo(-p.r*2,p.r/2,-p.r,p.r,0,-p.r);ctx.fill();ctx.restore();if(p.y<-60 || p.x<-80 || p.x>canvas.width+80){parts.splice(i,1)}}requestAnimationFrame(loop)}loop();}

  // Accessibility: close modal and bubbles with Escape
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(typeof modal !== 'undefined' && modal) { modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); }
      document.querySelectorAll('.bubble.expanded').forEach(b=>{b.classList.remove('expanded')});
      // hide lightbox if open
      const lb = document.getElementById('lightbox'); if(lb) lb.classList.remove('show');
    }
  });

  // Footer: set her name (click to edit) and persist
  const herNameEl = document.getElementById('herName');
  try{
    if(herNameEl){
      const stored = localStorage.getItem('valentine_name');
      if(stored) herNameEl.textContent = stored;
      herNameEl.style.cursor = 'pointer';
      herNameEl.title = 'Click to set her name';
      herNameEl.addEventListener('click',()=>{
        const name = prompt('Enter her name', herNameEl.textContent && herNameEl.textContent !== '[Her Name]' ? herNameEl.textContent : '');
        if(name!==null){
          const trimmed = name.trim() || '[Her Name]';
          herNameEl.textContent = trimmed;
          try{localStorage.setItem('valentine_name', trimmed)}catch(e){}
        }
      });
    }
  }catch(e){/* ignore storage errors */}
});
