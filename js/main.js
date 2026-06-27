/* ============================================
   ETHER STUDIO v5 — main.js
   ============================================ */

/* ── LOADER ─────────────────────────────── */
(function initLoader() {
  const loader  = document.getElementById('loader');
  const fill    = document.getElementById('loaderFill');
  const counter = document.getElementById('loaderCounter');
  const quote   = document.getElementById('loaderQuote');
  const quotes  = ['Ndërtojmë me kujdes...','Kodojmë me dashuri...','Dizajnojmë me qëllim...','Optimizojmë çdo pixel...'];
  let pct = 0, qi = 0;
  document.body.style.overflow = 'hidden';

  const iv = setInterval(() => {
    pct += Math.random() * 18 + 4;
    if (pct >= 100) { pct = 100; clearInterval(iv); }
    fill.style.width    = pct + '%';
    counter.textContent = Math.round(pct) + '%';
    if (pct > 30 && qi < 1) { quote.textContent = quotes[1]; qi = 1; }
    if (pct > 60 && qi < 2) { quote.textContent = quotes[2]; qi = 2; }
    if (pct > 85 && qi < 3) { quote.textContent = quotes[3]; qi = 3; }
    if (pct === 100) setTimeout(() => {
      loader.classList.add('is-hidden');
      document.body.style.overflow = '';
      initAll();
    }, 400);
  }, 80);
})();

/* ── MAIN ────────────────────────────────── */
function initAll() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;
  document.body.classList.toggle('is-touch-device', isTouch);
  initScrollProgress();
  if (!isTouch) initCursor(reduced);
  if (!reduced && !isTouch) initTrailDots();
  if (!isTouch) initSpotlight(reduced);
  initNav();
  initMobileMenu();
  initThemeToggle();
  initReveal();
  initRevealStagger();
  initClipReveal();
  initTypewriter();
  initOdometers();
  if (!reduced && !isTouch) initParticles();
  if (!reduced && !isTouch) initTilt();
  if (!isTouch) initMagneticButtons();
  initRippleButtons();
  initTestimonials();
  initFAQ();
  initContactForm();
  initCalculator();
  if (!isTouch) initTooltips();
  initCookieBanner();
  initNewsletter();
  initBackToTop();
  initWhatsApp();
  initSectionProgress();
  initWorkFilter();
  initStackShowcase();
  initCopyButtons();
  initLiveStats();
  if (!isTouch) initParallax(reduced);
  initTextScramble();
  initKeyboardNav();
  if (!isTouch) initInertiaScroll();
  initHorizontalScroll();
  initBeforeAfterSlider();
  initSVGPathDraw();
  if (!isTouch) initHoverPreviews();
  initAwardsSection();
  initPricingSlider();
  initProcessV2();
  initSoundToggle();
  initLiveChat();
  initLanguageToggle();
  if (!isTouch) initParticleBurst();
  initLiquidButtons();
  initMediaBar();
  setTimeout(() => {
    document.getElementById('sectionProgress')?.classList.add('is-visible');
    document.getElementById('themeToggle')?.classList.add('is-visible');
    document.getElementById('soundToggle')?.classList.add('is-visible');
    document.getElementById('langToggle')?.classList.add('is-visible');
    document.getElementById('liveChat')?.classList.add('is-visible');
  }, 800);
}

/* ── SCROLL PROGRESS ─────────────────────── */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
  }, { passive: true });
}

/* ── CURSOR ──────────────────────────────── */
function initCursor(reduced) {
  if (reduced) return;
  const dot = document.getElementById('cursor');
  const fol = document.getElementById('cursorFollower');
  const txt = document.getElementById('cursorText');
  let mx = -200, my = -200, fx = -200, fy = -200;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  (function loop() {
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    fx += (mx - fx) * .12; fy += (my - fy) * .12;
    fol.style.left = fx + 'px'; fol.style.top = fy + 'px';
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a,button,[data-cursor],.work-item,.service-card,.blog-card,.stack__item,.trusted__logo').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('cursor--hover');
      fol.classList.add('cursor__follower--hover');
      const ct = el.dataset.cursor;
      if (ct) { txt.textContent = ct; fol.classList.add('cursor__follower--text'); }
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('cursor--hover');
      fol.classList.remove('cursor__follower--hover','cursor__follower--text');
      txt.textContent = '';
    });
  });
}

/* ── CURSOR TRAIL ────────────────────────── */
function initTrailDots() {
  const N = 8;
  const dots = [];
  const pos  = [];
  let mx = 0, my = 0;

  for (let i = 0; i < N; i++) {
    const d = document.createElement('div');
    d.className = 'trail-dot';
    document.body.appendChild(d);
    dots.push(d);
    pos.push({ x: 0, y: 0 });
  }

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  (function loop() {
    pos[0].x += (mx - pos[0].x) * .3;
    pos[0].y += (my - pos[0].y) * .3;
    for (let i = 1; i < N; i++) {
      pos[i].x += (pos[i-1].x - pos[i].x) * .5;
      pos[i].y += (pos[i-1].y - pos[i].y) * .5;
    }
    dots.forEach((d, i) => {
      const s = 1 - i / N;
      d.style.cssText = `left:${pos[i].x}px;top:${pos[i].y}px;opacity:${(1-i/N)*.4};transform:translate(-50%,-50%) scale(${s})`;
    });
    requestAnimationFrame(loop);
  })();
}

