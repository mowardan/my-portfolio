import bazghoroImg from './bazghoro.jpg';
import './style.css';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BentoGrid } from './components/BentoGrid.jsx';
import { AppleHello } from './components/AppleHello.jsx';
import { PortfolioTerminal } from './terminal.js';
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

const TITLE_GRAIN_BASE = 0.03;
const TITLE_GRAIN_PEAK = 0.045;

function isTitleMotionEnabled() {
  return (
    !reducedMotionQuery.matches &&
    document.documentElement.dataset.titleMotion !== 'off' &&
    document.body?.dataset.titleMotion !== 'off'
  );
}

function init() {
  const nav = document.querySelector('[data-nav]');
  const tickerTime = document.querySelector('[data-local-time]');
  const tickerLine = document.querySelector('[data-status-line]');
  const grid = document.querySelector('.dot-grid');
  const revealTargets = document.querySelectorAll('[data-reveal]');
  const heroName = document.querySelector('[data-hero-name]');
  const typewriter = document.querySelector('[data-typewriter]');
  const portrait = document.querySelector('[data-portrait-image]');

  setupAppleHello();
  setupNav(nav);
  setupTicker(tickerTime, tickerLine);
  setupReveal(revealTargets);
  setupHeroName(heroName);
  setupTypewriter(typewriter);
  setupAmbientGrid(grid);
  setupHeroPortrait(portrait);
  setupTitleMotion(heroName);
  setupMaskedTitles();

  const bentoRoot = document.getElementById('projects-bento-root');
  if (bentoRoot) {
    createRoot(bentoRoot).render(React.createElement(BentoGrid));
  }

  try {
    const term = new PortfolioTerminal();
    term.init();
  } catch (_err) {
    // terminal fallback
  }

  renderGitHubSection('mowardan');
}

let appleHelloRoot = null;

function renderAppleHelloOverlay() {
  const container = document.getElementById('apple-hello-root');
  if (!container) return;

  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  if (!appleHelloRoot) {
    appleHelloRoot = createRoot(container);
  }

  appleHelloRoot.render(
    React.createElement(AppleHello, {
      onComplete: () => {
        try {
          window.sessionStorage.setItem('hasSeenAppleHello', 'true');
        } catch {
          // ignore session storage unavailability
        }
        const aboutSection = document.getElementById('about');
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: 'instant', block: 'start' });
        } else {
          window.scrollTo(0, 0);
        }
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
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.replayAppleHello();
    });
  });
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
      threshold: 0.1,
      rootMargin: '0px 0px -5% 0px',
    }
  );

  targets.forEach((target) => {
    observer.observe(target);
  });
}

