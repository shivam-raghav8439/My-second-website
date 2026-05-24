/* =====================================================
   SHIVAM RAGHAV PORTFOLIO — MAIN JAVASCRIPT
   Particles · Cursor · Animations · Typewriter · NN
   ===================================================== */

// ─────────────────────────────────────────────────────
// 1. LOADING SCREEN
// ─────────────────────────────────────────────────────
const loader      = document.getElementById('loader');
const loaderFill  = document.querySelector('.loader-fill');
const loaderText  = document.querySelector('.loader-text');

const loadMessages = ['Initializing...', 'Loading Assets...', 'Rendering UI...', 'Almost Ready...'];
let loadPct = 0;

const loadInterval = setInterval(() => {
  loadPct += Math.random() * 18 + 5;
  if (loadPct >= 100) { loadPct = 100; clearInterval(loadInterval); }

  loaderFill.style.width = loadPct + '%';
  loaderText.textContent = loadMessages[Math.min(Math.floor(loadPct / 25), 3)];

  if (loadPct === 100) {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.add('loaded');
      startAnimations();
    }, 400);
  }
}, 100);


// ─────────────────────────────────────────────────────
// 2. CUSTOM CURSOR
// ─────────────────────────────────────────────────────
const cursorGlow = document.getElementById('cursor-glow');
const cursorDot  = document.getElementById('cursor-dot');

let mouseX = 0, mouseY = 0;
let glowX  = 0, glowY  = 0;
let dotX   = 0, dotY   = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

// Smooth cursor follow
function animateCursor() {
  glowX += (mouseX - glowX) * 0.08;
  glowY += (mouseY - glowY) * 0.08;
  dotX  += (mouseX - dotX)  * 0.22;
  dotY  += (mouseY - dotY)  * 0.22;

  cursorGlow.style.left = glowX + 'px';
  cursorGlow.style.top  = glowY + 'px';
  cursorDot.style.left  = dotX  + 'px';
  cursorDot.style.top   = dotY  + 'px';

  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effect
const hoverTargets = 'a, button, .about-card, .project-card, .achievement-card, .skill-pill, .tag, .nav-link';
document.addEventListener('mouseover', (e) => {
  if (e.target.closest(hoverTargets)) cursorDot.classList.add('hovering');
});
document.addEventListener('mouseout', (e) => {
  if (e.target.closest(hoverTargets)) cursorDot.classList.remove('hovering');
});


// ─────────────────────────────────────────────────────
// 3. PARTICLE CANVAS
// ─────────────────────────────────────────────────────
const canvas  = document.getElementById('particle-canvas');
const ctx     = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const PARTICLE_COUNT = 80;
const particles = [];

class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x     = Math.random() * canvas.width;
    this.y     = Math.random() * canvas.height;
    this.size  = Math.random() * 1.8 + 0.4;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.life  = 0;
    this.maxLife = Math.random() * 300 + 200;
    // Colour palette: greens + occasional accent
    const palette = ['142,235,138', '76,175,80', '46,125,50', '130,170,255'];
    this.color = palette[Math.floor(Math.random() * palette.length)];
  }

  update() {
    this.x    += this.speedX;
    this.y    += this.speedY;
    this.life ++;

    // Parallax with mouse
    this.x += (mouseX / window.innerWidth  - 0.5) * 0.05;
    this.y += (mouseY / window.innerHeight - 0.5) * 0.05;

    if (this.life > this.maxLife ||
        this.x < -10 || this.x > canvas.width  + 10 ||
        this.y < -10 || this.y > canvas.height + 10) {
      this.reset();
    }
  }

  draw() {
    const progress = this.life / this.maxLife;
    const alpha    = this.opacity * Math.sin(progress * Math.PI);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color}, ${alpha})`;
    ctx.fill();
  }
}

for (let i = 0; i < PARTICLE_COUNT; i++) {
  const p = new Particle();
  p.life = Math.random() * p.maxLife; // stagger phase
  particles.push(p);
}

// Draw connecting lines between nearby particles
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(142,235,138,${0.04 * (1 - dist / 100)})`;
        ctx.lineWidth   = 0.6;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animateParticles);
}
animateParticles();


// ─────────────────────────────────────────────────────
// 4. NAVBAR — Scroll + Mobile Toggle
// ─────────────────────────────────────────────────────
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-menu');
const navLinks  = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 40;
  navbar.classList.toggle('scrolled', scrolled);
  backToTop.classList.toggle('visible', window.scrollY > 400);
  updateActiveNav();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Active nav section highlight
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.section === current);
  });
}


// ─────────────────────────────────────────────────────
// 5. SCROLL REVEAL (Intersection Observer)
// ─────────────────────────────────────────────────────
function initScrollReveal() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  const observer  = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Trigger skill bars when skills section reveals
        if (entry.target.closest('#skills')) animateSkillBars();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}


