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
let typewriterState = null;
let refreshCalculatorLabels = null;
let refreshStackPreviewLabel = null;

function getTypewriterWords() {
  return [1,2,3,4,5,6].map(n => t(`typewriter.word${n}`));
}

function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  let wi = 0, ci = 0, del = false;
  let words = getTypewriterWords();
  let stopped = false;

  function type() {
    if (stopped) return;
    const w = words[wi % words.length];
    if (!del) {
      el.textContent = w.slice(0, ++ci);
      if (ci === w.length) { del = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = w.slice(0, --ci);
      if (ci === 0) { del = false; wi = (wi+1) % words.length; setTimeout(type, 300); return; }
    }
    setTimeout(type, del ? 40 : 75);
  }

  typewriterState = {
    restart() {
      stopped = true;
      words = getTypewriterWords();
      wi = 0; ci = 0; del = false;
      stopped = false;
      el.textContent = '';
      type();
    }
  };

  type();
}

function refreshTypewriterWords() {
  if (typewriterState) typewriterState.restart();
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
    if (!el.value.trim()) err = t('form.required');
    else if (el.type==='email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)) err = t('form.invalidEmail');
    else if (el.id==='formMessage' && el.value.trim().length<10) err = t('form.minChars');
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

  // Fixed identifiers (data-label, used for Set uniqueness) mapped to their
  // translation keys, so the displayed text updates with the language toggle
  // while the underlying identifiers stay stable.
  const LABEL_KEY = {
    'Landing Page':'calc.opt1', 'Faqe Korporatë':'calc.opt2', 'E-Commerce':'calc.opt3', 'Platformë/SaaS':'calc.opt4',
    'Template bazë':'calc.opt5', 'Design custom':'calc.opt6', 'Design premium':'calc.opt7',
    'Bilinguale':'calc.opt8', 'CMS/Admin':'calc.opt9', 'PWA':'calc.opt10', 'SEO avancuar':'calc.opt11',
    'Pa support':'calc.opt12', '1 muaj':'calc.opt13', '3 muaj':'calc.opt14'
  };
  function labelFor(dataLabel) {
    const key = LABEL_KEY[dataLabel];
    return key ? t(key) : dataLabel;
  }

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
      {label:labelFor(labels.type),val:state.type},
      ...(state.design>0?[{label:labelFor(labels.design),val:state.design}]:[]),
      ...Array.from(state.extras).map(btn=>({label:labelFor(btn.dataset.label),val:parseInt(btn.dataset.value)})),
      ...(state.support>0?[{label:labelFor(labels.support),val:state.support}]:[])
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
  refreshCalculatorLabels = recalc;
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
    btn.textContent=t('newsletter.subscribed'); btn.style.background='var(--success)';
    inp.value=''; inp.style.borderColor='';
    setTimeout(() => { btn.textContent=t('newsletter.btn'); btn.style.background=''; }, 4000);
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
    git:     [null], // resolved to t('stack.everyProject') at render time
    figma:   ['Ether Studio Design','NutriTrack UI','Priska Mockups'],
    ts:      ['NutriTrack Platform','Dashboard Pro','API Layer'],
    pg:      ['NutriTrack DB','Admin Panel DB','User Analytics']
  };

  let activeTech = 'html';

  function render() {
    const btn = document.querySelector(`.stack__item[data-tech="${activeTech}"]`);
    if (!btn) return;
    const projects = (techProjects[activeTech] || []).map(p => p === null ? t('stack.everyProject') : p);
    preview.innerHTML = `
      <span class="stack__preview-label">${t('stack.previewPrefix')} ${btn.textContent}</span>
      <div class="stack__preview-items">${projects.map(p=>`<span>${p}</span>`).join('')}</div>
    `;
  }

  items.forEach(btn => {
    btn.addEventListener('click', () => {
      items.forEach(b => { b.classList.remove('stack__item--active'); b.setAttribute('aria-pressed','false'); });
      btn.classList.add('stack__item--active');
      btn.setAttribute('aria-pressed','true');
      activeTech = btn.dataset.tech;
      render();
    });
  });

  render();
  refreshStackPreviewLabel = render;
}

