/* Tailwind colors and fonts */
if (window.tailwind) {
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          velvet: '#2A0E16',
          burgundy: '#4A1826',
          roseDeep: '#6E2336',
          blush: '#E8B4BE',
          cream: '#FCF7EE',
          creamEdge: '#EAE0D0',
          gold: '#D4AF6A',
          goldSoft: '#EED6A3',
          ink: '#3A2326',
        },
        fontFamily: {
          display: ['"Playfair Display"', 'serif'],
          serif: ['"Cormorant Garamond"', 'serif'],
          hand: ['"Caveat"', 'cursive'],
        },
      },
    },
  };
}

/* =============================================
   1. FLOATING ROSE PETALS & GLOWING DUST CANVAS
============================================= */
const canvas = document.getElementById('atmosphereCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor(isPetal) {
    this.isPetal = isPetal;
    this.reset(true);
  }
  reset(randomY = false) {
    this.x = Math.random() * canvas.width;
    this.y = randomY ? Math.random() * canvas.height : -20;
    this.size = this.isPetal ? 5 + Math.random() * 6 : 1 + Math.random() * 2.2;
    this.vy = this.isPetal ? 0.35 + Math.random() * 0.55 : -0.12 - Math.random() * 0.25;
    this.vx = (Math.random() - 0.5) * 0.45;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = (Math.random() - 0.5) * 0.015;
    this.alpha = this.isPetal ? 0.22 + Math.random() * 0.28 : 0.18 + Math.random() * 0.35;
  }
  update() {
    this.x += this.vx + Math.sin(this.angle) * 0.2;
    this.y += this.vy;
    this.angle += this.spin;
    if (this.isPetal && this.y > canvas.height + 24) this.reset(false);
    if (!this.isPetal && this.y < -10) {
      this.y = canvas.height + 10;
      this.x = Math.random() * canvas.width;
    }
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    if (this.isPetal) {
      ctx.rotate(this.angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size, this.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(222, 145, 162, ${this.alpha})`;
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(238, 214, 163, ${this.alpha})`;
      ctx.fill();
    }
    ctx.restore();
  }
}

function initParticles() {
  const petalCount = Math.min(18, Math.floor(window.innerWidth / 65));
  const dustCount = Math.min(35, Math.floor(window.innerWidth / 38));
  particles = [
    ...Array.from({ length: petalCount }, () => new Particle(true)),
    ...Array.from({ length: dustCount }, () => new Particle(false)),
  ];
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}

/* =============================================
   2. OPEN / CLOSE & READ-ONLY PAGE FLIP LOGIC
============================================= */
const leftQuotes = [
  '“Every page holds a few quiet lines meant only for you.”',
  '“Some feelings are too soft for loud voices, so I wrote them here.”',
  '“Wherever you are, you remain my favorite place to return to.”',
  '“Turn the page whenever your heart wants to read a little more.”'
];

const entries = document.querySelectorAll('.diary-entry');
let currentPage = 0;

function openDiary() {
  const cover = document.getElementById('closedDiary');
  const openWrap = document.getElementById('openDiaryWrap');
  cover.classList.add('opening');
  setTimeout(() => {
    cover.style.display = 'none';
    openWrap.classList.add('visible');
    renderPage();
  }, 420);
}

function closeDiary() {
  const cover = document.getElementById('closedDiary');
  const openWrap = document.getElementById('openDiaryWrap');
  openWrap.classList.remove('visible');
  setTimeout(() => {
    cover.style.display = 'flex';
    void cover.offsetWidth;
    cover.classList.remove('opening');
  }, 220);
}

function renderPage(animClass = '') {
  const indicator = document.getElementById('pageIndicator');
  const counter = document.getElementById('charCounter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const leftQuote = document.getElementById('leftQuote');
  const spread = document.getElementById('diarySpread');

  entries.forEach((el, index) => {
    el.classList.toggle('active', index === currentPage);
  });

  const currentText = entries[currentPage] ? entries[currentPage].textContent.trim() : '';
  indicator.textContent = `Page ${currentPage + 1} of ${entries.length}`;
  counter.textContent = `${currentText.length} chars`;
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === entries.length - 1;
  leftQuote.textContent = leftQuotes[currentPage % leftQuotes.length];

  if (animClass) {
    spread.classList.remove('flip-next', 'flip-prev');
    void spread.offsetWidth;
    spread.classList.add(animClass);
  }
}

function nextPage() {
  if (currentPage >= entries.length - 1) return;
  currentPage += 1;
  renderPage('flip-next');
}

function prevPage() {
  if (currentPage === 0) return;
  currentPage -= 1;
  renderPage('flip-prev');
}

/* Initialize on load */
window.onload = function () {
  initParticles();
  animate();
};