/* ── CURSOR SPOTLIGHT ────────────────────── */
function initSpotlight(reduced) {
  if (reduced) return;
  const sp = document.getElementById('cursorSpotlight');
  if (!sp) return;
  let sx = 0, sy = 0;
  document.addEventListener('mousemove', e => { sx = e.clientX; sy = e.clientY; });
  (function loop() {
    sp.style.left = sx + 'px';
    sp.style.top  = sy + 'px';
    requestAnimationFrame(loop);
  })();
}

/* ── NAV ─────────────────────────────────── */
function initNav() {
  const nav   = document.getElementById('nav');
  const links = document.querySelectorAll('.nav__link');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
    const sp = window.scrollY + 120;
    links.forEach(l => {
      const s = document.getElementById(l.dataset.section);
      if (s) {
        const active = s.offsetTop <= sp && s.offsetTop + s.offsetHeight > sp;
        l.classList.toggle('is-active', active);
      }
    });
  }, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth' });
      closeMobileMenu();
    });
  });
}

/* ── MOBILE MENU ─────────────────────────── */
function closeMobileMenu() {
  const btn  = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  btn?.classList.remove('is-open');
  menu?.classList.remove('is-open');
  btn?.setAttribute('aria-expanded','false');
  menu?.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
function initMobileMenu() {
  const btn  = document.getElementById('menuBtn');
  const menu = document.getElementById('mobileMenu');
  btn?.addEventListener('click', () => {
    const open = btn.classList.toggle('is-open');
    menu.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMobileMenu(); });
}

/* ── THEME TOGGLE ────────────────────────── */
function initThemeToggle() {
  const btn  = document.getElementById('themeToggle');
  const meta = document.getElementById('themeColorMeta');
  const saved = localStorage.getItem('ether-theme') || 'dark';
  document.documentElement.dataset.theme = saved;

  btn?.addEventListener('click', () => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const next   = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('ether-theme', next);
    if (meta) meta.content = isDark ? '#f8f6f0' : '#080808';
  });
}

/* ── REVEAL ──────────────────────────────── */
function makeObserver(selector, threshold = .12) {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const reveal = el => {
    const delay = parseFloat(el.dataset.delay || 0);
    setTimeout(() => el.classList.add('is-visible'), delay * 1000);
  };

  // Elements with clip-path/transform-based hiding can report zero intersection
  // ratio in some engines even while in view, so we check actual viewport position
  // directly first (covers above-the-fold elements like the hero), then fall back
  // to IntersectionObserver for everything below the fold.
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      reveal(e.target);
      io.unobserve(e.target);
    });
  }, { threshold });

  elements.forEach(el => {
    const r = el.getBoundingClientRect();
    const inViewport = r.top < window.innerHeight && r.bottom > 0 && r.width > 0;
    if (inViewport) {
      reveal(el);
    } else {
      io.observe(el);
    }
  });
}
function initReveal()       { makeObserver('.reveal-up'); }
function initRevealStagger(){ makeObserver('.reveal-stagger', .1); }
function initClipReveal()   { makeObserver('.clip-reveal', .2); }

/* ── TYPEWRITER ──────────────────────────── */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const words = ['eksperiencë','platforma','sisteme','dyqane online','aplikacione','të ardhmen'];
  let wi = 0, ci = 0, del = false;
  function type() {
    const w = words[wi];
    if (!del) {
      el.textContent = w.slice(0, ++ci);
      if (ci === w.length) { del = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = w.slice(0, --ci);
      if (ci === 0) { del = false; wi = (wi+1) % words.length; setTimeout(type, 300); return; }
    }
    setTimeout(type, del ? 40 : 75);
  }
  type();
}

/* ── ODOMETERS ───────────────────────────── */
function initOdometers() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = parseInt(el.dataset.count), dur = 1800, start = performance.now();
      function step(now) {
        const p = Math.min((now-start)/dur,1), ease = 1-Math.pow(1-p,3);
        el.textContent = Math.floor(ease*target);
        if (p < 1) requestAnimationFrame(step); else el.textContent = target;
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: .5 });
  document.querySelectorAll('.odometer').forEach(el => io.observe(el));
}

/* ── PARTICLES ───────────────────────────── */
function initParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * 1000, y: Math.random() * 800,
    vx: (Math.random()-.5)*.4, vy: (Math.random()-.5)*.4,
    r: Math.random()*1.5+.5
  }));

  (function draw() {
    ctx.clearRect(0,0,W,H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0||p.x > W) p.vx*=-1;
      if (p.y < 0||p.y > H) p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle='rgba(201,245,59,.3)'; ctx.fill();
    });
    for (let i=0; i<particles.length; i++) for (let j=i+1; j<particles.length; j++) {
      const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
      const d=Math.sqrt(dx*dx+dy*dy);
      if (d<110) {
        ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y);
        ctx.strokeStyle=`rgba(201,245,59,${.1*(1-d/110)})`; ctx.lineWidth=.5; ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  })();
}

