import bazghoroImg from './bazghoro.jpg';
import './style.css';
import { renderGitHubSection } from './github.js';
const MOROCCO_TIME_ZONE = 'Africa/Casablanca';
const HERO_WORDS = ['Developer', 'Designer', 'Creator', 'Builder'];
const TICKER_LINES = [
  '$ status: available_for_internships',
  '$ stack: c/cpp, typescript, docker',
  '$ focus: systems, backend, product',
];

const reducedMotionQuery = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);
const mobileQuery = window.matchMedia('(max-width: 720px)');

const delay = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

function init() {
  const nav = document.querySelector('[data-nav]');
  const tickerTime = document.querySelector('[data-local-time]');
  const tickerLine = document.querySelector('[data-status-line]');
  const grid = document.querySelector('.dot-grid');
  const revealTargets = document.querySelectorAll('[data-reveal]');
  const heroName = document.querySelector('[data-hero-name]');
  const typewriter = document.querySelector('[data-typewriter]');
  const portrait = document.querySelector('[data-portrait-image]');

  setupNav(nav);
  setupTicker(tickerTime, tickerLine);
  setupReveal(revealTargets);
  setupHeroName(heroName);
  setupTypewriter(typewriter);
  setupAmbientGrid(grid);
  setupHeroPortrait(portrait);

  renderGitHubSection('mowardan');
}

function setupNav(nav) {
  if (!nav) return;

  const updateNav = () => {
    nav.classList.toggle('site-nav--scrolled', window.scrollY > 80);
  };

  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
}

function setupTicker(timeNode, lineNode) {
  if (!timeNode || !lineNode) return;

  const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: MOROCCO_TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  let lineIndex = 0;

  const render = () => {
    timeNode.textContent = `MA ${timeFormatter.format(new Date())}`;
    lineNode.textContent = TICKER_LINES[lineIndex];
    lineIndex = (lineIndex + 1) % TICKER_LINES.length;
  };

  render();
  window.setInterval(render, 1000);
  window.setInterval(() => {
    lineNode.style.opacity = '0.45';
    window.setTimeout(() => {
      lineNode.style.opacity = '1';
    }, 120);
  }, 4000);
}

function setupReveal(targets) {
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, io) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: '0px 0px -8% 0px',
    }
  );

  targets.forEach((target) => observer.observe(target));
}

function setupHeroName(heroName) {
  if (!heroName) return;

  const lines = [...heroName.querySelectorAll('span')];
  heroName.classList.add('is-ready');

  lines.forEach((line, lineIndex) => {
    const text = line.textContent || '';
    line.textContent = '';
    line.style.setProperty('--line-delay', `${lineIndex * 220}ms`);

    [...text].forEach((char, charIndex) => {
      const charSpan = document.createElement('span');
      charSpan.className = 'hero-char';
      charSpan.style.setProperty('--char-index', String(charIndex));
      charSpan.textContent = char === ' ' ? '\u00A0' : char;
      line.appendChild(charSpan);
    });
  });
}

function setupTypewriter(typewriter) {
  if (!typewriter) return;

  const words = (typewriter.dataset.words || HERO_WORDS.join(','))
    .split(',')
    .map((word) => word.trim())
    .filter(Boolean);
  const shouldSimplify = reducedMotionQuery.matches || mobileQuery.matches;

  if (!words.length) return;

  if (shouldSimplify) {
    typewriter.textContent = words[0];
    return;
  }

  let cancelled = false;
  const typeSpeed = 72;
  const eraseSpeed = 34;
  const holdTime = 1200;

  const typeWord = async (word) => {
    for (let index = 1; index <= word.length && !cancelled; index += 1) {
      typewriter.textContent = word.slice(0, index);
      await delay(typeSpeed);
    }
  };

  const eraseWord = async (word) => {
    for (let index = word.length; index >= 0 && !cancelled; index -= 1) {
      typewriter.textContent = word.slice(0, index);
      await delay(eraseSpeed);
    }
  };

  const loop = async () => {
    while (!cancelled) {
      for (const word of words) {
        await typeWord(word);
        await delay(holdTime);
        await eraseWord(word);
      }
    }
  };

  typewriter.textContent = '';
  loop();

  if (reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener('change', () => {
      cancelled = true;
    });
  }
}

function setupAmbientGrid(grid) {
  if (!grid) return;

  if (reducedMotionQuery.matches) {
    grid.style.transform = 'translate3d(0, 0, 0)';
    return;
  }

  let scrollY = window.scrollY;
  let frame = 0;

  const updateScroll = () => {
    scrollY = window.scrollY;
  };

  const tick = (time) => {
    frame = time * 0.001;
    const driftX = Math.sin(frame * 0.22) * 2;
    const driftY = Math.cos(frame * 0.18) * 2;
    const parallaxY = scrollY * 0.3;
    grid.style.transform = `translate3d(${driftX}px, ${parallaxY + driftY}px, 0)`;
    window.requestAnimationFrame(tick);
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.requestAnimationFrame(tick);
}

function setupHeroPortrait(portrait) {
  if (!portrait) return;

  portrait.src = bazghoroImg;
  portrait.alt = 'Mohamed Amine Wardane portrait';

  const hero = portrait.closest('.hero');
  if (!hero) return;

  const applyMotion = () => {
    if (reducedMotionQuery.matches) {
      hero.style.setProperty('--portrait-x', '0px');
      hero.style.setProperty('--portrait-y', '0px');
      hero.style.setProperty('--portrait-scale', '1');
      hero.style.setProperty('--portrait-opacity', '0.34');
      return;
    }

    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const viewport =
      window.innerHeight || document.documentElement.clientHeight || 1;
    const progress = Math.min(scrollTop / (viewport * 1.15), 1);
    const mobileFactor = mobileQuery.matches ? 0.72 : 1;

    const x = progress * 92 * mobileFactor;
    const y = progress * 132 * mobileFactor;
    const scale = 1 - progress * (mobileQuery.matches ? 0.24 : 0.34);
    const opacity = 0.34 + (1 - progress) * 0.16;

    hero.style.setProperty('--portrait-x', `${x.toFixed(1)}px`);
    hero.style.setProperty('--portrait-y', `${y.toFixed(1)}px`);
    hero.style.setProperty('--portrait-scale', scale.toFixed(3));
    hero.style.setProperty('--portrait-opacity', opacity.toFixed(3));
  };

  applyMotion();
  window.addEventListener('scroll', applyMotion, { passive: true });
  window.addEventListener('resize', applyMotion);

  if (reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener('change', applyMotion);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
