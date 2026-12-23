import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../projects.js';
import { ScrambleText } from './ScrambleText.jsx';
import { ScrollFade } from './ScrollFade.jsx';
import { TactileButton } from './TactileButton.jsx';
import { Ticket } from './Ticket.jsx';

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const FEATURED_FOCUS = [
  {
    label: 'Frontend (My Focus)',
    value: 'React + TypeScript SPA',
    desc: '14 pages, reusable UI kit, EN/FR/AR i18n & RTL mirroring',
  },
  {
    label: 'Backend & Auth',
    value: 'Express + PostgreSQL',
    desc: 'Google OAuth 2.0, TOTP 2FA, 512 MiB quota, Public API',
  },
  {
    label: 'Security & Infra',
    value: 'Nginx WAF + Vault',
    desc: 'ModSecurity TLS proxy, AppRole secrets, Grafana/Prometheus',
  },
];

function GithubIcon({ size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function ProjectPreview({ project }) {
  if (project.id === 'linux-container') {
    return (
      <div className="code-block" aria-label="Example myrun terminal session">
        <div className="code-block__bar">
          <span>
            <span className="code-block__dot" aria-hidden="true" />
            <strong>myrun</strong> (C11 / Linux ABI)
          </span>
          <span>PID 48215</span>
        </div>
        <p>
          <span className="c-red">$</span>{' '}
          <span className="c-white">
            sudo ./bin/myrun run --id container-01 --rootfs /tmp/alpine-rootfs -m 256M --pids 64
            /bin/sh
          </span>
        </p>
        <p className="c-red">[INFO ] Spawning container &apos;container-01&apos; in isolated namespaces...</p>
        <p className="c-dim">[INFO ] cgroups v2 applied: memory.max=256M, pids.max=64</p>
        <p className="c-dim">
          [INFO ] pivot_root into /tmp/alpine-rootfs complete (/proc, /sys mounted)
        </p>
        <p>
          <span className="c-red">/ #</span> <span className="c-white">uname -a &amp;&amp; id</span>
        </p>
        <p className="c-dim">
          Linux myrun-box 6.8.0 #1 SMP x86_64 Linux | uid=0(root) gid=0(root)
        </p>
      </div>
    );
  }

  if (project.id === 'edrlite') {
    return (
      <div className="telemetry">
        <span className="telemetry__status">FIM Watcher: Active</span>
        <span className="telemetry__score">Threat score: 0.00</span>
      </div>
    );
  }

  return null;
}

function FeaturedProject({ project, onOpen }) {
  return (
    <article className="project-card project-card--featured">
      <div className="project-card__top">
        <span className="project-card__index">P.01 / Featured</span>
        <span className="project-card__category">{project.categoryLabel}</span>
        <span className="project-card__badge">{project.badge}</span>
      </div>

      <div className="featured__grid">
        <div className="featured__main">
          <h3 className="project-card__title">
            <button
              type="button"
              className="project-card__title-btn"
              onClick={() => onOpen(project)}
              aria-haspopup="dialog"
            >
              {project.title}
            </button>
          </h3>
          <p className="project-card__tagline">{project.tagline}</p>

          <div className="featured__meta">
            {project.meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="featured__focus">
            {FEATURED_FOCUS.map((cell) => (
              <div className="featured__focus-cell" key={cell.label}>
                <span className="featured__focus-label">{cell.label}</span>
                <span className="featured__focus-value">{cell.value}</span>
                <p className="featured__focus-desc">{cell.desc}</p>
              </div>
            ))}
          </div>

          <div className="featured__notes">
            <div>
              <span className="featured__note-label">My contribution</span>
              <p className="featured__note-text">
                Led the frontend: 14 pages, a reusable UI kit, typed API services and EN/FR/AR i18n
                with RTL mirroring.
              </p>
            </div>
            <div>
              <span className="featured__note-label">Technical challenge</span>
              <p className="featured__note-text">
                Keeping generated API keys out of browser storage with a one-time reveal modal
                while unifying credentialed API errors.
              </p>
            </div>
          </div>

          <ul className="tech-list" aria-label="Technologies">
            {project.tech.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <aside className="featured__aside" aria-label="Project summary">
          <Ticket
            className="eval-ticket"
            foil
            ariaLabel="Final evaluation pass: 125 out of 100 for ft_transcendence, 42 Common Core, team of 4, approximately 245 hours"
            body={
              <>
                <div className="eval-ticket__meta">
                  <span>Final evaluation</span>
                  <span>1337 · 42 Network</span>
                </div>
                <div className="eval-ticket__score">
                  <ScrambleText
                    className="eval-ticket__number"
                    startOnView
                    intervalMs={44}
                    holdMs={360}
                  >
                    125
                  </ScrambleText>
                  <small>/100</small>
                </div>
                <p className="eval-ticket__caption">ft_transcendence · 42 Common Core</p>
              </>
            }
            stub={
              <>
                <div className="eval-ticket__stub-cell">
                  <span>Team</span>
                  <strong>of 4</strong>
                </div>
                <div className="eval-ticket__barcode" aria-hidden="true" />
                <div className="eval-ticket__stub-cell eval-ticket__stub-cell--right">
                  <span>Effort</span>
                  <strong>~245 h</strong>
                </div>
              </>
            }
          />

          <ul className="featured__facts">
            <li>1337 Coding School (42 Network)</li>
            <li>Full-stack secure file sharing platform</li>
            <li>Team of 4 · ~245 hours</li>
            <li>React + TypeScript · Express · PostgreSQL</li>
          </ul>

          <div className="featured__aside-actions">
            <TactileButton
              variant="red"
              full
              onClick={() => onOpen(project)}
              aria-haspopup="dialog"
              icon={<ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />}
            >
              Inspect architecture
            </TactileButton>
            <div className="featured__aside-links">
              <a
                className="project-card__link"
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} repository on GitHub`}
              >
                <GithubIcon /> View repository
              </a>
              <span className="project-card__link" aria-hidden="true">
                Full case study inside
              </span>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <article className="project-card">
      <div className="project-card__top">
        <span className="project-card__index">P.{String(index).padStart(2, '0')}</span>
        <span className="project-card__category">{project.categoryLabel}</span>
        <span className="project-card__badge">{project.badge}</span>
      </div>

      <h3 className="project-card__title">
        <button
          type="button"
          className="project-card__title-btn"
          onClick={() => onOpen(project)}
          aria-haspopup="dialog"
        >
          {project.title}
        </button>
      </h3>
      <p className="project-card__tagline">{project.tagline}</p>

      <ProjectPreview project={project} />

      <div className="project-card__footer">
        <ul className="tech-list" aria-label="Technologies">
          {project.tech.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="project-card__links">
          <button
            type="button"
            className="text-link"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
          >
            <span>Inspect architecture</span>
            <span aria-hidden="true">↗</span>
          </button>

          <span className="project-card__link-group">
            {project.live && (
              <a
                className="project-card__link"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                Live demo <span aria-hidden="true">↗</span>
              </a>
            )}
            <a
              className="project-card__link"
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} repository on GitHub`}
            >
              <GithubIcon /> GitHub
            </a>
          </span>
        </div>
      </div>
    </article>
  );
}

function ProjectModal({ project, index, onClose, panelRef, closeButtonRef }) {
  const { architecture } = project;
  const number = String(index).padStart(2, '0');

  return (
    <motion.div
      key="project-modal-backdrop"
      className="project-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: REDUCED_MOTION ? 0 : 0.2 }}
      onClick={onClose}
    >
      <motion.div
        key="project-modal-panel"
        ref={panelRef}
        className="project-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: REDUCED_MOTION ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: REDUCED_MOTION ? 0 : 10 }}
        transition={{ duration: REDUCED_MOTION ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-modal__head">
          <div>
            <p className="project-modal__kicker">
              <span>P.{number}</span>
              <span>{project.categoryLabel}</span>
              <span>· {project.badge}</span>
            </p>
            <h3 className="project-modal__title" id="project-modal-title">
              {project.title}
            </h3>
            <p className="project-modal__tagline">{project.tagline}</p>
          </div>
          <button
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close project details"
            ref={closeButtonRef}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <ScrollFade
          className="project-modal__viewport"
          fadeColor="var(--off)"
          maxFadeHeight={40}
        >
        <div className="project-modal__body">
          <div>
            <p className="project-modal__desc">{project.description}</p>
            {project.meta && (
              <div className="project-modal__meta">
                {project.meta.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            )}
          </div>

          <section>
            <h4 className="project-modal__label">
              Architecture &amp; execution pipeline <span>/ {architecture.type}</span>
            </h4>
            <ol className="project-modal__steps">
              {architecture.steps.map((step, stepIndex) => (
                <li className="project-step" key={step.label}>
                  <span className="project-step__num" aria-hidden="true">
                    {String(stepIndex + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <span className="project-step__label">{step.label}</span>
                    <span className="project-step__detail">{step.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h4 className="project-modal__label">Engineering accomplishments</h4>
            <div className="project-modal__grid">
              {architecture.features.map((feature) => (
                <div className="project-modal__item" key={feature}>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </section>

          {architecture.contributions && (
            <section>
              <h4 className="project-modal__label">My individual contributions</h4>
              <div className="project-modal__list">
                {architecture.contributions.map((item) => (
                  <div className="project-modal__item" key={item}>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {architecture.challenges && (
            <section>
              <h4 className="project-modal__label">Technical challenges &amp; solutions</h4>
              <div className="project-modal__challenges">
                {architecture.challenges.map((item) => (
                  <div className="project-challenge" key={item.challenge}>
                    <span className="project-challenge__q">{item.challenge}</span>
                    <span className="project-challenge__a">{item.solution}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <h4 className="project-modal__label">Technology stack</h4>
            <ul className="tech-list" aria-label="Technologies">
              {project.tech.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </section>
        </div>
        </ScrollFade>

        <div className="project-modal__foot">
          <span className="project-modal__hint">
            <kbd className="kbd">Esc</kbd>
            <span>to close</span>
          </span>

          <div className="project-modal__actions">
            {project.live && (
              <a
                className="btn btn--outline-dark"
                href={project.live}
                target="_blank"
                rel="noreferrer"
              >
                <span>Live demo</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <TactileButton
              href={project.github}
              target="_blank"
              rel="noreferrer"
              variant="red"
              icon={<ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />}
            >
              View repository
            </TactileButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function BentoGrid() {
  const [selectedProject, setSelectedProject] = useState(null);
  const panelRef = useRef(null);
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!selectedProject) return undefined;

    lastFocusedRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        return;
      }
      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = [
        ...panel.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ),
      ].filter((element) => element.offsetParent !== null);

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('modal-open');
      if (lastFocusedRef.current && document.contains(lastFocusedRef.current)) {
        lastFocusedRef.current.focus?.();
      }
    };
  }, [selectedProject]);

  const [featured, ...rest] = PROJECTS;
  const selectedIndex = selectedProject
    ? PROJECTS.findIndex((project) => project.id === selectedProject.id) + 1
    : 0;

  return (
    <div className="projects-wrap">
      <FeaturedProject project={featured} onOpen={setSelectedProject} />

      <div className="projects-grid">
        {rest.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index + 2}
            onOpen={setSelectedProject}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            index={selectedIndex}
            onClose={() => setSelectedProject(null)}
            panelRef={panelRef}
            closeButtonRef={closeButtonRef}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
