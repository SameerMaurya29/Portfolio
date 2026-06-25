gsap.registerPlugin(ScrollTrigger);

/* ── LOADER / ENTRY ───────────────────── */
const ldFill  = document.getElementById('ld-fill');
const ldLabel = document.getElementById('ld-label');
const loader  = document.getElementById('loader');

let pct = 0;

const loaderTl = gsap.timeline();
loaderTl
  .to('.ld-kicker', {
    opacity: 1,
    y: 0,
    duration: 0.7,
    ease: 'power3.out'
  })
  .to('.ld-line span', {
    y: 0,
    stagger: 0.12,
    duration: 1.1,
    ease: 'expo.out'
  }, '-=0.35')
  .to('.ld-progress-wrap', {
    opacity: 1,
    duration: 0.5,
    ease: 'power2.out'
  }, '-=0.45')
  .to('.ld-bg-noise', {
    scale: 1,
    duration: 1.8,
    ease: 'power2.out'
  }, 0);

const ldIv = setInterval(() => {
  pct += Math.random() * 14 + 6;
  if (pct > 100) pct = 100;

  ldFill.style.width = pct + '%';
  ldLabel.textContent = Math.round(pct) + '%';

  if (pct === 100) {
    clearInterval(ldIv);

    gsap.timeline({ delay: 0.35 })
      .to('.ld-label', {
        opacity: 0.45,
        duration: 0.25
      })
      .to('.ld-percent', {
        duration: 0.2,
        onStart: () => ldLabel.textContent = 'Ready'
      }, '<')
      .to('.ld-progress-wrap', {
        y: -10,
        opacity: 0,
        duration: 0.45,
        ease: 'power2.inOut'
      }, '+=0.2')
      .to('.ld-line span', {
        y: '-110%',
        stagger: 0.08,
        duration: 0.75,
        ease: 'expo.inOut'
      }, '-=0.1')
      .to('.ld-kicker', {
        y: '-100%',
        opacity: 0,
        duration: 0.5,
        ease: 'power2.inOut'
      }, '<')
      .to('#loader', {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.1,
        ease: 'expo.inOut',
        onComplete() {
          loader.style.display = 'none';
          startHero();
        }
      }, '-=0.15');
  }
}, 90);

/* ── HERO ENTRANCE ────────────────────── */
function startHero() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  gsap.set(['#hero-pre', '#scroll-hint', '#badge-wrap'], { opacity: 0 });
  gsap.set(['#hl1', '#hl2', '#hl3', '#hl4'], { y: '110%' });

  tl.to('#hero-pre', {
      opacity: 1,
      y: 0,
      duration: 0.8
    })
    .to(['#hl1','#hl2','#hl3','#hl4'], {
      y: 0,
      stagger: 0.1,
      duration: 1.1
    }, '-=0.35')
    .from('#hero-canvas', {
      opacity: 0,
      scale: 1.04,
      duration: 1.2,
      ease: 'power2.out'
    }, 0)
    .to('#badge-wrap', {
      opacity: 1,
      scale: 1,
      duration: 0.7,
      ease: 'back.out(1.5)'
    }, '-=0.55')
    .to('#scroll-hint', {
      opacity: 1,
      duration: 0.45
    }, '-=0.35');

  const heroBadge = document.getElementById('heroBadge');
  heroBadge.addEventListener('click', () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  }, { once: true });
}

/* ── SCROLL REVEALS ───────────────────── */
gsap.utils.toArray('.rv').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, y: 45 },
    {
      opacity: 1, y: 0, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' }
    }
  );
});
gsap.utils.toArray('.rv-left').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, x: -45 },
    {
      opacity: 1, x: 0, duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    }
  );
});

/* ── COUNTERS ─────────────────────────── */
document.querySelectorAll('.stat-num').forEach(el => {
  const target = +el.dataset.target;
  ScrollTrigger.create({
    trigger: el, start: 'top 85%',
    onEnter() {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 1.8, ease: 'power2.out',
        onUpdate() {
          el.childNodes[0].textContent = Math.round(obj.v);
        }
      });
    }
  });
});

/* ── PROJECT PANEL PARALLAX ───────────── */
gsap.utils.toArray('.proj-visual').forEach(v => {
  gsap.fromTo(v.querySelector('.proj-visual-inner'),
    { y: 30 },
    {
      y: -30,
      scrollTrigger: { trigger: v, start: 'top bottom', end: 'bottom top', scrub: 1.5 }
    }
  );
});