function setupMaskedTitles() {
  const titles = document.querySelectorAll('.section__title');
  if (!titles.length) return;

  titles.forEach((title) => {
    if (reducedMotionQuery.matches) return;

    const rawText = title.textContent.trim().replace(/\s+/g, ' ');
    if (!rawText) return;

    const words = rawText.split(' ');
    title.innerHTML = '';
    title.classList.add('title-masked');

    words.forEach((word, idx) => {
      const maskWrap = document.createElement('span');
      maskWrap.className = 'title-mask-wrapper';

      const wordSpan = document.createElement('span');
      wordSpan.className = 'title-mask-word';
      wordSpan.textContent = word;
      wordSpan.style.setProperty('--word-idx', String(idx));

      maskWrap.appendChild(wordSpan);
      title.appendChild(maskWrap);

      if (idx < words.length - 1) {
        title.appendChild(document.createTextNode(' '));
      }
    });
  });

  if (!('IntersectionObserver' in window) || reducedMotionQuery.matches) {
    titles.forEach((t) => t.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -30px 0px',
    }
  );

  titles.forEach((title) => observer.observe(title));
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

function setupTitleMotion(heroName) {
  if (!isTitleMotionEnabled()) return;
  if (!window.gsap || !window.ScrollTrigger) return;

  window.gsap.registerPlugin(window.ScrollTrigger);

  if (heroName) {
    heroName.classList.add('hero__title--gsap');
    setupHeroTitleMotion(heroName);
  }

  const sectionTitles = [...document.querySelectorAll('[data-title-motion]')];
  const motionTargets = [];

  sectionTitles.forEach((element) => {
    motionTargets.push({
      element,
      mode: element.dataset.titleMotion || 'words',
      focus: element.dataset.titleFocus || '',
    });
  });

  motionTargets.forEach(({ element, mode, focus }) => {
    if (element?.dataset.titleMotionReady === 'true') return;
    element.dataset.titleMotionReady = 'true';
    setupAnimatedTitle(element, mode, focus);
  });
}

function setupHeroTitleMotion(heroName) {
  if (!heroName) return;

  const lines = [...heroName.querySelectorAll(':scope > span')];
  if (!lines.length) return;

  const lineChars = lines.map((line) => [...line.querySelectorAll('.hero-char')]);
  const ghost = document.createElement('span');
  ghost.className = 'title-ghost hero-title-ghost';
  ghost.setAttribute('aria-hidden', 'true');
  ghost.innerHTML = heroName.innerHTML;
  heroName.appendChild(ghost);

  window.gsap.set(lines, {
    opacity: 0,
    y: 16,
    scale: 1.06,
    filter: 'blur(12px)',
    transformOrigin: '50% 100%',
    willChange: 'transform, opacity, filter',
  });
  window.gsap.set(lineChars.flat(), {
    opacity: 0,
    y: 18,
    scale: 1.04,
    filter: 'blur(12px)',
    willChange: 'transform, opacity, filter',
  });
  window.gsap.set(ghost, { opacity: 0 });

  const heroTl = window.gsap.timeline({ paused: true });
  let heroStarted = false;
  heroTl
    .to(lines, {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      duration: 1.1,
      ease: 'power3.out',
      stagger: 0.12,
    }, 0)
    .to(lineChars.flat(), {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      duration: 0.7,
      ease: 'power3.out',
      stagger: 0.025,
    }, 0.08)
    .to(ghost, { opacity: 0.12, duration: 0.2, ease: 'power2.out' }, 0)
    .to(ghost, { opacity: 0, duration: 0.65, ease: 'power2.out' }, 0.38)
    .to(lines[1] || lines[0], {
      scale: 1.035,
      y: -2,
      duration: 0.3,
      ease: 'power2.out',
    }, 0.58)
    .to(lines[1] || lines[0], {
      scale: 1,
      y: 0,
      duration: 0.36,
      ease: 'power3.out',
    }, 0.9);

  const playHero = () => {
    if (heroStarted) return;
    heroStarted = true;
    pulseTitleGrain();
    heroTl.play(0);
  };

  window.ScrollTrigger.create({
    trigger: heroName,
    start: 'top 86%',
    once: true,
    onEnter: playHero,
  });

  if (heroName.getBoundingClientRect().top < window.innerHeight) {
    window.requestAnimationFrame(playHero);
  }
}

function setupAnimatedTitle(element, mode, focus) {
  if (!element) return;

  const titleState = prepareTitleElement(element, mode);
  if (!titleState) return;

  const { segments, ghost } = titleState;
  const focusIndex = getFocusIndex(segments, focus, mode);
  const scrubMode = mode === 'scrub';
  const closingMode = mode === 'closing';
  const introMode = mode === 'intro';
  const heroMode = mode === 'hero';
  const baseEase = heroMode ? 'power3.out' : closingMode ? 'expo.out' : 'power3.out';
  const enterStagger = heroMode ? 0.028 : mode === 'chars' ? 0.022 : 0.038;
  const enterDuration = heroMode ? 1.18 : closingMode ? 1.45 : introMode ? 1.05 : scrubMode ? 0.95 : 1.02;
  const blurAmount = heroMode ? 12 : mode === 'chars' ? 10 : 8;
  const yAmount = heroMode ? 18 : mode === 'chars' ? 14 : 16;
  const rotateXAmount = mode === 'chars' || heroMode ? 8 : 0;

  const titleTimeline = window.gsap.timeline({ paused: true });
  const activeState = {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    scale: 1,
    rotateX: 0,
    letterSpacing: 0,
    ease: baseEase,
    duration: enterDuration,
  };
  const hiddenState = {
    opacity: 0,
    y: yAmount,
    filter: `blur(${blurAmount}px)`,
    scale: heroMode ? 1.08 : 1.03,
    rotateX: rotateXAmount,
    letterSpacing: heroMode ? '0.06em' : '0.04em',
  };
  const exitState = {
    opacity: 0.28,
    y: heroMode ? -8 : -12,
    filter: 'blur(10px)',
    scale: 0.985,
    rotateX: 0,
    ease: 'power2.inOut',
    duration: heroMode ? 0.65 : 0.55,
  };

  window.gsap.set(ghost, { opacity: 0 });

  if (heroMode) {
    const lines = segments.map((segment) => segment.node);
    window.gsap.set(element, { perspective: 1200 });
    window.gsap.set(lines, { transformOrigin: '50% 100%', willChange: 'transform, opacity, filter' });
    titleTimeline
      .to(segments.map((segment) => segment.node), {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.12,
      }, 0)
      .to(segments.flatMap((segment) => segment.chars), {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.025,
      }, 0.08)
      .to(ghost, { opacity: 0.12, duration: 0.28, ease: 'power2.out' }, 0)
      .to(ghost, { opacity: 0, duration: 0.8, ease: 'power2.out' }, 0.45)
      .to(segments[1]?.node || segments[0]?.node, {
        scale: 1.035,
        y: -2,
        duration: 0.32,
        ease: 'power2.out',
      }, 0.58)
      .to(segments[1]?.node || segments[0]?.node, {
        scale: 1,
        y: 0,
        duration: 0.38,
        ease: 'power3.out',
      }, 0.92);

    window.ScrollTrigger.create({
      trigger: element,
      start: 'top 86%',
      once: true,
      onEnter: () => {
        pulseTitleGrain();
        titleTimeline.play(0);
      },
    });

    if (element.getBoundingClientRect().top < window.innerHeight) {
      window.requestAnimationFrame(() => {
        pulseTitleGrain();
        titleTimeline.play(0);
      });
    }

    return;
  }

  const wordNodes = segments.map((segment) => segment.node);
  const charNodes = segments.flatMap((segment) => segment.chars || []);
  const revealNodes = mode === 'chars' ? charNodes : wordNodes;
  const emphasisNode = segments[focusIndex]?.node || revealNodes[Math.min(1, revealNodes.length - 1)];
  const emphasisTargets = segments[focusIndex]?.chars?.length ? segments[focusIndex].chars : [emphasisNode];

  window.gsap.set(revealNodes, hiddenState);

  const playIn = () => {
    pulseTitleGrain();
    window.gsap.killTweensOf([...new Set([...revealNodes, ...emphasisTargets, ghost].filter(Boolean))]);
    window.gsap.to(revealNodes, {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      filter: 'blur(0px)',
      duration: enterDuration,
      ease: baseEase,
      stagger: enterStagger,
    });

    window.gsap.to(emphasisTargets, {
      opacity: 1,
      y: mode === 'chars' ? -2 : -3,
      scale: 1.1,
      duration: enterDuration + 0.28,
      delay: 0.08,
      ease: 'power2.out',
      stagger: 0.02,
    });

    window.gsap.to(ghost, { opacity: 0.08, duration: 0.18, ease: 'power2.out' });
    window.gsap.to(ghost, { opacity: 0, duration: 0.7, ease: 'power2.out', delay: 0.18 });
  };

  const playOut = (velocity = 0) => {
    window.gsap.killTweensOf([...new Set([...revealNodes, ...emphasisTargets, ghost].filter(Boolean))]);
    const travel = Math.min(Math.abs(velocity) / 1600, 1);
    window.gsap.to(revealNodes, {
      opacity: 0.18,
      y: heroMode ? -6 : -10,
      scale: 0.99,
      filter: `blur(${Math.min(12, 6 + travel * 6)}px)`,
      duration: 0.45,
      ease: 'power2.inOut',
      stagger: enterStagger * 0.7,
    });
    window.gsap.to(ghost, {
      opacity: Math.min(0.16, 0.04 + travel * 0.12),
      duration: 0.08,
      ease: 'power1.out',
    });
    window.gsap.to(ghost, { opacity: 0, duration: 0.18, ease: 'power2.out', delay: 0.05 });
  };

  if (scrubMode) {
    window.gsap.timeline({
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 18%',
        scrub: 0.78,
        invalidateOnRefresh: true,
        onUpdate: (self) => updateGhostMotion(ghost, self.getVelocity()),
        onEnter: pulseTitleGrain,
        onEnterBack: pulseTitleGrain,
      },
    })
      .to(revealNodes, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
        filter: 'blur(0px)',
        ease: 'power3.out',
        stagger: enterStagger,
      }, 0)
      .to(emphasisTargets, {
        scale: 1.1,
        y: -2,
        ease: 'power2.out',
      }, 0.28)
      .to(revealNodes, {
        opacity: 0.3,
        y: -12,
        scale: 0.99,
        filter: 'blur(8px)',
        ease: 'power2.inOut',
      }, 0.92)
      .to(emphasisTargets, {
        scale: 1,
        y: 0,
        opacity: 0.36,
        ease: 'power2.out',
      }, 0.92);
    return;
  }

  window.ScrollTrigger.create({
    trigger: element,
    start: 'top 80%',
    end: 'bottom 20%',
    onEnter: playIn,
    onEnterBack: playIn,
    onLeave: (self) => playOut(self.getVelocity()),
    onLeaveBack: (self) => playOut(self.getVelocity()),
    onUpdate: (self) => updateGhostMotion(ghost, self.getVelocity()),
  });

  if (element.getBoundingClientRect().top < window.innerHeight * 0.9) {
    playIn();
  }
}