/* ── COPY BUTTONS ────────────────────────── */
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.copy;
      navigator.clipboard?.writeText(text).then(() => {
        const hint = btn.querySelector('.contact__copy-hint, .mobile-menu__copy-hint');
        if (hint) { hint.textContent=t('contact.copied'); hint.classList.add('is-copied'); setTimeout(() => { hint.textContent=t('contact.copyHint'); hint.classList.remove('is-copied'); }, 2500); }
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

  function getBotReplies() {
    return [1,2,3,4,5].map(n => t(`chat.reply${n}`));
  }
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
    setTimeout(() => { const replies = getBotReplies(); addMsg(replies[replyIdx++ % replies.length], 'bot'); }, 900);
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

const I18N = {
  sq: {
    "chat.bubbleText": "Na shkruani — përgjigjemi brenda 2 orëve",
    "chat.online": "Online tani",
    "chat.greeting": "Mirëdita! Si mund t'ju ndihmojmë sot?",
    "cookie.title": "Cookies",
    "cookie.text": "Përdorim cookies për të përmirësuar përvojën tuaj. Duke vazhduar, pranoni",
    "cookie.policyLink": "politikën tonë",
    "cookie.accept": "Pranoj",
    "cookie.decline": "Jo faleminderit",
    "nav.services": "Shërbimet",
    "nav.work": "Projektet",
    "nav.about": "Rreth nesh",
    "nav.pricing": "Çmimet",
    "nav.blog": "Blog",
    "nav.available": "Pranojmë projekte",
    "nav.startProject": "Fillo Projektin",
    "nav.contact": "Kontakt",
    "hero.eyebrow": "Studio disponibël — Pranojmë projekte të reja",
    "hero.line1": "Ne ndërtojmë",
    "hero.line2": "dixhitale",
    "hero.sub": "Nga faqet web të shpejta deri tek sistemet komplekse — çdo piksel dhe çdo linjë kodi me qëllim.",
    "hero.cta1": "Shiko Projektet",
    "hero.cta2": "Kalkulo çmimin",
    "hero.stat1": "Projekte",
    "hero.stat2": "Vite",
    "hero.stat3": "% Kënaqur",
    "trusted.label": "Besuar nga",
    "media.label": "Featured in",
    "stats.visitors": "Vizitorë aktiv sot",
    "stats.projects": "Projekte të nisura këtë muaj",
    "stats.commits": "Commit-e sot",
    "stats.responseLabel": "Koha mesatare e përgjigjes",
    "stats.responseVal": "2 orë",
    "hscroll.label": "/ Projektet — Scroll →",
    "work.title": "Punë e zgjedhur",
    "hscroll.desc1": "Faqe dyqani bilinguiste me katalog, filtra dhe integrim WhatsApp.",
    "hscroll.desc2": "Faqe luksike me animacione scroll cinematike dhe dizajn dark.",
    "hscroll.desc3": "Platformë dietologjike me auth multi-rol, charts dhe chat real-time.",
    "hscroll.desc4": "Agjenci udhëtimesh me AI chat, harta Leaflet.js dhe dark/light mode.",
    "hscroll.desc5": "Aplikacion lojë kartash me gjurmim rezultatesh, instalueshëm si app native.",
    "hscroll.desc6": "Panel administrimi me role-based auth, analytics dhe menaxhim përmbajtjeje.",
    "hscroll.hint": "Drag ose scroll për të parë më shumë",
    "services.label": "/ 01 — Shërbimet",
    "services.title": "Çfarë ndërtojmë",
    "services.card1.title": "Faqe Web Profesionale",
    "services.card1.desc": "Faqe moderne, të shpejta dhe responsive — ndërtuara me HTML/CSS/JS ose framework-e moderne. SEO-optimized nga baza.",
    "services.card2.title": "Sisteme & Platforma",
    "services.card2.desc": "Platforma të personalizuara për menaxhimin e biznesit, regjistrime, dashboards dhe automatizime — scalable dhe të qëndrueshme.",
    "services.card3.title": "E-Commerce",
    "services.card3.desc": "Dyqane online me UX të optimizuar për konvertim, integrimin e pagesave dhe menaxhimin e inventarit në kohë reale.",
    "services.card4.title": "PWA & Aplikacione",
    "services.card4.desc": "Aplikacione web progresive që funksionojnë offline, instalohen si app native dhe ofrojnë performance maksimale.",
    "work.label": "/ 02 — Projektet",
    "work.title2": "Punë e zgjedhur",
    "work.filterAll": "Të gjitha",
    "work.item1.desc": "Faqe dyqani profesionale dygjuhësh (SQ/EN) për elektronikë dhe pajisje shtëpiake.",
    "work.viewLink": "Shiko",
    "work.item2.desc": "Faqe web me estetikë luksike, animacione scroll cinematike dhe arkitekturë BEM.",
    "work.item3.desc": "Platformë full-stack për menaxhimin e pacientëve dietologjikë me autentifikim multi-rol.",
    "work.item4.desc": "Agjenci udhëtimesh bilinguiste me AI chat, harta interactive Leaflet.js dhe dark/light mode.",
    "case.label": "/ Case Study",
    "case.title": "Priska Electronics — Nga zero tek live",
    "case.problemLabel": "Sfida",
    "case.problemText": "Kompania kishte vetëm një numër WhatsApp. Pa faqe web, pa prezencë online, dhe klientët nuk e gjenin online fare.",
    "case.metric1": "Vizitorë/muaj",
    "case.metric2": "Online sales",
    "case.metric3": "Google rank",
    "case.solutionLabel": "Rezultati — 30 ditë",
    "case.solutionText": "Faqe dygjuhëshe me katalog produktesh, filtra dhe integrim WhatsApp. Mobile-first, PWA, SEO bazik.",
    "case.metric4": "Vizitorë/muaj",
    "case.metric5": "Kërkesa produktesh",
    "case.metric6": "Google \"elektronikë durrës\"",
    "case.before": "Para",
    "case.after": "Pas",
    "case.step1": "Discovery",
    "case.step1d": "3 ditë — Analiza e tregut",
    "case.step2": "Design",
    "case.step2d": "5 ditë — Wireframes, prototip",
    "case.step3": "Dev",
    "case.step3d": "8 ditë — Kod i pastër, PWA",
    "case.step4": "Launch",
    "case.step4d": "2 ditë — Deploy, training",
    "about.label": "/ 03 — Rreth nesh",
    "about.titlePre": "Studio e ndërtuar mbi",
    "about.titleEm": "kualitet",
    "about.text": "Ether Studio është një studio e specializuar web që kombinon dizajnin e rafinuar me inxhinierinë e pastër. Ndërtojmë produkte dixhitale që funksionojnë, duken mirë dhe e bëjnë biznesin tuaj të rritet.",
    "about.val1t": "Cilësi pa kompromis",
    "about.val1d": "Kodi i pastër, i dokumentuar dhe i testuar.",
    "about.val2t": "Transparencë totale",
    "about.val2d": "Ju dini çdo hap të procesit, gjithmonë.",
    "about.val3t": "Afate të respektuara",
    "about.val3d": "Ne dorëzojmë në kohë — çdo herë.",
    "about.role": "Web & Systems Studio — Shqipëri",
    "about.statProjects": "Projekte",
    "about.statYears": "Vite",
    "about.statActive": "Aktiv",
    "timeline.label": "/ Historia jonë",
    "timeline.t1": "Fillimi",
    "timeline.d1": "Projektet e para — faqe të vogla për biznese lokale.",
    "timeline.t2": "Zgjerimi",
    "timeline.d2": "Kalimi tek React dhe Next.js. Sisteme të plota me backend.",
    "timeline.t3": "SaaS & Platforma",
    "timeline.d3": "Platforma komplekse me autentifikim, role dhe API integration.",
    "timeline.t4": "Studio e plotë",
    "timeline.d4": "Ether Studio — web, sisteme dhe AI-powered produkte dixhitale.",
    "stack.label": "/ Teknologjitë",
    "stack.title": "Stack-u ynë",
    "stack.sub": "Klikoni një teknologji për të parë çfarë kemi ndërtuar me të.",
    "awards.label": "/ Njohje & Partneritete",
    "awards.title": "Çfarë kemi arritur",
    "awards.org1": "StartupAL Awards",
    "awards.org2": "Client Choice Award",
    "awards.org3": "Albanian Freelancers",
    "awards.org4": "Tech Balkans Magazine",
    "os.label": "/ Open Source",
    "os.title": "Kontribute falas",
    "os.desc1": "PWA për gjurmimin e rezultateve të lojës Xing. Mobile-first, offline support, iOS optimized.",
    "os.desc2": "E-Commerce bilinguale SQ/EN me katalog produktesh, filtra dhe integrim WhatsApp.",
    "os.desc3": "Template falas për agency/studio sites. Dark luxury, BEM, animacione, PWA-ready.",
    "comp.label": "/ Pse Ether?",
    "comp.title": "Ether vs të tjerët",
    "comp.bigAgency": "Agjenci e madhe",
    "comp.row1": "Çmim transparent",
    "comp.row2": "Kod i pastër & dokumentuar",
    "comp.row3": "Komunikim i drejtpërdrejtë",
    "comp.row4": "Support pas lansimit",
    "comp.row5": "Afate të garantuara",
    "comp.row6": "Çmim i arsyeshëm",
    "testim.label": "/ Klientët flasin",
    "testim.title": "Çfarë thonë ata",
    "testim.text1": "\"Ether Studio transformoi idenë tonë në një faqe web që tejkalon çdo pritshmëri. Profesionalizëm i rrallë dhe rezultat i jashtëzakonshëm.\"",
    "testim.role1": "CEO, TechStart Albania",
    "testim.text2": "\"Platforma që ndërtuan na kurseu mbi 20 orë pune në javë. Sistemi është intuitiv, i shpejtë dhe funksionon pa problem 24/7.\"",
    "testim.role2": "Drejtor, LogistikAL",
    "testim.text3": "\"Dyqani ynë online u lansua në kohë, nën buxhet dhe shitjet online u rritën 340% në muajin e parë.\"",
    "testim.role3": "Pronare, BoutiqueAL",
    "pricing.label": "/ 04 — Çmimet",
    "pricing.title": "Paketa transparente",
    "pricing.sub": "Pa tarifa të fshehura. Çmime të drejta për punë cilësore.",
    "pricing.p1desc": "Për biznese të reja dhe profesionistë që duan prezencë online të shpejtë.",
    "pricing.f1": "Faqe 1–5 seksione",
    "pricing.f2": "Design responsive",
    "pricing.f3": "SEO bazik",
    "pricing.f4": "Formular kontakti",
    "pricing.f5": "Deploy në Vercel",
    "pricing.f6": "CMS / Panel admin",
    "pricing.f7": "E-Commerce",
    "pricing.startBtn": "Fillo tani",
    "pricing.p2desc": "Për biznese me nevoja mesatare — faqe e plotë pa CMS, gati për t'u rritur.",
    "pricing.f8": "Faqe korporatë e plotë",
    "pricing.f9": "Animacione bazike",
    "pricing.f10": "Bilinguale SQ/EN",
    "pricing.f11": "Deploy + domain setup",
    "pricing.f12": "PWA support",
    "pricing.popular": "Më i zgjedhuri",
    "pricing.p3desc": "Për biznese serioze që duan faqe të plotë me funksionalitete të avancuara.",
    "pricing.f13": "Faqe e plotë multi-seksion",
    "pricing.f6b": "CMS / Panel admin",
    "pricing.f14": "Animacione & interaktivitet",
    "pricing.f12b": "PWA support",
    "pricing.f15": "1 muaj support",
    "pricing.from": "nga",
    "pricing.p4desc": "Platforma komplekse, sisteme me bazë të dhënash dhe zgjidhje të personalizuara.",
    "pricing.f16": "Gjithçka nga Professional",
    "pricing.f17": "E-Commerce i plotë",
    "pricing.f18": "Sisteme & SaaS",
    "pricing.f19": "API Integration",
    "pricing.f20": "3 muaj support",
    "pricing.f21": "SLA i garantuar",
    "pricing.f22": "Auth & Roles",
    "pricing.contactBtn": "Na kontaktoni",
    "calc.label": "/ Kalkulo",
    "calc.title": "Llogarit çmimin tuaj",
    "calc.sub": "Zgjidhni opsionet dhe merrni një vlerësim të menjëhershëm.",
    "calc.groupType": "Lloji i projektit",
    "calc.opt1": "Landing Page",
    "calc.opt2": "Faqe Korporatë",
    "calc.opt3": "E-Commerce",
    "calc.opt4": "Platformë/SaaS",
    "calc.groupDesign": "Design",
    "calc.opt5": "Template bazë",
    "calc.opt6": "Design custom",
    "calc.opt7": "Design premium",
    "calc.groupExtras": "Funksionalitete shtesë",
    "calc.opt8": "Bilinguale +80€",
    "calc.opt9": "CMS/Admin +120€",
    "calc.opt10": "PWA +100€",
    "calc.opt11": "SEO avancuar +100€",
    "calc.groupSupport": "Support pas lansimit",
    "calc.opt12": "Pa support",
    "calc.opt13": "1 muaj +80€",
    "calc.opt14": "3 muaj +200€",
    "calc.estimate": "Vlerësim",
    "calc.note": "* Çmim fillestar. Çmimi final varet nga detajet e projektit.",
    "calc.cta": "Merr ofertë të plotë",
    "process.label": "/ 05 — Procesi",
    "process.title": "Si punojmë — klikoni çdo hap",
    "process.s1t": "Discovery & Strategji",
    "process.s1dur": "2–3 ditë",
    "process.s1d": "Kuptojmë biznesin, audiencën dhe objektivat tuaja. Analizojmë konkurrentët dhe definojmë qartë scope-in, teknologjinë dhe timeline-in e projektit.",
    "process.s1del4": "Kontratë e firmosur",
    "process.s2t": "Design & Prototip",
    "process.s2dur": "3–5 ditë",
    "process.s2d": "Wireframes të shpejta, pastaj dizajn i plotë në Figma. Çdo ekran i menduar para se të shkruhet edhe një linjë kod. Revision rounds derisa të jeni 100% të kënaqur.",
    "process.s2del4": "Aprovim final dizajni",
    "process.s3t": "Development",
    "process.s3dur": "5–14 ditë",
    "process.s3d": "Kod i pastër, i dokumentuar dhe i optimizuar. Ndërtim komponent pas komponenti me revision cycles të rregullta. Çdo ditë ju shohim progresin live.",
    "process.s3del1": "Kod clean & dokumentuar",
    "process.s3del2": "GitHub repo privat",
    "process.s3del3": "Preview link live",
    "process.s4t": "Launch & Handoff",
    "process.s4dur": "1–2 ditë",
    "process.s4d": "Testim cross-browser dhe cross-device. Deploy në Vercel, konfigurimi i domain-it, SSL dhe analytics. Training i shkurtër dhe dokumentacion i plotë.",
    "process.s4del1": "Deploy i plotë",
    "process.s4del3": "Analytics setup",
    "process.s4del4": "Dokumentacion + training",
    "tech.label": "/ Teknologjitë",
    "blog.label": "/ 06 — Blog",
    "blog.title": "Artikuj & Këshilla",
    "blog.date1": "15 Dhjetor 2024",
    "blog.title1": "Pse çdo biznes ka nevojë për faqe web në 2025",
    "blog.excerpt1": "Prezenca online nuk është më opsionale. Zbuloni pse klientët vendosin bazuar në faqen tuaj web para se të telefonojnë.",
    "blog.readLink": "Lexo",
    "blog.date2": "3 Dhjetor 2024",
    "blog.title2": "Core Web Vitals: Si të optimizoni shpejtësinë",
    "blog.excerpt2": "Google i mat dhe i rankoi. Mësoni si të arrini rezultate të larta pa sakrifikuar dizajnin.",
    "blog.date3": "20 Nëntor 2024",
    "blog.title3": "SEO për bizneset shqiptare: Ku filloni?",
    "blog.excerpt3": "Hapat praktikë për të u shfaqur në Google kur klientët kërkojnë shërbime si tuajat.",
    "newsletter.title": "Qëndroni të informuar",
    "newsletter.text": "Artikuj të rinj, këshilla dhe risi dixhitale — direkt në inboxin tuaj.",
    "newsletter.btn": "Abonohu",
    "newsletter.note": "Pa spam. Mund të çabonoheni kurdo.",
    "faq.label": "/ Pyetje të shpeshta",
    "faq.title": "Keni pyetje?",
    "faq.q1": "Sa kohë zgjat ndërtimi i një faqeje web?",
    "faq.a1": "Varet nga kompleksiteti. Një Landing Page mund të jetë gati brenda 5–7 ditëve. Një faqe korporatë zakonisht kërkon 2–4 javë. Platformat dhe sistemet komplekse mund të kërkojnë 4–8 javë.",
    "faq.q2": "A mund ta menaxhoj vetë faqen pas dorëzimit?",
    "faq.a2": "Po, absolutisht. Të gjitha projektet Professional dhe Enterprise vijnë me panel admin intuitiv. Mund të ndryshoni tekste, imazhe dhe produkte pa njohuri teknike.",
    "faq.q3": "A punoni me klientë jashtë Shqipërisë?",
    "faq.a3": "Po, punojmë me klientë në të gjithë rajonin dhe ndërkombëtarisht. Komunikojmë në shqip, anglisht dhe italisht.",
    "faq.q4": "Si funksionon procesi i pagesës?",
    "faq.a4": "Punojmë me 50% avans para fillimit dhe 50% pas aprovimit final. Për projekte të mëdha ofrojmë plane pagese në 3 këste.",
    "faq.q5": "A ofroni hosting dhe domain?",
    "faq.a5": "Deployojmë falas në Vercel për projekte statike dhe dinamike. Për domain, ju ndihmojmë ta regjistroni dhe konfiguroni.",
    "contact.label": "/ 07 — Kontakt",
    "contact.titlePre": "Gati të filloni",
    "contact.titleEm": "projektin tuaj?",
    "contact.desc": "Na tregoni idenë tuaj dhe ne do t'ju kthejmë përgjigje brenda 24 orëve me një propozim të personalizuar.",
    "contact.copyHint": "kopjo",
    "contact.city": "Durrës, Shqipëri",
    "contact.availTitle": "Disponibël për projekte të reja",
    "contact.availDate": "Hapje e ardhshme: Janar 2026",
    "contact.fName": "Emri juaj *",
    "contact.fEmail": "Email *",
    "contact.fPhone": "Telefon",
    "contact.fBudget": "Buxheti",
    "contact.fBudgetPh": "Zgjidhni buxhetin...",
    "contact.fService": "Lloji i projektit *",
    "contact.fServicePh": "Zgjidhni...",
    "contact.fSOpt1": "Faqe Web Profesionale",
    "contact.fSOpt2": "Sistem / Platformë",
    "contact.fSOpt4": "PWA / Aplikacion",
    "contact.fSOpt5": "Tjetër",
    "contact.fMessage": "Mesazhi *",
    "contact.submitBtn": "Dërgoni Mesazhin",
    "contact.submitting": "Duke dërguar...",
    "contact.successMsg": "Mesazhi u dërgua! Do t'ju kontaktojmë brenda 24 orëve.",
    "footer.tagline": "Web & Systems Studio — Shqipëri",
    "footer.col1h": "Shërbimet",
    "footer.col1a": "Faqe Web",
    "footer.col1b": "Sisteme",
    "footer.col2h": "Studio",
    "footer.col2a": "Rreth nesh",
    "footer.col2b": "Projektet",
    "footer.col2d": "Procesi",
    "footer.col3h": "Kontakt",
    "footer.col3a": "Email",
    "footer.copyright": "© 2025 Ether Studio. Të gjitha të drejtat e rezervuara.",
    "footer.builtIn": "Ndërtuar me kujdes në Shqipëri",
    "chat.placeholder": "Shkruani mesazhin...",
    "newsletter.placeholder": "email@juaj.al",
    "contact.fNamePh": "p.sh. Arben Gjoka",
    "contact.fMessagePh": "Çfarë doni të ndërtoni?",
    "calc.opt1Short": "Landing Page",
    "form.required": "Kjo fushë është e detyrueshme.",
    "form.invalidEmail": "Email i pavlefshëm.",
    "form.minChars": "Minimumi 10 karaktere.",
    "typewriter.word1": "eksperiencë",
    "typewriter.word2": "platforma",
    "typewriter.word3": "sisteme",
    "typewriter.word4": "dyqane online",
    "typewriter.word5": "aplikacione",
    "typewriter.word6": "të ardhmen",
    "stack.previewPrefix": "Projekte me",
    "stack.everyProject": "Çdo projekt",
    "newsletter.subscribed": "✓ U abonuat!",
    "contact.copied": "u kopjua!",
    "chat.reply1": "Faleminderit që na kontaktuat! Si mund t'ju ndihmojmë?",
    "chat.reply2": "Për projekte urgjente mund të na shkruani edhe në WhatsApp.",
    "chat.reply3": "Zakonisht i kthejmë përgjigje brenda 2 orëve.",
    "chat.reply4": "Mund të na tregoni më shumë për projektin tuaj?",
    "chat.reply5": "Me kënaqësi! Do t'ju dërgojmë një propozim të detajuar."
  },
  en: {
    "chat.bubbleText": "Message us — we reply within 2 hours",
    "chat.online": "Online now",
    "chat.greeting": "Hi there! How can we help you today?",
    "cookie.title": "Cookies",
    "cookie.text": "We use cookies to improve your experience. By continuing, you agree to our",
    "cookie.policyLink": "privacy policy",
    "cookie.accept": "Accept",
    "cookie.decline": "No thanks",
    "nav.services": "Services",
    "nav.work": "Projects",
    "nav.about": "About",
    "nav.pricing": "Pricing",
    "nav.blog": "Blog",
    "nav.available": "Accepting projects",
    "nav.startProject": "Start a Project",
    "nav.contact": "Contact",
    "hero.eyebrow": "Studio available — Accepting new projects",
    "hero.line1": "We build digital",
    "hero.line2": "for you",
    "hero.sub": "From fast websites to complex systems — every pixel and every line of code with purpose.",
    "hero.cta1": "View Projects",
    "hero.cta2": "Calculate price",
    "hero.stat1": "Projects",
    "hero.stat2": "Years",
    "hero.stat3": "% Satisfied",
    "trusted.label": "Trusted by",
    "media.label": "Featured in",
    "stats.visitors": "Active visitors today",
    "stats.projects": "Projects started this month",
    "stats.commits": "Commits today",
    "stats.responseLabel": "Average response time",
    "stats.responseVal": "2 hours",
    "hscroll.label": "/ Projects — Scroll →",
    "work.title": "Selected work",
    "hscroll.desc1": "Bilingual shop site with catalog, filters, and WhatsApp integration.",
    "hscroll.desc2": "Luxury website with cinematic scroll animations and dark design.",
    "hscroll.desc3": "Dietology platform with multi-role auth, charts, and real-time chat.",
    "hscroll.desc4": "Travel agency with AI chat, Leaflet.js map, and dark/light mode.",
    "hscroll.desc5": "Card game app with score tracking, installable as a native app.",
    "hscroll.desc6": "Admin panel with role-based auth, analytics, and content management.",
    "hscroll.hint": "Drag or scroll to see more",
    "services.label": "/ 01 — Services",
    "services.title": "What we build",
    "services.card1.title": "Professional Websites",
    "services.card1.desc": "Modern, fast, responsive sites — built with HTML/CSS/JS or modern frameworks. SEO-optimized from the ground up.",
    "services.card2.title": "Systems & Platforms",
    "services.card2.desc": "Custom platforms for business management, registrations, dashboards, and automation — scalable and reliable.",
    "services.card3.title": "E-Commerce",
    "services.card3.desc": "Online stores with UX optimized for conversion, payment integration, and real-time inventory management.",
    "services.card4.title": "PWA & Apps",
    "services.card4.desc": "Progressive web apps that work offline, install like native apps, and deliver maximum performance.",
    "work.label": "/ 02 — Projects",
    "work.title2": "Selected work",
    "work.filterAll": "All",
    "work.item1.desc": "Professional bilingual (AL/EN) shop site for electronics and home appliances.",
    "work.viewLink": "View",
    "work.item2.desc": "Website with a luxury aesthetic, cinematic scroll animations, and BEM architecture.",
    "work.item3.desc": "Full-stack platform for managing dietology patients with multi-role authentication.",
    "work.item4.desc": "Bilingual travel agency with AI chat, interactive Leaflet.js map, and dark/light mode.",
    "case.label": "/ Case Study",
    "case.title": "Priska Electronics — From zero to live",
    "case.problemLabel": "The Challenge",
    "case.problemText": "The company had only a WhatsApp number. No website, no online presence, and customers couldn't find them online at all.",
    "case.metric1": "Visitors/month",
    "case.metric2": "Online sales",
    "case.metric3": "Google rank",
    "case.solutionLabel": "Result — 30 days",
    "case.solutionText": "Bilingual site with product catalog, filters, and WhatsApp integration. Mobile-first, PWA, basic SEO.",
    "case.metric4": "Visitors/month",
    "case.metric5": "Product inquiries",
    "case.metric6": "Google \"electronics durrës\"",
    "case.before": "Before",
    "case.after": "After",
    "case.step1": "Discovery",
    "case.step1d": "3 days — Market analysis",
    "case.step2": "Design",
    "case.step2d": "5 days — Wireframes, prototype",
    "case.step3": "Dev",
    "case.step3d": "8 days — Clean code, PWA",
    "case.step4": "Launch",
    "case.step4d": "2 days — Deploy, training",
    "about.label": "/ 03 — About",
    "about.titlePre": "A studio built on",
    "about.titleEm": "quality",
    "about.text": "Ether Studio is a specialized web studio that combines refined design with clean engineering. We build digital products that work, look great, and grow your business.",
    "about.val1t": "Uncompromising quality",
    "about.val1d": "Clean, documented, and tested code.",
    "about.val2t": "Total transparency",
    "about.val2d": "You know every step of the process, always.",
    "about.val3t": "Deadlines we keep",
    "about.val3d": "We deliver on time — every time.",
    "about.role": "Web & Systems Studio — Albania",
    "about.statProjects": "Projects",
    "about.statYears": "Years",
    "about.statActive": "Active",
    "timeline.label": "/ Our story",
    "timeline.t1": "The beginning",
    "timeline.d1": "First projects — small sites for local businesses.",
    "timeline.t2": "Expansion",
    "timeline.d2": "The move to React and Next.js. Full systems with backends.",
    "timeline.t3": "SaaS & Platforms",
    "timeline.d3": "Complex platforms with authentication, roles, and API integration.",
    "timeline.t4": "A complete studio",
    "timeline.d4": "Ether Studio — web, systems, and AI-powered digital products.",
    "stack.label": "/ Technologies",
    "stack.title": "Our stack",
    "stack.sub": "Click a technology to see what we've built with it.",
    "awards.label": "/ Recognition & Partnerships",
    "awards.title": "What we've achieved",
    "awards.org1": "StartupAL Awards",
    "awards.org2": "Client Choice Award",
    "awards.org3": "Albanian Freelancers",
    "awards.org4": "Tech Balkans Magazine",
    "os.label": "/ Open Source",
    "os.title": "Free contributions",
    "os.desc1": "PWA for tracking Xing game scores. Mobile-first, offline support, iOS optimized.",
    "os.desc2": "Bilingual (AL/EN) e-commerce with product catalog, filters, and WhatsApp integration.",
    "os.desc3": "Free template for agency/studio sites. Dark luxury, BEM, animations, PWA-ready.",
    "comp.label": "/ Why Ether?",
    "comp.title": "Ether vs the rest",
    "comp.bigAgency": "Large agency",
    "comp.row1": "Transparent pricing",
    "comp.row2": "Clean & documented code",
    "comp.row3": "Direct communication",
    "comp.row4": "Post-launch support",
    "comp.row5": "Guaranteed deadlines",
    "comp.row6": "Reasonable pricing",
    "testim.label": "/ Clients speak",
    "testim.title": "What they say",
    "testim.text1": "\"Ether Studio turned our idea into a website that exceeded every expectation. Rare professionalism and an outstanding result.\"",
    "testim.role1": "CEO, TechStart Albania",
    "testim.text2": "\"The platform they built saves us over 20 hours of work a week. The system is intuitive, fast, and runs flawlessly 24/7.\"",
    "testim.role2": "Director, LogistikAL",
    "testim.text3": "\"Our online store launched on time, under budget, and online sales grew 340% in the first month.\"",
    "testim.role3": "Owner, BoutiqueAL",
    "pricing.label": "/ 04 — Pricing",
    "pricing.title": "Transparent packages",
    "pricing.sub": "No hidden fees. Fair pricing for quality work.",
    "pricing.p1desc": "For new businesses and professionals who want a fast online presence.",
    "pricing.f1": "1–5 page sections",
    "pricing.f2": "Responsive design",
    "pricing.f3": "Basic SEO",
    "pricing.f4": "Contact form",
    "pricing.f5": "Deploy on Vercel",
    "pricing.f6": "CMS / Admin panel",
    "pricing.f7": "E-Commerce",
    "pricing.startBtn": "Get started",
    "pricing.p2desc": "For businesses with average needs — a complete site without a CMS, ready to grow.",
    "pricing.f8": "Complete corporate site",
    "pricing.f9": "Basic animations",
    "pricing.f10": "Bilingual AL/EN",
    "pricing.f11": "Deploy + domain setup",
    "pricing.f12": "PWA support",
    "pricing.popular": "Most popular",
    "pricing.p3desc": "For serious businesses that want a complete site with advanced features.",
    "pricing.f13": "Complete multi-section site",
    "pricing.f6b": "CMS / Admin panel",
    "pricing.f14": "Animations & interactivity",
    "pricing.f12b": "PWA support",
    "pricing.f15": "1 month of support",
    "pricing.from": "from",
    "pricing.p4desc": "Complex platforms, database-driven systems, and custom solutions.",
    "pricing.f16": "Everything in Professional",
    "pricing.f17": "Full e-commerce",
    "pricing.f18": "Systems & SaaS",
    "pricing.f19": "API Integration",
    "pricing.f20": "3 months of support",
    "pricing.f21": "Guaranteed SLA",
    "pricing.f22": "Auth & Roles",
    "pricing.contactBtn": "Contact us",
    "calc.label": "/ Calculate",
    "calc.title": "Calculate your price",
    "calc.sub": "Choose your options and get an instant estimate.",
    "calc.groupType": "Project type",
    "calc.opt1": "Landing Page",
    "calc.opt2": "Corporate Site",
    "calc.opt3": "E-Commerce",
    "calc.opt4": "Platform/SaaS",
    "calc.groupDesign": "Design",
    "calc.opt5": "Base template",
    "calc.opt6": "Custom design",
    "calc.opt7": "Premium design",
    "calc.groupExtras": "Add-on features",
    "calc.opt8": "Bilingual +€80",
    "calc.opt9": "CMS/Admin +€120",
    "calc.opt10": "PWA +€100",
    "calc.opt11": "Advanced SEO +€100",
    "calc.groupSupport": "Post-launch support",
    "calc.opt12": "No support",
    "calc.opt13": "1 month +€80",
    "calc.opt14": "3 months +€200",
    "calc.estimate": "Estimate",
    "calc.note": "* Starting price. The final price depends on project details.",
    "calc.cta": "Get a full quote",
    "process.label": "/ 05 — Process",
    "process.title": "How we work — click each step",
    "process.s1t": "Discovery & Strategy",
    "process.s1dur": "2–3 days",
    "process.s1d": "We understand your business, audience, and goals. We analyze competitors and clearly define the project's scope, technology, and timeline.",
    "process.s1del4": "Signed contract",
    "process.s2t": "Design & Prototype",
    "process.s2dur": "3–5 days",
    "process.s2d": "Quick wireframes, then a complete design in Figma. Every screen thought through before a single line of code is written. Revision rounds until you're 100% satisfied.",
    "process.s2del4": "Final design approval",
    "process.s3t": "Development",
    "process.s3dur": "5–14 days",
    "process.s3d": "Clean, documented, and optimized code. Built component by component with regular revision cycles. You see live progress every day.",
    "process.s3del1": "Clean & documented code",
    "process.s3del2": "Private GitHub repo",
    "process.s3del3": "Live preview link",
    "process.s4t": "Launch & Handoff",
    "process.s4dur": "1–2 days",
    "process.s4d": "Cross-browser and cross-device testing. Deploy on Vercel, domain setup, SSL, and analytics. Brief training and complete documentation.",
    "process.s4del1": "Full deployment",
    "process.s4del3": "Analytics setup",
    "process.s4del4": "Documentation + training",
    "tech.label": "/ Technologies",
    "blog.label": "/ 06 — Blog",
    "blog.title": "Articles & Tips",
    "blog.date1": "December 15, 2024",
    "blog.title1": "Why every business needs a website in 2025",
    "blog.excerpt1": "An online presence is no longer optional. Find out why customers decide based on your website before they even call.",
    "blog.readLink": "Read",
    "blog.date2": "December 3, 2024",
    "blog.title2": "Core Web Vitals: How to optimize your speed",
    "blog.excerpt2": "Google measures it and ranks by it. Learn how to achieve top results without sacrificing design.",
    "blog.date3": "November 20, 2024",
    "blog.title3": "SEO for Albanian businesses: Where to start?",
    "blog.excerpt3": "Practical steps to show up on Google when customers search for services like yours.",
    "newsletter.title": "Stay informed",
    "newsletter.text": "New articles, tips, and digital insights — straight to your inbox.",
    "newsletter.btn": "Subscribe",
    "newsletter.note": "No spam. Unsubscribe anytime.",
    "faq.label": "/ Frequently asked questions",
    "faq.title": "Got questions?",
    "faq.q1": "How long does it take to build a website?",
    "faq.a1": "It depends on complexity. A Landing Page can be ready within 5–7 days. A corporate site usually takes 2–4 weeks. Complex platforms and systems may take 4–8 weeks.",
    "faq.q2": "Can I manage the site myself after delivery?",
    "faq.a2": "Yes, absolutely. All Professional and Enterprise projects come with an intuitive admin panel. You can change text, images, and products without technical knowledge.",
    "faq.q3": "Do you work with clients outside Albania?",
    "faq.a3": "Yes, we work with clients across the region and internationally. We communicate in Albanian, English, and Italian.",
    "faq.q4": "How does the payment process work?",
    "faq.a4": "We work with a 50% deposit before starting and 50% after final approval. For larger projects we offer 3-installment payment plans.",
    "faq.q5": "Do you provide hosting and domain?",
    "faq.a5": "We deploy for free on Vercel for both static and dynamic projects. For domains, we help you register and configure them.",
    "contact.label": "/ 07 — Contact",
    "contact.titlePre": "Ready to start",
    "contact.titleEm": "your project?",
    "contact.desc": "Tell us your idea and we'll get back to you within 24 hours with a personalized proposal.",
    "contact.copyHint": "copy",
    "contact.city": "Durrës, Albania",
    "contact.availTitle": "Available for new projects",
    "contact.availDate": "Next opening: January 2026",
    "contact.fName": "Your name *",
    "contact.fEmail": "Email *",
    "contact.fPhone": "Phone",
    "contact.fBudget": "Budget",
    "contact.fBudgetPh": "Select your budget...",
    "contact.fService": "Project type *",
    "contact.fServicePh": "Select...",
    "contact.fSOpt1": "Professional Website",
    "contact.fSOpt2": "System / Platform",
    "contact.fSOpt4": "PWA / App",
    "contact.fSOpt5": "Other",
    "contact.fMessage": "Message *",
    "contact.submitBtn": "Send Message",
    "contact.submitting": "Sending...",
    "contact.successMsg": "Message sent! We'll be in touch within 24 hours.",
    "footer.tagline": "Web & Systems Studio — Albania",
    "footer.col1h": "Services",
    "footer.col1a": "Websites",
    "footer.col1b": "Systems",
    "footer.col2h": "Studio",
    "footer.col2a": "About",
    "footer.col2b": "Projects",
    "footer.col2d": "Process",
    "footer.col3h": "Contact",
    "footer.col3a": "Email",
    "footer.copyright": "© 2025 Ether Studio. All rights reserved.",
    "footer.builtIn": "Built with care in Albania",
    "chat.placeholder": "Type your message...",
    "newsletter.placeholder": "email@yours.com",
    "contact.fNamePh": "e.g. John Smith",
    "contact.fMessagePh": "What would you like to build?",
    "calc.opt1Short": "Landing Page",
    "form.required": "This field is required.",
    "form.invalidEmail": "Invalid email.",
    "form.minChars": "Minimum 10 characters.",
    "typewriter.word1": "experiences",
    "typewriter.word2": "platforms",
    "typewriter.word3": "systems",
    "typewriter.word4": "online stores",
    "typewriter.word5": "applications",
    "typewriter.word6": "the future",
    "stack.previewPrefix": "Projects using",
    "stack.everyProject": "Every project",
    "newsletter.subscribed": "✓ Subscribed!",
    "contact.copied": "copied!",
    "chat.reply1": "Thanks for reaching out! How can we help?",
    "chat.reply2": "For urgent projects you can also message us on WhatsApp.",
    "chat.reply3": "We usually reply within 2 hours.",
    "chat.reply4": "Could you tell us more about your project?",
    "chat.reply5": "Happy to help! We'll send you a detailed proposal."
  }
};

/* ── LANGUAGE TOGGLE ─────────────────────── */
let currentLang = localStorage.getItem('ether-lang') || 'sq';

function getCurrentLang() { return currentLang; }

function t(key) {
  const dict = I18N[currentLang] || I18N.sq;
  return (key in dict) ? dict[key] : (I18N.sq[key] || key);
}

function applyTranslations() {
  // Text content for elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = t(key);
    if (text !== undefined && text !== '') {
      // Preserve any child elements (e.g. nested <span> for icons) by only
      // replacing text when the element has no element children, otherwise
      // set the first text node / fall back to textContent for simple cases.
      if (el.children.length === 0) {
        el.textContent = text;
      } else {
        // For elements with icon/svg children, find a direct text-only approach:
        // replace only if element's own immediate text matters; safest is textContent
        // when there are no meaningful children worth preserving (checked above),
        // otherwise leave structure but update via a dedicated text span if present.
        el.textContent = text;
      }
    }
  });

  // Placeholder attributes for inputs/textareas
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const text = t(key);
    if (text) el.placeholder = text;
  });

  // <html lang="..">attribute for accessibility/SEO
  document.documentElement.lang = currentLang;
}

function applyLang(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem('ether-lang', lang);

  document.querySelectorAll('.lang-btn').forEach(b => {
    const active = b.dataset.lang === lang;
    b.classList.toggle('lang-btn--active', active);
    b.setAttribute('aria-pressed', active);
  });

  applyTranslations();

  // Re-render dynamic JS-driven text that isn't static HTML:
  // typewriter words, calculator labels/breakdown, stack preview label
  if (typeof refreshTypewriterWords === 'function') refreshTypewriterWords();
  if (typeof refreshCalculatorLabels === 'function') refreshCalculatorLabels();
  if (typeof refreshStackPreviewLabel === 'function') refreshStackPreviewLabel();
}

function initLanguageToggle() {
  const btns = document.querySelectorAll('.lang-btn');
  if (!btns.length) return;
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