// ─────────────────────────────────────────────────────
// 6. TYPEWRITER EFFECT
// ─────────────────────────────────────────────────────
const typewriterEl = document.getElementById('typewriter-text');
const phrases = [
  'B.Tech CSE (AI & ML) @ Galgotias University',
  'Aspiring Software Developer',
  'Python & ML Enthusiast',
  'Web Developer',
  'Problem Solver & Innovator',
];
let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;
let typeDelay   = 90;

function typeWriter() {
  const currentPhrase = phrases[phraseIndex];

  if (!isDeleting) {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentPhrase.length) {
      isDeleting = true;
      typeDelay  = 2200; // pause at full phrase
    } else {
      typeDelay = 75 + Math.random() * 40;
    }
  } else {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typeDelay = 40;
    if (charIndex === 0) {
      isDeleting   = false;
      phraseIndex  = (phraseIndex + 1) % phrases.length;
      typeDelay    = 400;
    }
  }
  setTimeout(typeWriter, typeDelay);
}


// ─────────────────────────────────────────────────────
// 7. SKILL BARS ANIMATION
// ─────────────────────────────────────────────────────
let skillsAnimated = false;

function animateSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;
  document.querySelectorAll('.skill-fill').forEach(bar => {
    const targetWidth = bar.dataset.width + '%';
    setTimeout(() => {
      bar.style.width = targetWidth;
    }, 200);
  });
}

// Also trigger on scroll when skills section is in viewport
const skillsSection = document.getElementById('skills');
window.addEventListener('scroll', () => {
  if (!skillsAnimated && skillsSection) {
    const rect = skillsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) animateSkillBars();
  }
});


// ─────────────────────────────────────────────────────
// 8. NEURAL NETWORK CANVAS (Hero)
// ─────────────────────────────────────────────────────
function drawNeuralNet() {
  const nnCanvas = document.getElementById('nn-canvas');
  if (!nnCanvas) return;
  const c = nnCanvas.getContext('2d');
  const W = nnCanvas.width;
  const H = nnCanvas.height;

  // Layer node counts
  const layers = [3, 4, 4, 2];
  const nodePositions = [];

  layers.forEach((count, li) => {
    const xPos = (li / (layers.length - 1)) * (W - 30) + 15;
    const positions = [];
    for (let n = 0; n < count; n++) {
      const yPos = ((n + 1) / (count + 1)) * H;
      positions.push({ x: xPos, y: yPos });
    }
    nodePositions.push(positions);
  });

  let phase = 0;

  function renderNN() {
    c.clearRect(0, 0, W, H);
    phase += 0.025;

    // Draw connections
    nodePositions.forEach((layer, li) => {
      if (li === nodePositions.length - 1) return;
      layer.forEach(nodeA => {
        nodePositions[li + 1].forEach(nodeB => {
          const pulse   = (Math.sin(phase + nodeA.x * 0.02) + 1) / 2;
          const alpha   = 0.08 + pulse * 0.18;
          const grd     = c.createLinearGradient(nodeA.x, nodeA.y, nodeB.x, nodeB.y);
          grd.addColorStop(0, `rgba(76,175,80,${alpha})`);
          grd.addColorStop(1, `rgba(142,235,138,${alpha * 0.5})`);
          c.beginPath();
          c.moveTo(nodeA.x, nodeA.y);
          c.lineTo(nodeB.x, nodeB.y);
          c.strokeStyle = grd;
          c.lineWidth   = 0.8;
          c.stroke();
        });
      });
    });

    // Draw nodes
    nodePositions.forEach((layer, li) => {
      layer.forEach((node, ni) => {
        const pulse  = Math.sin(phase + li * 0.8 + ni * 0.5);
        const radius = 4 + pulse * 1.5;
        const glow   = 6 + pulse * 4;

        // Glow
        const grd = c.createRadialGradient(node.x, node.y, 0, node.x, node.y, glow);
        grd.addColorStop(0, 'rgba(142,235,138,0.4)');
        grd.addColorStop(1, 'rgba(142,235,138,0)');
        c.beginPath();
        c.arc(node.x, node.y, glow, 0, Math.PI * 2);
        c.fillStyle = grd;
        c.fill();

        // Core
        c.beginPath();
        c.arc(node.x, node.y, radius, 0, Math.PI * 2);
        c.fillStyle = li === 0
          ? 'rgba(76,175,80,0.9)'
          : li === layers.length - 1
            ? 'rgba(142,235,138,0.9)'
            : 'rgba(46,125,50,0.85)';
        c.fill();
      });
    });

    requestAnimationFrame(renderNN);
  }
  renderNN();
}


// ─────────────────────────────────────────────────────
// 9. CONTACT FORM
// ─────────────────────────────────────────────────────
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const submitBtn   = document.getElementById('form-submit');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('form-name').value.trim();
    const email   = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      // Shake form fields
      [document.getElementById('form-name'),
       document.getElementById('form-email'),
       document.getElementById('form-message')].forEach(el => {
        if (!el.value.trim()) {
          el.style.borderColor = '#ff6b6b';
          el.addEventListener('input', () => { el.style.borderColor = ''; }, { once: true });
        }
      });
      return;
    }

    // Simulate sending
    const btnText   = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    btnText.style.display   = 'none';
    btnLoader.style.display = 'flex';
    submitBtn.disabled      = true;

    setTimeout(() => {
      btnText.style.display   = 'inline-flex';
      btnLoader.style.display = 'none';
      submitBtn.disabled      = false;
      formSuccess.style.display = 'flex';
      contactForm.reset();
      setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
    }, 2000);
  });
}