function prepareTitleElement(element, mode) {
  const originalText = (element.textContent || '').replace(/\s+/g, ' ').trim();
  if (!originalText) return null;

  element.dataset.titleText = originalText;
  element.setAttribute('aria-label', originalText);
  element.classList.add('title-motion', `title-motion--${mode}`);

  const fragment = document.createDocumentFragment();
  const segments = [];
  const tokenClass = mode === 'chars' ? 'title-segment title-segment--chars' : 'title-segment title-segment--word';
  const words = originalText.split(' ').filter(Boolean);

  words.forEach((word, wordIndex) => {
    const node = document.createElement('span');
    node.className = tokenClass;
    node.setAttribute('aria-hidden', 'true');

    const chars = [];
    if (mode === 'chars') {
      [...word].forEach((char) => {
        const charNode = document.createElement('span');
        charNode.className = 'title-char';
        charNode.setAttribute('aria-hidden', 'true');
        charNode.textContent = char === ' ' ? '\u00A0' : char;
        node.appendChild(charNode);
        chars.push(charNode);
      });
    } else {
      node.textContent = word;
    }

    fragment.appendChild(node);
    segments.push({ node, chars });

    if (wordIndex < words.length - 1) {
      fragment.appendChild(document.createTextNode(' '));
    }
  });

  element.textContent = '';
  element.appendChild(fragment);

  const ghost = element.cloneNode(true);
  ghost.className = `${element.className} title-ghost`;
  ghost.setAttribute('aria-hidden', 'true');
  ghost.removeAttribute('data-title-motion');
  ghost.removeAttribute('data-title-focus');
  ghost.removeAttribute('data-title-motion-ready');
  ghost.querySelectorAll('[aria-hidden]').forEach((node) => node.setAttribute('aria-hidden', 'true'));
  element.appendChild(ghost);

  return {
    segments,
    tokens: mode === 'chars' ? segments.flatMap((segment) => [segment.node, ...segment.chars]) : segments.map((segment) => segment.node),
    ghost,
  };
}

