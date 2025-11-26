/* helpers */
    const clamp=(v,a,b)=>Math.min(Math.max(v,a),b);
    const lerp=(a,b,t)=>a+(b-a)*t;

    /* Mobile menu toggle */
    function toggleMobileMenu(){
      const nav = document.getElementById('mobileNav');
      nav.classList.toggle('active');
    }

    /* Seasonal slider: smooth with pointer support */
    (function(){
      const compare = document.getElementById('compare');
      if(!compare) return;
      const topLayer = document.getElementById('topLayer');
      const handle = document.getElementById('handle');
      let rect = null, isDown = false, target = 50, current = 50, raf = null;

      function updateRect(){ rect = compare.getBoundingClientRect(); }
      function setVis(p){ p = clamp(p,0,100); topLayer.style.width = p + '%'; handle.style.left = p + '%'; handle.setAttribute('aria-valuenow', Math.round(p)); }
      function animate(){ current = lerp(current, target, 0.18); setVis(current); if(Math.abs(current-target) > 0.1) raf = requestAnimationFrame(animate); else { current = target; setVis(current); cancelAnimationFrame(raf); raf = null; } }
      function start(e){ isDown = true; updateRect(); e.preventDefault(); document.body.style.userSelect = 'none'; if(raf) cancelAnimationFrame(raf); }
      function move(pageX){ if(!isDown) return; let pos = pageX - rect.left; target = (pos/rect.width)*100; target = clamp(target,0,100); if(!raf) raf = requestAnimationFrame(animate); }
      function end(){ if(!isDown) return; isDown = false; document.body.style.userSelect = ''; }

      handle.addEventListener('pointerdown', (e)=>{ handle.setPointerCapture(e.pointerId); start(e); });
      window.addEventListener('pointermove', (e)=> move(e.pageX));
      window.addEventListener('pointerup', ()=> end());
      compare.addEventListener('click', (e)=>{ updateRect(); target = clamp(((e.pageX - rect.left)/rect.width)*100, 0, 100); if(!raf) raf = requestAnimationFrame(animate); });

      // keyboard
      handle.addEventListener('keydown', (e)=>{ if(e.key==='ArrowLeft'){ target = clamp(target-6,0,100); if(!raf) raf = requestAnimationFrame(animate); } if(e.key==='ArrowRight'){ target = clamp(target+6,0,100); if(!raf) raf = requestAnimationFrame(animate); } if(e.key==='Home'){ target = 0; if(!raf) raf = requestAnimationFrame(animate); } if(e.key==='End'){ target = 100; if(!raf) raf = requestAnimationFrame(animate); } });

      window.addEventListener('resize', ()=>{ updateRect(); setVis(target); });
      updateRect(); setVis(current);
    })();

    /* Hero parallax on scroll */
    (function(){
      const heroBg = document.getElementById('heroBg');
      if(!heroBg) return;
      window.addEventListener('scroll', ()=> {
        const sc = window.scrollY;
        heroBg.style.transform = `translateY(${sc*0.04}px) scale(1.02)`;
      }, {passive:true});
    })();

    /* Gallery lightbox */
    (function(){
      const lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg');
      document.querySelectorAll('.gallery img, .tile img').forEach(img=>{
        img.addEventListener('click', ()=>{ lbImg.src = img.src; lb.style.display = 'flex'; document.body.style.overflow = 'hidden'; });
      });
      lb.addEventListener('click', ()=>{ lb.style.display = 'none'; lbImg.src = ''; document.body.style.overflow = ''; });
      document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ lb.style.display = 'none'; document.body.style.overflow = ''; }});
    })();

    /* Booking demo handler */
    function submitBooking(e){
      e.preventDefault();
      const fd = new FormData(e.target);
      const obj = Object.fromEntries(fd.entries());
      let note = document.getElementById('note');
      if(!note){ note = document.createElement('div'); note.id = 'note'; e.target.parentNode.appendChild(note); }
      note.style.marginTop = '8px'; note.style.color = 'var(--green)'; note.style.fontWeight = '600'; note.style.padding = '10px'; note.style.background = 'rgba(15,107,59,0.08)'; note.style.borderRadius = '8px';
      note.textContent = `Thanks, ${obj.name || ''}! Request received for ${obj.date || 'selected date'}. We'll contact you on ${obj.phone || ''}.`;
      e.target.reset();
      return false;
    }

    document.getElementById('year').textContent = new Date().getFullYear();