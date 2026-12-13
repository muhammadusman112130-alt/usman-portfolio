// Muhammad Usman — Portfolio interactions

const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

// Navbar scroll state
const onScroll = () => {
  navbar.classList.toggle('is-scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
navToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('is-open');
  navToggle.classList.toggle('is-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// Staggered card & list reveal delays
document
  .querySelectorAll('.skills__grid, .timeline, .projects__grid, .services__grid, .achievements__list, .contact__info')
  .forEach((group) => {
    group.querySelectorAll(':scope > .reveal').forEach((item, idx) => {
      if (!item.style.getPropertyValue('--d')) {
        item.style.setProperty('--d', `${Math.min(idx * 0.09, 0.45)}s`);
      }
    });
  });

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
);
revealEls.forEach((el) => revealObserver.observe(el));

// Interactive cursor spotlight across cards
document
  .querySelectorAll('.skill-card, .timeline__card, .project-card, .service-card, .edu-card, .contact__item')
  .forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

// Project filters
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const filter = btn.dataset.filter;
    let visibleIndex = 0;
    projectCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        card.classList.add('is-visible');
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = `projectFilterIn 0.48s cubic-bezier(0.22, 1, 0.36, 1) ${visibleIndex * 0.06}s both`;
        visibleIndex += 1;
      }
    });
  });
});

// ---------- Hero title "DEVELOPER" typewriter ----------

const heroTypeWord = document.getElementById('heroTypeWord');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (heroTypeWord) {
  const TARGET_WORD = 'DEVELOPER';
  if (reduceMotion) {
    heroTypeWord.textContent = TARGET_WORD;
  } else {
    let charPos = 0;
    let deleting = false;
    heroTypeWord.textContent = '';

    const stepType = () => {
      if (!deleting) {
        charPos += 1;
        heroTypeWord.textContent = TARGET_WORD.slice(0, charPos);
        if (charPos === TARGET_WORD.length) {
          deleting = true;
          setTimeout(stepType, 2600);
          return;
        }
        setTimeout(stepType, 110);
      } else {
        charPos -= 1;
        heroTypeWord.textContent = TARGET_WORD.slice(0, charPos);
        if (charPos === 0) {
          deleting = false;
          setTimeout(stepType, 420);
          return;
        }
        setTimeout(stepType, 62);
      }
    };

    setTimeout(stepType, 450);
  }
}

// ---------- Hero keyword rotator ----------

const kwText = document.getElementById('kwText');
const KEYWORDS = [
  'Frontend Development',
  'Backend Development',
  'Full-Stack Development',
  'Modern Web Applications',
  'Responsive Web Development',
];

let kwIndex = 0;
let kwTimer;

function showKeyword(index) {
  if (!kwText) return;
  kwText.textContent = KEYWORDS[index];
  kwText.classList.remove('kw-in', 'kw-out');
  void kwText.offsetWidth; // restart transition
  kwText.classList.add('kw-in');
}

function rotateKeywords() {
  if (!kwText) return;
  if (reduceMotion) {
    showKeyword(0);
    return;
  }
  showKeyword(kwIndex);
  kwTimer = setTimeout(() => {
    kwText?.classList.remove('kw-in');
    kwText?.classList.add('kw-out');
    kwIndex = (kwIndex + 1) % KEYWORDS.length;
    setTimeout(() => {
      showKeyword(kwIndex);
      rotateKeywords();
    }, 480);
  }, 2800);
}

rotateKeywords();

// ---------- Hero animated backdrop (constellation) ----------

const heroSection = document.getElementById('home');
const heroCanvas = document.getElementById('heroCanvas');