function getFocusIndex(segments, focus, mode) {
  if (!segments.length) return 0;
  const normalFocus = (focus || '').toLowerCase();

  if (normalFocus) {
    const matchIndex = segments.findIndex((segment) => {
      const text = (segment.node.textContent || '').toLowerCase();
      return text.includes(normalFocus);
    });

    if (matchIndex >= 0) return matchIndex;
  }

  if (mode === 'closing') return segments.length - 1;
  if (mode === 'intro') return Math.min(1, segments.length - 1);
  if (mode === 'chars') return Math.floor(segments.length / 2);
  return 0;
}

function updateGhostMotion(ghost, velocity) {
  if (!ghost) return;

  const intensity = Math.min(Math.abs(velocity) / 1800, 1);
  const opacity = Math.max(0, Math.min(0.16, intensity * 0.16));
  ghost.style.opacity = opacity.toFixed(3);
  ghost.style.transform = `translate3d(0, ${Math.min(5, intensity * 5).toFixed(1)}px, 0)`;
}

function pulseTitleGrain() {
  document.documentElement.style.setProperty('--title-grain-opacity', String(TITLE_GRAIN_PEAK));
  window.clearTimeout(pulseTitleGrain._timer);
  pulseTitleGrain._timer = window.setTimeout(() => {
    document.documentElement.style.setProperty('--title-grain-opacity', String(TITLE_GRAIN_BASE));
  }, 260);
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
    const opacity = Math.max(0, 0.48 * (1 - progress * 1.35));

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