gsap.utils.toArray('.pyq-art').forEach(el => {
  gsap.to(el.querySelector('.pyq-sheet'), {
    y: -18,
    rotate: -1,
    duration: 3.4,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  gsap.to(el.querySelector('.pyq-card-1'), {
    y: -14,
    rotate: 14,
    duration: 2.9,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  gsap.to(el.querySelector('.pyq-card-2'), {
    y: 10,
    rotate: -16,
    duration: 3.1,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
});

gsap.utils.toArray('.quiz-art').forEach(el => {
  gsap.to(el.querySelector('.quiz-ring'), {
    rotate: 360,
    transformOrigin: '50% 50%',
    duration: 14,
    repeat: -1,
    ease: 'none'
  });
  gsap.to(el.querySelector('.quiz-core'), {
    scale: 1.06,
    duration: 1.8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  gsap.to(el.querySelectorAll('.quiz-bar'), {
    opacity: .45,
    stagger: .15,
    duration: 1.1,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  gsap.to(el.querySelector('.quiz-score'), {
    y: -12,
    rotate: -4,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
});

gsap.utils.toArray('.flower-art').forEach(el => {
  gsap.to(el.querySelector('.flower-shell'), {
    rotate: 360,
    transformOrigin: '50% 50%',
    duration: 24,
    repeat: -1,
    ease: 'none'
  });
  gsap.to(el.querySelectorAll('.petal'), {
    scaleY: 1.08,
    transformOrigin: '50% 90%',
    stagger: {
      each: .08,
      repeat: -1,
      yoyo: true
    },
    duration: 1.8,
    ease: 'sine.inOut'
  });
  gsap.to(el.querySelector('.flower-center'), {
    scale: 1.08,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
});

/* ── NAV MENU ─────────────────────────── */
const navMenu = document.getElementById('navMenu');
const overlay = document.getElementById('menu-overlay');
const moLinks = document.querySelectorAll('.mo-link');
let menuOpen  = false;

navMenu.addEventListener('click', () => {
  menuOpen = !menuOpen;
  navMenu.classList.toggle('open', menuOpen);
  if (menuOpen) {
    gsap.to(overlay, { opacity: 1, duration: .45, ease: 'power2.out' });
    overlay.classList.add('open');
    gsap.fromTo(moLinks,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, stagger: .08, duration: .5, ease: 'expo.out', delay: .1 }
    );
  } else {
    gsap.to(overlay, {
      opacity: 0, duration: .35,
      onComplete() { overlay.classList.remove('open'); }
    });
  }
});
moLinks.forEach(l => l.addEventListener('click', () => navMenu.click()));

/* ── CURSOR ───────────────────────────── */
const cur   = document.getElementById('cur');
const aura  = document.getElementById('cur-aura');
let mx=0,my=0,ax=0,ay=0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  gsap.to(cur, { x: mx - 4, y: my - 4, duration: .08 });
});
(function lp(){
  ax += (mx - ax) * .11; ay += (my - ay) * .11;
  gsap.set(aura, { x: ax - 22, y: ay - 22 });
  requestAnimationFrame(lp);
})();
document.querySelectorAll('a, button, .nav-menu, .badge, .proj-btn, .prof-card, .btn').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cur-big'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cur-big'));
});

/* ── WATER RIPPLE ─────────────────────── */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const r = this.getBoundingClientRect();
    const s = Math.max(r.width, r.height);
    const rpl = document.createElement('span');
    rpl.className = 'ripple';
    rpl.style.cssText =
      `width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
    this.appendChild(rpl);
    setTimeout(() => rpl.remove(), 650);
  });
});

/* ── HERO CANVAS — depth particles ───── */
const cv  = document.getElementById('hero-canvas');
const ctx = cv.getContext('2d');
let W, H, pts = [];

function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
resize();
window.addEventListener('resize', () => { resize(); mkPts(); });

class Dot {
  constructor() { this.init(); }
  init() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - .5) * .25;
    this.vy = (Math.random() - .5) * .25;
    this.r  = Math.random() * 1.2 + .2;
    this.life = Math.random();
    this.spd  = Math.random() * .005 + .0015;
    const cols = [
      'rgba(200,169,110,','rgba(230,60,47,','rgba(58,122,106,','rgba(245,242,236,'
    ];
    this.col = cols[Math.floor(Math.random() * cols.length)];
  }
  step() {
    this.x += this.vx; this.y += this.vy;
    this.life += this.spd;
    if (this.life >= 1 || this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.init();
  }
  draw() {
    const a = Math.sin(this.life * Math.PI) * .45;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.col + a + ')';
    ctx.fill();
  }
}

function mkPts() {
  pts = [];
  const n = Math.min(90, Math.floor(W * H / 15000));
  for (let i = 0; i < n; i++) pts.push(new Dot());
}
mkPts();

function drawConnections() {
  const maxD = 100;
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
      const d  = Math.sqrt(dx*dx + dy*dy);
      if (d < maxD) {
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = `rgba(200,169,110,${(1 - d/maxD) * .05})`;
        ctx.lineWidth   = .4;
        ctx.stroke();
      }
    }
  }
}

(function tick() {
  ctx.clearRect(0, 0, W, H);
  pts.forEach(p => { p.step(); p.draw(); });
  drawConnections();
  requestAnimationFrame(tick);
})();