if (heroSection && heroCanvas) {
  const ctx = heroCanvas.getContext('2d');
  const COLORS = ['0, 219, 233', '125, 244, 255', '167, 139, 250'];
  let width = 0;
  let height = 0;
  let nodes = [];
  let rafId = null;
  const pointer = { x: -9999, y: -9999 };

  const buildNodes = () => {
    const count = Math.min(72, Math.max(22, Math.round((width * height) / 24000)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.5 + 0.7,
      c: COLORS[i % COLORS.length],
    }));
  };

  const drawFrame = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];

      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 128) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(125, 244, 255, ${(1 - dist / 128) * 0.16})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      const pdist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
      if (pdist < 170) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0, 219, 233, ${(1 - pdist / 170) * 0.35})`;
        ctx.lineWidth = 0.8;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.fillStyle = `rgba(${a.c}, 0.8)`;
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const tick = () => {
    nodes.forEach((n) => {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < -10 || n.x > width + 10) n.vx *= -1;
      if (n.y < -10 || n.y > height + 10) n.vy *= -1;
    });
    drawFrame();
    rafId = requestAnimationFrame(tick);
  };

  const start = () => {
    if (rafId === null && !reduceMotion) rafId = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const resizeCanvas = () => {
    const rect = heroSection.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    heroCanvas.width = Math.round(width * dpr);
    heroCanvas.height = Math.round(height * dpr);
    heroCanvas.style.width = `${width}px`;
    heroCanvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildNodes();
    drawFrame();
  };

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  heroSection.addEventListener('pointermove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
  });
  heroSection.addEventListener('pointerleave', () => {
    pointer.x = -9999;
    pointer.y = -9999;
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0.02 }
    ).observe(heroSection);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
}

// ---------- Hero terminal typing ----------

const devTermCmd = document.getElementById('devTermCmd');
const devTermOut = document.getElementById('devTermOut');

if (devTermCmd && devTermOut) {
  const TERM_STEPS = [
    { cmd: 'npm run dev', out: '⚡ Vite ready in 312 ms → localhost:5173' },
    { cmd: 'git push origin main', out: '✓ Deployed to production' },
    { cmd: 'npm run build', out: '✓ Built in 1.24 s — 0 errors' },
  ];
  let termIndex = 0;

  const typeCommand = (text, charIndex, done) => {
    devTermCmd.textContent = text.slice(0, charIndex);
    if (charIndex < text.length) {
      setTimeout(() => typeCommand(text, charIndex + 1, done), 45 + Math.random() * 45);
    } else if (done) {
      done();
    }
  };

  const playTermStep = () => {
    const step = TERM_STEPS[termIndex];
    devTermCmd.textContent = '';
    devTermOut.classList.remove('is-show');

    typeCommand(step.cmd, 0, () => {
      setTimeout(() => {
        devTermOut.textContent = step.out;
        devTermOut.classList.add('is-show');

        setTimeout(() => {
          termIndex = (termIndex + 1) % TERM_STEPS.length;
          playTermStep();
        }, 2400);
      }, 420);
    });
  };

  if (reduceMotion) {
    devTermCmd.textContent = TERM_STEPS[0].cmd;
    devTermOut.textContent = TERM_STEPS[0].out;
    devTermOut.classList.add('is-show');
  } else {
    playTermStep();
  }
}

// ---------- Hero video sound (only while hero is in view) ----------

const heroVideo = document.querySelector('.hero__video');
let heroSoundAllowed = false;

function setHeroPlayback(inView) {
  if (!heroVideo) return;
  if (inView) {
    heroVideo.muted = !heroSoundAllowed;
    heroVideo.volume = heroSoundAllowed ? 0.7 : 0;
    heroVideo.play().catch(() => {});
  } else {
    heroVideo.pause();
  }
}

function enableHeroSound() {
  heroSoundAllowed = true;
  if (heroSection && heroSection.getBoundingClientRect().top < window.innerHeight &&
      heroSection.getBoundingClientRect().bottom > 0) {
    if (heroVideo) {
      heroVideo.muted = false;
      heroVideo.volume = 0.7;
    }
  }
}
document.addEventListener('pointerdown', enableHeroSound);
document.addEventListener('keydown', enableHeroSound);

if (heroSection && 'IntersectionObserver' in window) {
  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => setHeroPlayback(entry.isIntersecting));
    },
    { threshold: 0.35 }
  );
  heroObserver.observe(heroSection);
}

// Contact form → mailto (no backend)
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const subject = document.getElementById('cf-subject').value.trim();
  const message = document.getElementById('cf-message').value.trim();

  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailto =
    'mailto:muhammadusman112130@gmail.com' +
    `?subject=${encodeURIComponent(subject || 'Portfolio inquiry')}` +
    `&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
});
