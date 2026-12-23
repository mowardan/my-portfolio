import bazghoroImg from './bazghoro.jpg';
import './style.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BentoGrid } from './components/BentoGrid.jsx';
import { AppleHello } from './components/AppleHello.jsx';
import { AboutSignature } from './components/AboutSignature.jsx';
import { ContactActions } from './components/ContactActions.jsx';
import { ContactStamp } from './components/ContactStamp.jsx';
import { animateScramble } from './fx/scramble.js';
import { PortfolioTerminal } from './terminal.js';
import { renderGitHubSection } from './github.js';

document.documentElement.classList.add('js-ready');

const MOROCCO_TIME_ZONE = 'Africa/Casablanca';
const TICKER_LINES = [
  '$ status: available_for_internships',
  '$ stack: c / c++ · typescript · python · docker',
  '$ focus: systems · backend · infrastructure',
];

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

let appleHelloRoot = null;
let appleHelloInstance = 0;

function scrollToTopInstant() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch {
    window.scrollTo(0, 0);
  }
}

function init() {
  setupAppleHello();
  setupNav();
  setupScrollState();
  setupTicker();
  setupReveal();
  setupHeroTitle();
  setupHeroScramble();
  setupPortrait();

  const bentoRoot = document.getElementById('projects-bento-root');
  if (bentoRoot) {
    createRoot(bentoRoot).render(React.createElement(BentoGrid));
  }

  const signatureRoot = document.getElementById('about-signature-root');
  if (signatureRoot) {
    createRoot(signatureRoot).render(React.createElement(AboutSignature));
  }

  const contactActionsRoot = document.getElementById('contact-actions-root');
  if (contactActionsRoot) {
    createRoot(contactActionsRoot).render(React.createElement(ContactActions));
  }

  const contactStampRoot = document.getElementById('contact-stamp-root');
  if (contactStampRoot) {
    createRoot(contactStampRoot).render(React.createElement(ContactStamp));
  }

  try {
    const term = new PortfolioTerminal();
    term.init();
  } catch (_err) {
    // Terminal is an optional enhancement — never block the page.
  }

  renderGitHubSection('mowardan');
}

/* ── Hello intro ─────────────────────────────────────────── */
function renderAppleHelloOverlay() {
  const container = document.getElementById('apple-hello-root');
  if (!container) return;

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  scrollToTopInstant();

  if (!appleHelloRoot) {
    appleHelloRoot = createRoot(container);
  }

  appleHelloInstance += 1;

  appleHelloRoot.render(
    React.createElement(AppleHello, {
      key: `hello-${appleHelloInstance}`,
      onComplete: () => {
        try {
          window.sessionStorage.setItem('hasSeenAppleHello', 'true');
        } catch {
          // ignore session storage unavailability
        }
        scrollToTopInstant();
        if (window.location.hash) {
          try {
            history.replaceState(
              null,
              '',
              window.location.pathname + window.location.search
            );
          } catch {
            // ignore history state exceptions
          }
        }
        window.requestAnimationFrame(() => {
          window.dispatchEvent(new Event('scroll'));
          window.dispatchEvent(new Event('intro:complete'));
        });
      },
    })
  );
}

function setupAppleHello() {
  renderAppleHelloOverlay();

  window.replayAppleHello = () => {
    renderAppleHelloOverlay();
  };

  document.querySelectorAll('[data-replay-hello]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      window.replayAppleHello();
    });
  });
}

/* ── Navigation + mobile menu ────────────────────────────── */
function setupNav() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  const label = document.querySelector('[data-menu-label]');
  if (!toggle || !menu) return;

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
    if (label) label.textContent = open ? 'Close' : 'Menu';
  };

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll('[data-menu-link]').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) setMenu(false);
  });
}

/* ── Header state, progress bar + active section ─────────── */
function setupScrollState() {
  const header = document.querySelector('[data-nav]');
  const sections = ['about', 'skills', 'projects', 'github', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = [...document.querySelectorAll('[data-nav-link]')];
  if (!header) return;

  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;

    header.classList.toggle('is-scrolled', scrollY > 20);
    const progress = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
    header.style.setProperty('--scroll-progress', progress.toFixed(4));

    const headerHeight =
      parseFloat(getComputedStyle(doc).getPropertyValue('--header-h')) || 98;
    const probe = scrollY + headerHeight + window.innerHeight * 0.35;

    let currentId = '';
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + scrollY;
      if (top <= probe) currentId = section.id;
    });

    if (maxScroll > 0 && scrollY >= maxScroll - 4) {
      currentId = sections[sections.length - 1]?.id || currentId;
    }

    navLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
}

/* ── Local time + rotating status line ───────────────────── */
function setupTicker() {
  const timeNode = document.querySelector('[data-local-time]');
  const lineNode = document.querySelector('[data-status-line]');

  if (timeNode) {
    const timeFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: MOROCCO_TIME_ZONE,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const renderTime = () => {
      timeNode.textContent = `MA ${timeFormatter.format(new Date())}`;
    };
    renderTime();
    window.setInterval(renderTime, 1000);
  }

  if (lineNode) {
    let lineIndex = 0;
    let cancelScramble = null;
    lineNode.textContent = TICKER_LINES[lineIndex];
    window.setInterval(() => {
      lineIndex = (lineIndex + 1) % TICKER_LINES.length;
      if (cancelScramble) cancelScramble();
      cancelScramble = animateScramble(lineNode, TICKER_LINES[lineIndex], {
        intervalMs: 24,
      });
    }, 4200);
  }
}

/* ── Scroll reveal ───────────────────────────────────────── */
function setupReveal() {
  const targets = [...document.querySelectorAll('[data-reveal]')];
  if (!targets.length) return;

  if (reducedMotionQuery.matches || !('IntersectionObserver' in window)) {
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
      threshold: 0.08,
      rootMargin: '0px 0px -6% 0px',
    }
  );

  targets.forEach((target) => observer.observe(target));
}

/* ── Hero name: per-character reveal ─────────────────────── */
function setupHeroTitle() {
  const title = document.querySelector('[data-hero-title]');
  if (!title) return;

  title.querySelectorAll('[data-hero-line]').forEach((line) => {
    const text = line.textContent || '';
    line.textContent = '';
    [...text].forEach((char, index) => {
      const span = document.createElement('span');
      span.className = 'hero__char';
      span.style.setProperty('--i', String(index));
      span.textContent = char === ' ' ? '\u00A0' : char;
      line.appendChild(span);
    });
  });
}

/* ── Hero eyebrow: scramble in once the intro clears ─────── */
function setupHeroScramble() {
  const targets = [...document.querySelectorAll('[data-scramble]')];
  if (!targets.length) return;

  window.addEventListener('intro:complete', () => {
    targets.forEach((target) => {
      const text = target.getAttribute('data-scramble') || '';
      if (!text) return;
      const delay = Number(target.getAttribute('data-scramble-delay') || 0);
      if (target._cancelScramble) target._cancelScramble();
      target._cancelScramble = animateScramble(target, text, {
        initialDelay: delay,
        intervalMs: 34,
      });
    });
  });
}

/* ── Portrait ────────────────────────────────────────────── */
function setupPortrait() {
  const portrait = document.querySelector('[data-portrait-image]');
  if (!portrait) return;
  portrait.src = bazghoroImg;
  portrait.alt = 'Portrait of Mohamed Amine Wardane';
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