/* ── TILT 3D ─────────────────────────────── */
function initTilt() {
  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - .5;
      const y = (e.clientY - r.top)  / r.height - .5;
      el.style.transform = `perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.02)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale(1)';
    });
  });
}

/* ── MAGNETIC ────────────────────────────── */
function initMagneticButtons() {
  document.querySelectorAll('.btn--magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX-(r.left+r.width/2), dy = e.clientY-(r.top+r.height/2);
      btn.style.transform = `translate(${dx*.25}px,${dy*.25}px)`;
    });
    btn.addEventListener('mouseleave', () => btn.style.transform = '');
  });
}

/* ── RIPPLE ──────────────────────────────── */
function initRippleButtons() {
  document.querySelectorAll('.btn--ripple').forEach(btn => {
    btn.addEventListener('click', e => {
      const r = btn.getBoundingClientRect();
      const size = Math.max(r.width,r.height)*2;
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-r.left-size/2}px;top:${e.clientY-r.top-size/2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });
}

/* ── TESTIMONIALS ────────────────────────── */
function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const dots  = document.querySelectorAll('.testimonials__dot');
  const prev  = document.getElementById('testimPrev');
  const next  = document.getElementById('testimNext');
  if (!track) return;
  let cur = 0, timer;
  const total = track.children.length;

  const goTo = i => {
    cur = (i+total)%total;
    track.style.transform = `translateX(-${cur*100}%)`;
    dots.forEach((d,idx) => { d.classList.toggle('testimonials__dot--active',idx===cur); d.setAttribute('aria-selected',idx===cur); });
  };
  const autoPlay = () => { timer = setInterval(() => goTo(cur+1), 5000); };
  const stop = () => clearInterval(timer);

  prev?.addEventListener('click', () => { stop(); goTo(cur-1); autoPlay(); });
  next?.addEventListener('click', () => { stop(); goTo(cur+1); autoPlay(); });
  dots.forEach((d,i) => d.addEventListener('click', () => { stop(); goTo(i); autoPlay(); }));

  let tx = 0;
  track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; stop(); }, { passive: true });
  track.addEventListener('touchend',   e => { if (Math.abs(tx-e.changedTouches[0].clientX)>50) goTo(tx>e.changedTouches[0].clientX?cur+1:cur-1); autoPlay(); }, { passive: true });

  autoPlay();
}

/* ── FAQ ─────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-item__question');
    btn.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
      document.querySelectorAll('.faq-item').forEach(o => {
        if (o !== item) { o.classList.remove('is-open'); o.querySelector('.faq-item__question').setAttribute('aria-expanded','false'); }
      });
    });
  });
}

/* ── CONTACT FORM ────────────────────────── */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  if (!form) return;
  const msgArea = document.getElementById('formMessage');
  const charEl  = document.getElementById('charCount');
  const submit  = document.getElementById('formSubmit');
  const success = document.getElementById('formSuccess');

  msgArea?.addEventListener('input', () => {
    const len = msgArea.value.length;
    charEl.textContent = `${len} / 500`;
    charEl.style.color = len > 450 ? 'var(--danger)' : '';
  });

  ['formName','formEmail','formService','formMessage'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('blur', () => validateField(el));
    el.addEventListener('input', () => { if (el.classList.contains('is-error')) validateField(el); });
  });

  function validateField(el) {
    const errEl = document.getElementById('error'+el.id.replace('form',''));
    let err = '';
    if (!el.value.trim()) err = 'Kjo fushë është e detyrueshme.';
    else if (el.type==='email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) err = 'Email i pavlefshëm.';
    else if (el.id==='formMessage' && el.value.trim().length<10) err = 'Minimumi 10 karaktere.';
    if (errEl) errEl.textContent = err;
    el.classList.toggle('is-error', !!err);
    el.classList.toggle('is-valid', !err && !!el.value.trim());
    return !err;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const results = ['formName','formEmail','formService','formMessage'].map(id => {
      const el = document.getElementById(id);
      return el ? validateField(el) : true;
    });
    const valid = results.every(Boolean);
    if (!valid) return;
    submit.classList.add('is-loading');
    setTimeout(() => {
      submit.classList.remove('is-loading');
      form.reset();
      if (charEl) charEl.textContent = '0 / 500';
      success.classList.add('is-visible');
      launchConfetti();
      document.querySelectorAll('.contact-form__input').forEach(i => i.classList.remove('is-valid','is-error'));
      setTimeout(() => success.classList.remove('is-visible'), 7000);
    }, 1800);
  });
}

/* ── CONFETTI ────────────────────────────── */
function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  canvas.style.display = 'block';
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const cols = ['#c9f53b','#7c6af7','#3b82f6','#f59e0b','#ef4444','#22c55e'];
  const pieces = Array.from({length:120}, () => ({
    x:Math.random()*canvas.width, y:-10-Math.random()*100,
    r:Math.random()*6+3, d:Math.random()*4+2,
    col:cols[Math.floor(Math.random()*cols.length)],
    vx:(Math.random()-.5)*4, angle:Math.random()*Math.PI*2, spin:(Math.random()-.5)*.3
  }));
  let frame = 0;
  (function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p => {
      p.y+=p.d; p.x+=p.vx; p.angle+=p.spin;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.angle);
      ctx.fillStyle=p.col; ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*1.6); ctx.restore();
    });
    if (++frame<220) requestAnimationFrame(draw);
    else { ctx.clearRect(0,0,canvas.width,canvas.height); canvas.style.display='none'; }
  })();
}

/* ── CALCULATOR ──────────────────────────── */
function initCalculator() {
  const amountEl    = document.getElementById('calcAmount');
  const breakdownEl = document.getElementById('calcBreakdown');
  if (!amountEl) return;

  const state = { type:150, design:0, extras:new Set(), support:0 };
  const labels = { type:'Landing Page', design:'Template bazë', support:'Pa support' };

  function animNum(el, from, to, dur=400) {
    const s = performance.now();
    (function step(now) {
      const p = Math.min((now-s)/dur,1);
      el.textContent = Math.round(from+(to-from)*(1-Math.pow(1-p,3)));
      if (p<1) requestAnimationFrame(step);
    })(s);
  }

  function recalc() {
    let total = state.type+state.design+state.support;
    state.extras.forEach(btn => total += parseInt(btn.dataset.value));
    animNum(amountEl, parseInt(amountEl.textContent)||0, total);
    breakdownEl.innerHTML = '';
    const items = [
      {label:labels.type,val:state.type},
      ...(state.design>0?[{label:labels.design,val:state.design}]:[]),
      ...Array.from(state.extras).map(btn=>({label:btn.dataset.label,val:parseInt(btn.dataset.value)})),
      ...(state.support>0?[{label:labels.support,val:state.support}]:[])
    ];
    items.forEach(item => {
      const row = document.createElement('div');
      row.className='calc-breakdown-item';
      row.innerHTML=`<span>${item.label}</span><strong>€${item.val}</strong>`;
      breakdownEl.appendChild(row);
    });
    const total_row = document.createElement('div');
    total_row.className='calc-breakdown-item'; total_row.style.borderTop='1px solid var(--border)'; total_row.style.paddingTop='6px'; total_row.style.marginTop='4px';
    total_row.innerHTML=`<strong>Total</strong><strong style="color:var(--accent)">€${total}</strong>`;
    breakdownEl.appendChild(total_row);
  }

  document.querySelectorAll('.calc-btn:not(.calc-toggle)').forEach(btn => {
    btn.addEventListener('click', () => {
      const g = btn.dataset.group;
      document.querySelectorAll(`.calc-btn:not(.calc-toggle)[data-group="${g}"]`).forEach(b=>{b.classList.remove('calc-btn--active');b.setAttribute('aria-checked','false');});
      btn.classList.add('calc-btn--active'); btn.setAttribute('aria-checked','true');
      state[g]=parseInt(btn.dataset.value); labels[g]=btn.dataset.label; recalc();
    });
  });

  document.querySelectorAll('.calc-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const sel = btn.classList.toggle('is-selected');
      btn.setAttribute('aria-pressed',sel);
      sel ? state.extras.add(btn) : state.extras.delete(btn);
      recalc();
    });
  });

  recalc();
}

/* ── TOOLTIPS ────────────────────────────── */
function initTooltips() {
  const tip = document.getElementById('tooltip');
  if (!tip) return;
  document.querySelectorAll('[data-tooltip]').forEach(el => {
    el.addEventListener('mouseenter', () => { tip.textContent=el.dataset.tooltip; tip.classList.add('is-visible'); });
    el.addEventListener('mousemove', e => { tip.style.left=e.clientX+'px'; tip.style.top=(e.clientY-44)+'px'; });
    el.addEventListener('mouseleave', () => tip.classList.remove('is-visible'));
    el.addEventListener('focus', () => { tip.textContent=el.dataset.tooltip; tip.classList.add('is-visible'); });
    el.addEventListener('blur',  () => tip.classList.remove('is-visible'));
  });
}

/* ── COOKIE BANNER ───────────────────────── */
function initCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  if (!banner||localStorage.getItem('ether-cookies')) return;
  setTimeout(() => banner.classList.add('is-visible'), 2500);
  document.getElementById('cookieAccept')?.addEventListener('click', () => { localStorage.setItem('ether-cookies','accepted'); banner.classList.remove('is-visible'); });
  document.getElementById('cookieDecline')?.addEventListener('click', () => { localStorage.setItem('ether-cookies','declined'); banner.classList.remove('is-visible'); });
}

/* ── NEWSLETTER ──────────────────────────── */
function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const inp = document.getElementById('newsletterEmail');
    if (!inp.value||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value)) { inp.style.borderColor='var(--danger)'; return; }
    const btn = form.querySelector('.newsletter__btn');
    btn.textContent='✓ U abonuat!'; btn.style.background='var(--success)';
    inp.value=''; inp.style.borderColor='';
    setTimeout(() => { btn.textContent='Abonohu'; btn.style.background=''; }, 4000);
  });
}

/* ── BACK TO TOP ─────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('is-visible', window.scrollY>500), { passive:true });
  btn.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
}

/* ── WHATSAPP ────────────────────────────── */
function initWhatsApp() {
  const fab = document.getElementById('whatsappFab');
  if (fab) setTimeout(() => fab.classList.add('is-visible'), 3500);
}

/* ── SECTION PROGRESS DOTS ───────────────── */
function initSectionProgress() {
  const dots = document.querySelectorAll('.section-progress__dot');
  const sections = ['hero','services','work','about','pricing','contact'];

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      document.getElementById(dot.dataset.target)?.scrollIntoView({ behavior:'smooth' });
    });
  });

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const idx = sections.indexOf(e.target.id);
        if (idx>=0) dots.forEach((d,i) => d.classList.toggle('section-progress__dot--active', i===idx));
      }
    });
  }, { threshold:.4 });

  sections.forEach(id => { const s=document.getElementById(id); if(s) io.observe(s); });
}

/* ── WORK FILTER ─────────────────────────── */
function initWorkFilter() {
  const filters = document.querySelectorAll('.work__filter');
  const items   = document.querySelectorAll('.work-item');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('work__filter--active'));
      btn.classList.add('work__filter--active');
      const filter = btn.dataset.filter;

      items.forEach(item => {
        const cat = item.dataset.category;
        const show = filter==='all' || cat===filter;
        if (show) {
          item.classList.remove('is-hidden');
          item.classList.add('is-filtering');
          setTimeout(() => item.classList.remove('is-filtering'), 400);
        } else {
          item.classList.add('is-hidden');
        }
      });
    });
  });
}

/* ── STACK SHOWCASE ──────────────────────── */
function initStackShowcase() {
  const items   = document.querySelectorAll('.stack__item');
  const preview = document.getElementById('stackPreviewInner');
  if (!preview) return;

  const techProjects = {
    html:    ['Priska Electronics','Mobileri Priska','Ether Studio','AMAL Travel'],
    css:     ['Ether Studio v4','Mobileri Priska','NutriTrack UI','AMAL Travel'],
    js:      ['Xing PWA','Priska Electronics','Ether Studio','AMAL Travel'],
    react:   ['NutriTrack Platform','AMAL Travel','Dashboard Admin'],
    next:    ['NutriTrack Platform','Admin Panel Pro','Dashboard Pro'],
    node:    ['NutriTrack API','Auth Service','Webhook Handler'],
    supabase:['NutriTrack Platform','Admin Panel Pro','Auth Hub'],
    vercel:  ['Priska Electronics','AMAL Travel','NutriTrack','Ether Studio'],
    git:     ['Çdo projekt'],
    figma:   ['Ether Studio Design','NutriTrack UI','Priska Mockups'],
    ts:      ['NutriTrack Platform','Dashboard Pro','API Layer'],
    pg:      ['NutriTrack DB','Admin Panel DB','User Analytics']
  };

  items.forEach(btn => {
    btn.addEventListener('click', () => {
      items.forEach(b => { b.classList.remove('stack__item--active'); b.setAttribute('aria-pressed','false'); });
      btn.classList.add('stack__item--active');
      btn.setAttribute('aria-pressed','true');
      const tech = btn.dataset.tech;
      const projects = techProjects[tech] || [];
      preview.innerHTML = `
        <span class="stack__preview-label">Projekte me ${btn.textContent}</span>
        <div class="stack__preview-items">${projects.map(p=>`<span>${p}</span>`).join('')}</div>
      `;
    });
  });
}

/* ── COPY BUTTONS ────────────────────────── */
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.copy;
      navigator.clipboard?.writeText(text).then(() => {
        const hint = btn.querySelector('.contact__copy-hint, .mobile-menu__copy-hint');
        if (hint) { hint.textContent='copiato!'; hint.classList.add('is-copied'); setTimeout(() => { hint.textContent='kopjo'; hint.classList.remove('is-copied'); }, 2500); }
      }).catch(() => {});
    });
  });
}

/* ── LIVE STATS ──────────────────────────── */
function initLiveStats() {
  const visitors  = document.getElementById('statVisitors');
  const projects  = document.getElementById('statProjects');
  const commits   = document.getElementById('statCommits');

  function randomBetween(a,b) { return Math.floor(Math.random()*(b-a+1))+a; }

  let v = randomBetween(8,24), p = randomBetween(2,5), c = randomBetween(4,12);

  function update() {
    if (visitors) visitors.textContent = v + ' aktiv';
    if (projects) projects.textContent = p + ' projekte';
    if (commits)  commits.textContent  = c + ' commits';
  }

  update();

  setInterval(() => {
    v += randomBetween(-2,3); v = Math.max(5,Math.min(40,v));
    if (Math.random()>.8) p += randomBetween(0,1);
    if (Math.random()>.5) c += randomBetween(0,2);
    update();
  }, 8000);
}

/* ── PARALLAX ────────────────────────────── */
function initParallax(reduced) {
  if (reduced) return;
  const orbs = document.querySelectorAll('.hero__orb');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    requestAnimationFrame(() => {
      const sy = window.scrollY;
      orbs.forEach((orb, i) => {
        const speed = .1 + i * .05;
        orb.style.transform = `translateY(${sy * speed}px)`;
      });
      ticking = false;
    });
    ticking = true;
  }, { passive:true });
}

/* ── TEXT SCRAMBLE ───────────────────────── */
function initTextScramble() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const original = el.textContent;
      let frame = 0;
      const total = 20;
      (function animate() {
        if (frame >= total) { el.textContent = original; return; }
        el.textContent = original.split('').map((c,i) => {
          if (c === ' ') return ' ';
          if (i < (frame/total)*original.length) return c;
          return chars[Math.floor(Math.random()*chars.length)];
        }).join('');
        frame++;
        setTimeout(animate, 40);
      })();
      io.unobserve(el);
    });
  }, { threshold:.8 });

  document.querySelectorAll('.section-title').forEach(el => io.observe(el));
}

/* ── KEYBOARD NAV ────────────────────────── */
function initKeyboardNav() {
  // Tab trap in mobile menu
  const menu = document.getElementById('mobileMenu');
  if (!menu) return;
  menu.addEventListener('keydown', e => {
    if (!menu.classList.contains('is-open')) return;
    if (e.key === 'Escape') { closeMobileMenu(); document.getElementById('menuBtn')?.focus(); }
  });

  // Arrow keys for testimonials
  const slider = document.querySelector('.testimonials__slider');
  if (slider) {
    slider.addEventListener('keydown', e => {
      if (e.key==='ArrowLeft')  document.getElementById('testimPrev')?.click();
      if (e.key==='ArrowRight') document.getElementById('testimNext')?.click();
    });
    slider.setAttribute('tabindex','0');
  }

  // Arrow keys for filters
  const filterGroup = document.querySelector('.work__filters');
  if (filterGroup) {
    filterGroup.addEventListener('keydown', e => {
      const btns = [...filterGroup.querySelectorAll('.work__filter')];
      const cur = btns.indexOf(document.activeElement);
      if (e.key==='ArrowRight'&&cur<btns.length-1) { btns[cur+1].focus(); btns[cur+1].click(); }
      if (e.key==='ArrowLeft'&&cur>0) { btns[cur-1].focus(); btns[cur-1].click(); }
    });
  }
}

/* ============================================
   ETHER STUDIO v6 — Premium JS Additions
   ============================================ */

/* ── INERTIA SCROLL ──────────────────────── */
function initInertiaScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if ('ontouchstart' in window) return; // skip mobile

  let current = 0, target = 0, ease = 0.1;
  const lerp = (a, b, t) => a + (b - a) * t;

  function smoothScroll() {
    target = window.scrollY;
    current = lerp(current, target, ease);
    const delta = Math.abs(target - current);
    // Apply subtle visual inertia to hero elements only
    const hero = document.querySelector('.hero__split');
    if (hero) {
      const heroBottom = hero.offsetTop + hero.offsetHeight;
      if (window.scrollY < heroBottom) {
        const offset = (current - target) * 0.3;
        hero.style.transform = `translateY(${offset}px)`;
      }

    }
    requestAnimationFrame(smoothScroll);
  }
  smoothScroll();
}

/* ── HORIZONTAL SCROLL ───────────────────── */
function initHorizontalScroll() {
  const wrap = document.querySelector('.h-scroll__track-wrap');
  if (!wrap) return;

  // Drag to scroll
  let isDown = false, startX = 0, scrollLeft = 0;

  wrap.addEventListener('mousedown', e => {
    isDown = true;
    wrap.classList.add('is-grabbing');
    startX = e.pageX - wrap.offsetLeft;
    scrollLeft = wrap.scrollLeft;
  });
  wrap.addEventListener('mouseleave', () => { isDown = false; wrap.classList.remove('is-grabbing'); });
  wrap.addEventListener('mouseup',    () => { isDown = false; wrap.classList.remove('is-grabbing'); });
  wrap.addEventListener('mousemove',  e => {
    if (!isDown) return;
    e.preventDefault();
    const x    = e.pageX - wrap.offsetLeft;
    const walk = (x - startX) * 1.5;
    wrap.scrollLeft = scrollLeft - walk;
  });

  // Scroll wheel horizontal
  wrap.addEventListener('wheel', e => {
    e.preventDefault();
    wrap.scrollLeft += e.deltaY * 1.2;
  }, { passive: false });
}

/* ── BEFORE / AFTER SLIDER ───────────────── */
function initBeforeAfterSlider() {
  const slider = document.querySelector('.ba-slider');
  if (!slider) return;

  const after  = slider.querySelector('.ba-slider__after');
  const handle = slider.querySelector('.ba-slider__handle');
  let dragging = false;

  const setPos = pct => {
    const clamped = Math.max(5, Math.min(95, pct));
    after.style.clipPath  = `inset(0 ${100 - clamped}% 0 0)`;
    handle.style.left     = clamped + '%';
  };

  const getPercent = e => {
    const r   = slider.getBoundingClientRect();
    const x   = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    return (x / r.width) * 100;
  };

  handle.addEventListener('mousedown',  () => dragging = true);
  handle.addEventListener('touchstart', () => dragging = true, { passive: true });
  window.addEventListener('mouseup',    () => dragging = false);
  window.addEventListener('touchend',   () => dragging = false);
  window.addEventListener('mousemove',  e => { if (dragging) setPos(getPercent(e)); });
  window.addEventListener('touchmove',  e => { if (dragging) setPos(getPercent(e)); }, { passive: true });

  slider.addEventListener('click', e => setPos(getPercent(e)));
  setPos(50);
}

/* ── SVG PATH DRAW ───────────────────────── */
function initSVGPathDraw() {
  const sections = document.querySelectorAll('.svg-path-section');
  if (!sections.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelector('.svg-draw')?.classList.add('is-drawing');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => io.observe(s));
}

/* ── HOVER PREVIEWS ──────────────────────── */
function initHoverPreviews() {
  const previewData = {
    'Priska Electronics': { color: 'blue',   url: 'priska-electronics.vercel.app' },
    'Mobileri Priska':    { color: 'amber',  url: 'mobileripriska.al' },
    'NutriTrack Platform':{ color: 'green',  url: 'nutritrack.vercel.app' },
    'AMAL Travel':        { color: 'violet', url: 'amaltravel.vercel.app' }
  };

  // Create global preview element
  const preview = document.createElement('div');
  preview.className = 'work-item__hover-preview';
  preview.innerHTML = `
    <div class="work-item__hover-preview-img h-scroll__card-img"></div>
    <div class="work-item__hover-preview-body">
      <div class="work-item__hover-preview-title"></div>
      <div class="work-item__hover-preview-url"></div>
    </div>`;
  document.body.appendChild(preview);

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  document.querySelectorAll('.work-item').forEach(item => {
    const title = item.querySelector('.work-item__title')?.textContent;
    const data  = previewData[title];
    if (!data) return;

    item.addEventListener('mouseenter', () => {
      const img = preview.querySelector('.work-item__hover-preview-img');
      img.className = `work-item__hover-preview-img h-scroll__card-img h-scroll__card-img--${data.color}`;
      preview.querySelector('.work-item__hover-preview-title').textContent = title;
      preview.querySelector('.work-item__hover-preview-url').textContent   = data.url;
      preview.classList.add('is-visible');
    });

    item.addEventListener('mouseleave', () => preview.classList.remove('is-visible'));

    item.addEventListener('mousemove', () => {
      const vw = window.innerWidth;
      const left = mx + 24 + 240 > vw ? mx - 260 : mx + 24;
      preview.style.left = left + 'px';
      preview.style.top  = (my - 80) + 'px';
    });
  });
}

/* ── AWARDS (init) ───────────────────────── */
function initAwardsSection() {
  // Cards animate in with stagger — handled by reveal-stagger
  // Hover conic glow — pure CSS
}

/* ── PRICING SLIDER ──────────────────────── */
function initPricingSlider() {
  const slider = document.getElementById('priceSlider');
  const display = document.getElementById('priceDisplay');
  const fill    = document.getElementById('priceTrackFill');
  if (!slider) return;

  const tiers = [
    { min: 0,    max: 24,  price: 149,  label: 'Starter',      features: ['Faqe 1–5 seksione','Design responsive','SEO bazik','Formular kontakti','Deploy falas'] },
    { min: 25,   max: 49,  price: 249,  label: 'Standard',     features: ['Faqe e plotë','SEO avancuar','Animacione bazike','Bilinguale SQ/EN','Deploy + domain'] },
    { min: 50,   max: 74,  price: 449,  label: 'Professional', features: ['Gjithçka nga Standard','CMS / Admin panel','PWA support','1 muaj support','Analytics'] },
    { min: 75,   max: 89,  price: 599,  label: 'E-Commerce',   features: ['Gjithçka nga Pro','Dyqan online i plotë','Integrime pagesash','2 muaj support','Performance audit'] },
    { min: 90,   max: 100, price: 999,  label: 'Enterprise',   features: ['Platformë e plotë','SaaS & Multi-role','3 muaj support','SLA i garantuar','Training ekipi'] }
  ];

  function update() {
    const val   = parseInt(slider.value);
    const tier  = tiers.find(t => val >= t.min && val <= t.max) || tiers[0];
    const pct   = val + '%';

    if (display) display.textContent = tier.price;
    if (fill)    fill.style.width    = pct;

    const labelEl    = document.getElementById('priceTierLabel');
    const featuresEl = document.getElementById('priceFeatures');
    if (labelEl)    labelEl.textContent  = tier.label;
    if (featuresEl) featuresEl.innerHTML = tier.features
      .map(f => `<div class="price-range__feature">
        <div class="price-range__feature-name">
          <div class="price-range__feature-check price-range__feature-check--on">✓</div>
          <span>${f}</span>
        </div>
      </div>`).join('');
  }

  slider.addEventListener('input', update);
  update();
}

/* ── PROCESS V2 (interactive accordion) ─── */
function initProcessV2() {
  document.querySelectorAll('.process-v2__step').forEach((step, i) => {
    const header = step.querySelector('.process-v2__step-header');
    if (!header) return;
    if (i === 0) step.classList.add('is-open'); // open first by default

    header.addEventListener('click', () => {
      const open = step.classList.toggle('is-open');
      // close others
      document.querySelectorAll('.process-v2__step').forEach(s => {
        if (s !== step) s.classList.remove('is-open');
      });
    });
  });
}

/* ── SOUND TOGGLE ────────────────────────── */
function initSoundToggle() {
  const btn = document.getElementById('soundToggle');
  if (!btn) return;
  let on = false;

  // Create audio context lazily
  let ctx, gainNode;
  function getCtx() {
    if (!ctx) {
      ctx      = new (window.AudioContext || window.webkitAudioContext)();
      gainNode = ctx.createGain();
      gainNode.gain.value = 0.06;
      gainNode.connect(ctx.destination);
    }
    return ctx;
  }

  function playClick() {
    if (!on) return;
    try {
      const c  = getCtx();
      const o  = c.createOscillator();
      o.connect(gainNode);
      o.type      = 'sine';
      o.frequency.setValueAtTime(520, c.currentTime);
      o.frequency.exponentialRampToValueAtTime(380, c.currentTime + 0.08);
      o.start(c.currentTime);
      o.stop(c.currentTime + 0.08);
    } catch(e) {}
  }

  function playHover() {
    if (!on) return;
    try {
      const c = getCtx();
      const o = c.createOscillator();
      o.connect(gainNode);
      o.type = 'sine';
      o.frequency.setValueAtTime(660, c.currentTime);
      o.frequency.exponentialRampToValueAtTime(640, c.currentTime + 0.04);
      o.start(c.currentTime);
      o.stop(c.currentTime + 0.04);
    } catch(e) {}
  }

  btn.addEventListener('click', () => {
    on = !on;
    btn.classList.toggle('is-on', on);
    if (on) { try { getCtx().resume(); playClick(); } catch(e) {} }
  });

  // Attach sounds globally
  document.addEventListener('click', e => {
    if (e.target.closest('.btn')) playClick();
  });
  document.querySelectorAll('.btn,.nav__link,.faq-item__question').forEach(el => {
    el.addEventListener('mouseenter', playHover);
  });
}

/* ── LIVE CHAT ───────────────────────────── */
function initLiveChat() {
  const bubble = document.getElementById('liveChat');
  const panel  = document.getElementById('chatPanel');
  const close  = document.getElementById('chatClose');
  const input  = document.getElementById('chatInput');
  const send   = document.getElementById('chatSend');
  const msgs   = document.getElementById('chatMessages');
  if (!bubble || !panel) return;

  const botReplies = [
    'Faleminderit që na kontaktuat! Si mund t\'ju ndihmojmë?',
    'Për projekte urgjente mund të na shkruani edhe në WhatsApp.',
    'Zakonisht i kthejmë përgjigje brenda 2 orëve.',
    'Mund të na tregoni më shumë për projektin tuaj?',
    'Me kënaqësi! Do t\'ju dërgojmë një propozim të detajuar.'
  ];
  let replyIdx = 0;

  bubble.addEventListener('click', () => {
    panel.classList.toggle('is-open');
    if (panel.classList.contains('is-open')) input?.focus();
  });

  close?.addEventListener('click', () => panel.classList.remove('is-open'));

  function addMsg(text, type) {
    if (!msgs) return;
    const m = document.createElement('div');
    m.className = `chat-msg chat-msg--${type}`;
    m.textContent = text;
    msgs.appendChild(m);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function sendMsg() {
    const text = input?.value.trim();
    if (!text) return;
    addMsg(text, 'user');
    input.value = '';
    setTimeout(() => addMsg(botReplies[replyIdx++ % botReplies.length], 'bot'), 900);
  }

  send?.addEventListener('click', sendMsg);
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') sendMsg(); });

  // Show panel after 6s — desktop only (chat widget is hidden on mobile via CSS
  // to avoid covering content on small screens)
  const isSmallScreen = window.matchMedia('(max-width: 860px)').matches;
  if (!isSmallScreen) {
    setTimeout(() => {
      if (!localStorage.getItem('chat-shown')) {
        panel.classList.add('is-open');
        localStorage.setItem('chat-shown', '1');
        setTimeout(() => panel.classList.remove('is-open'), 8000);
      }
    }, 6000);
  }
}

/* ── LANGUAGE TOGGLE ─────────────────────── */
function initLanguageToggle() {
  const btns = document.querySelectorAll('.lang-btn');
  if (!btns.length) return;
  let currentLang = localStorage.getItem('ether-lang') || 'sq';

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem('ether-lang', lang);
    btns.forEach(b => b.classList.toggle('lang-btn--active', b.dataset.lang === lang));

    document.querySelectorAll('[data-sq],[data-en]').forEach(el => {
      const text = el.dataset[lang];
      if (text) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = text;
        else el.textContent = text;
      }
    });

    // Toggle lang sections
    document.querySelectorAll('[data-lang]').forEach(el => {
      el.classList.toggle('is-hidden', el.dataset.lang !== lang);
    });
  }

  btns.forEach(btn => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));
  applyLang(currentLang);
}

/* ── PARTICLE BURST on input focus ──────── */
function initParticleBurst() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.contact-form__input').forEach(input => {
    input.addEventListener('focus', () => {
      const wrap = input.closest('.contact-form__input-wrap');
      if (!wrap) return;
      for (let i = 0; i < 8; i++) {
        const p = document.createElement('div');
        p.className = 'input-particle';
        const size = Math.random() * 4 + 2;
        const angle = (i / 8) * Math.PI * 2;
        const dist  = 30 + Math.random() * 20;
        p.style.cssText = `width:${size}px;height:${size}px;left:50%;top:0;opacity:1;transition:transform .5s ease,opacity .5s ease;transform:translate(-50%,-50%)`;
        wrap.appendChild(p);
        requestAnimationFrame(() => {
          p.style.transform = `translate(calc(-50% + ${Math.cos(angle)*dist}px),calc(-50% + ${Math.sin(angle)*dist-20}px))`;
          p.style.opacity   = '0';
        });
        setTimeout(() => p.remove(), 550);
      }
    });
  });
}

/* ── LIQUID MORPH BUTTONS ────────────────── */
function initLiquidButtons() {
  document.querySelectorAll('.btn--primary').forEach(btn => {
    btn.classList.add('btn--liquid');
  });
}

/* ── MEDIA BAR (animate logos) ───────────── */
function initMediaBar() {
  const logos = document.querySelectorAll('.media-bar__logo');
  if (!logos.length) return;
  logos.forEach((logo, i) => {
    setTimeout(() => {
      logo.style.transition = 'opacity .6s, color .3s';
      logo.style.opacity    = '.5';
    }, i * 120);
  });
}