// ─────────────────────────────────────────────────────
// 10. PARALLAX — Hero on scroll
// ─────────────────────────────────────────────────────
const heroContent = document.querySelector('.hero-content');
const heroVisual  = document.querySelector('.hero-visual');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight) {
    if (heroContent) heroContent.style.transform = `translateY(${scrollY * 0.12}px)`;
    if (heroVisual)  heroVisual.style.transform  = `translateY(${scrollY * 0.07}px)`;
  }
}, { passive: true });


// ─────────────────────────────────────────────────────
// 11. TILT EFFECT on project & achievement cards
// ─────────────────────────────────────────────────────
function initTilt() {
  const tiltEls = document.querySelectorAll('.project-card, .achievement-card, .about-card');
  tiltEls.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect   = el.getBoundingClientRect();
      const xPct   = (e.clientX - rect.left) / rect.width  - 0.5;
      const yPct   = (e.clientY - rect.top)  / rect.height - 0.5;
      const rotX   = yPct * -8;
      const rotY   = xPct *  8;
      el.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}


// ─────────────────────────────────────────────────────
// 12. HERO CODE EDITOR TYPING ANIMATION
// ─────────────────────────────────────────────────────
function animateCodeEditor() {
  const codeLines = document.querySelectorAll('.code-line');
  codeLines.forEach((line, idx) => {
    line.style.opacity = '0';
    line.style.transform = 'translateX(-8px)';
    line.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    setTimeout(() => {
      line.style.opacity   = '1';
      line.style.transform = 'translateX(0)';
    }, 1200 + idx * 220);
  });
}


// ─────────────────────────────────────────────────────
// 13. SMOOTH SCROLL for anchor links
// ─────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ─────────────────────────────────────────────────────
// 14. SECTION NUMBER COUNTER ANIMATION (Achievements)
// ─────────────────────────────────────────────────────
function animateCounters() {
  const counters = document.querySelectorAll('.ach-number');
  counters.forEach(counter => {
    const text = counter.textContent.trim();
    if (text === '∞' || text === 'IEEE') return;
    const value = parseFloat(text.replace('+', ''));
    if (isNaN(value)) return;

    let current   = 0;
    const step    = value / 40;
    const suffix  = text.includes('+') ? '+' : '';
    const timer = setInterval(() => {
      current += step;
      if (current >= value) {
        current = value;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current) + suffix;
    }, 35);
  });
}

// Trigger counters on scroll into achievements section
const achSection = document.getElementById('achievements');
let achTriggered = false;
window.addEventListener('scroll', () => {
  if (!achTriggered && achSection) {
    const rect = achSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      achTriggered = true;
      animateCounters();
    }
  }
});


// ─────────────────────────────────────────────────────
// 15. TIMELINE DOT PULSE STAGGER
// ─────────────────────────────────────────────────────
function initTimeline() {
  const dots = document.querySelectorAll('.timeline-dot-inner');
  dots.forEach((dot, i) => {
    dot.style.animationDelay = `${i * 0.5}s`;
  });
}


// ─────────────────────────────────────────────────────
// 16. SCROLL INDICATOR HIDE
// ─────────────────────────────────────────────────────
const scrollIndicator = document.getElementById('scroll-indicator');
window.addEventListener('scroll', () => {
  if (scrollIndicator) {
    scrollIndicator.style.opacity = window.scrollY > 120 ? '0' : '1';
  }
}, { passive: true });


// ─────────────────────────────────────────────────────
// 17. HERO NAV LOGO LETTER ANIMATION
// ─────────────────────────────────────────────────────
const navLogo = document.getElementById('nav-logo-link');
if (navLogo) {
  navLogo.addEventListener('mouseenter', () => {
    navLogo.style.transform = 'scale(1.1) rotate(-3deg)';
  });
  navLogo.addEventListener('mouseleave', () => {
    navLogo.style.transform = '';
  });
  navLogo.style.transition = 'transform 0.25s ease';
  navLogo.style.display    = 'inline-block';
}


// ─────────────────────────────────────────────────────
// 18. KEYBOARD ACCESSIBILITY — Escape closes mobile nav
// ─────────────────────────────────────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  }
});


// ─────────────────────────────────────────────────────
// START — Called after loading screen hides
// ─────────────────────────────────────────────────────
function startAnimations() {
  initScrollReveal();
  initTilt();
  initTimeline();
  drawNeuralNet();
  animateCodeEditor();
  setTimeout(typeWriter, 800);
  updateActiveNav();
}

// Fallback: if loader already hidden before DOMContentLoaded
if (document.readyState === 'complete') {
  // loader handles its own timing
}
