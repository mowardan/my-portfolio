import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Terminal,
  Shield,
  Layers,
  Box,
  Cpu,
  Lock,
  ExternalLink,
  ChevronRight,
  X,
  ArrowUpRight,
  GitBranch,
  Activity,
  CheckCircle2,
  Workflow
} from 'lucide-react';

function GithubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

const PROJECTS = [
  {
    id: 'ft-transcendence',
    categoryLabel: 'FULL-STACK WEB APPLICATION · 42 COMMON CORE',
    title: 'ft_transcendence — Secure File Sharing',
    tagline: 'Containerized multi-user file sharing platform with OAuth2, TOTP 2FA, WAF, and Vault.',
    description:
      'A full-stack web application developed collaboratively as the final project of the 42 Common Core at 1337 Coding School. Built with a React + TypeScript SPA, an Express + PostgreSQL backend, an Nginx/ModSecurity WAF reverse proxy over HTTPS, HashiCorp Vault AppRole secrets management, and a documented Public API.',
    tech: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Express',
      'PostgreSQL',
      'Docker',
      'Nginx / WAF',
      'Vault',
      'i18n / RTL',
    ],
    github: 'https://github.com/mowardan/ft_transcendence',
    live: null,
    icon: Lock,
    colSpan: 'lg:col-span-12',
    badge: '125/100 · Final 42 Project',
    meta: [
      '1337 Coding School (42 Network)',
      'Final Evaluation: 125/100',
      '~245 Hours · Team of 4',
    ],
    architecture: {
      type: 'Full-Stack Security & Service Architecture',
      steps: [
        {
          label: 'Edge & WAF Gateway',
          detail: 'Nginx reverse proxy with ModSecurity WAF, TLS termination, and rate limiting',
        },
        {
          label: 'React + TypeScript SPA',
          detail: '14-page responsive interface with i18n (EN/FR/AR + RTL) and shared apiRequest<T>() client',
        },
        {
          label: 'Express + PostgreSQL API',
          detail: 'RESTful backend with Google OAuth 2.0, TOTP 2FA, 512 MiB storage quota, and Public API keys',
        },
        {
          label: 'Secrets & Observability',
          detail: 'HashiCorp Vault AppRole integration, Prometheus/Grafana monitoring, and automated backups',
        },
      ],
      features: [
        'Email/password auth, email verification, password reset, Google OAuth 2.0, and TOTP 2FA',
        'File upload, preview, rename, download, and deletion with backend-enforced 512 MiB user quota',
        'Controlled recipient-based file sharing with view-only permissions and expiration timestamps',
        'User-scoped Public API keys with one-time reveal modal and interactive /api-docs page',
        'Full English, French, and Arabic localization with automatic dir="rtl" layout mirroring',
      ],
      contributions: [
        'Built the React + TypeScript frontend across 14 pages (Dashboard, Files, Shared Files, Profile, Settings, Auth/2FA, API Docs, Legal)',
        'Designed and implemented the reusable UI component library (Button, Input, Modal, FileCard, FileUpload, Header, Sidebar, LanguageSwitcher)',
        'Implemented frontend API integration via apiRequest<T>(), authService.ts, fileService.ts, and userService.ts',
        'Built the i18n system (EN/FR/AR) with dynamic document language/direction updates and RTL-aware layouts',
      ],
      challenges: [
        {
          challenge: 'Protecting generated API keys in the browser',
          solution: 'Implemented a one-time key-reveal modal in Settings.tsx so raw keys are never retained in browser storage.',
        },
        {
          challenge: 'Consistent multilingual & RTL presentation',
          solution: 'Synced i18next dictionaries with dynamic dir="rtl" switching and mirrored navigation, forms, and dialogs.',
        },
        {
          challenge: 'Unified API error & cookie handling',
          solution: 'Centralized credentialed requests, response parsing, and error normalization in a typed apiRequest<T>() helper.',
        },
      ],
    },
  },
  {
    id: 'linux-container',
    categoryLabel: 'SYSTEMS / KERNEL',
    title: 'Linux Container Runtime',
    tagline: 'OCI-inspired container sandbox using native Linux kernel primitives.',
    description:
      'An educational container runtime (myrun) built from scratch in C11. Directly leverages Linux kernel primitives: namespaces, cgroups v2 resource controllers, pivot_root filesystem isolation, capabilities dropping, and process sandboxing without Docker.',
    tech: ['C11', 'Linux Kernel', 'Namespaces', 'cgroups v2', 'Syscalls'],
    github: 'https://github.com/mowardan/Linux-container-runtime',
    live: null,
    icon: Cpu,
    colSpan: 'lg:col-span-8',
    badge: 'Flagship Systems',
    architecture: {
      type: 'Kernel Isolation Pipeline',
      steps: [
        { label: 'Namespace Provisioning', detail: 'Spawns child via clone(2) with CLONE_NEWPID | CLONE_NEWUTS | CLONE_NEWNS | CLONE_NEWIPC' },
        { label: 'Filesystem Sandboxing', detail: 'Mounts private rootfs and calls pivot_root() into isolated directory with /proc & /sys' },
        { label: 'cgroups v2 Enforcement', detail: 'Writes resource constraints to cgroupfs: memory.max, cpu.max, and pids.max limits' },
        { label: 'Process Execution', detail: 'execve(2) replaces the sandboxed container process with zero external runtime daemons' },
      ],
      features: [
        'Pure C11 implementation with libc only (zero external dependencies)',
        'Full cgroups v2 controller management (RAM quotas, CPU throttling, fork bomb protection)',
        'OCI Runtime Spec v1.0 compliant CLI (run, exec, state, stats, kill, delete)',
        'Live JSON container telemetry and cgroup resource consumption metrics',
      ],
    },
  },
  {
    id: 'edrlite',
    categoryLabel: 'SECURITY / ENDPOINT',
    title: 'EDRLite macOS',
    tagline: 'Lightweight Endpoint Detection & Response monitoring agent.',
    description:
      'A macOS endpoint security monitoring agent featuring cryptographic File Integrity Monitoring (FIM), anomaly-based threat scoring, forensic vaulting, and automated incident containment.',
    tech: ['Python', 'macOS', 'Security', 'Cryptographic FIM', 'Threat Scoring'],
    github: 'https://github.com/mowardan/edrlite-macos',
    live: null,
    icon: Shield,
    colSpan: 'lg:col-span-6',
    badge: 'Security Agent',
    architecture: {
      type: 'Threat Detection Loop',
      steps: [
        { label: 'Telemetry Ingestion', detail: 'Real-time observation of filesystem mutations & process spawns' },
        { label: 'SHA-256 FIM Verification', detail: 'Cryptographic hash checks against trusted state baseline' },
        { label: 'Heuristic Threat Scoring', detail: 'Composite risk scoring on abnormal binary execution & persistence' },
        { label: 'Incident Response Vault', detail: 'Isolates malicious artifacts and captures forensic snapshots' },
      ],
      features: [
        'Real-time cryptographic hash verification for core binaries',
        'Rule-based detection for unauthorized persistence mechanisms',
        'Automatic artifact quarantining into encrypted forensic vault',
        'Structured security event telemetry and incident logging',
      ],
    },
  },
  {
    id: 'minishell',
    categoryLabel: 'SYSTEMS / ARCHITECTURE',
    title: 'Minishell',
    tagline: 'Custom Unix shell engine with Abstract Syntax Tree evaluation.',
    description:
      'A complete POSIX-compliant command interpreter built in C. Features a lexer, recursive descent AST parser, bidirectional pipeline execution, I/O redirections, heredocs, and exact Bash signal handling.',
    tech: ['C', 'Unix', 'AST Parser', 'Syscalls', 'Pipelines'],
    github: 'https://github.com/mowardan/MINISHELL',
    live: null,
    icon: Terminal,
    colSpan: 'lg:col-span-6',
    badge: 'Unix Shell',
    architecture: {
      type: 'Interpreter Execution Cycle',
      steps: [
        { label: 'Lexical Analysis', detail: 'Tokenizes raw prompt string handling quotes and environment variables' },
        { label: 'Recursive Descent Parser', detail: 'Constructs an Abstract Syntax Tree (AST) representing commands & logic' },
        { label: 'Pipeline Concurrency', detail: 'Spawns sub-processes connected via pipe(2) and dup2(2) redirections' },
        { label: 'Signal Dispatcher', detail: 'Non-blocking signal propagation (SIGINT, SIGQUIT) matching Bash behavior' },
      ],
      features: [
        'Clean AST hierarchy for complex command chaining (&&, ||, ;, pipes)',
        'Zero memory leaks verified with Valgrind under all edge-case inputs',
        'Built-in commands (cd, echo, pwd, export, unset, env, exit)',
        'Multi-level heredoc parsing with variable expansion controls',
      ],
    },
  },
  {
    id: 'inception',
    categoryLabel: 'INFRASTRUCTURE / DEVOPS',
    title: 'Inception Infrastructure',
    tagline: 'Multi-container enterprise web infrastructure via Docker.',
    description:
      'Production-ready container cluster orchestrated with Docker Compose without pre-built images. Custom Alpine builds running TLS-secured Nginx, php-fpm WordPress, and MariaDB on isolated bridge networks.',
    tech: ['Docker', 'Nginx', 'MariaDB', 'DevOps', 'Alpine Linux'],
    github: 'https://github.com/mowardan/inception',
    live: null,
    icon: Box,
    colSpan: 'lg:col-span-4',
    badge: 'DevOps Stack',
    architecture: {
      type: 'Container Bridge Topology',
      steps: [
        { label: 'TLS Gateway (Nginx)', detail: 'Alpine container with TLSv1.3 termination and reverse-proxy rules' },
        { label: 'Application Tier', detail: 'Isolated WordPress + PHP-FPM container communicating over UNIX/TCP socket' },
        { label: 'Database Tier', detail: 'Hardened MariaDB instance with dedicated persistent volume mounts' },
      ],
      features: [
        'Built strictly from bare Alpine/Debian base images via custom Dockerfiles',
        'Encrypted TLS v1.2/v1.3 SSL communication with forward secrecy',
        'Data persistence across container teardown with named Docker volumes',
        'Docker health checks and restart policies for fault tolerance',
      ],
    },
  },
  {
    id: 'rag-pipelines',
    categoryLabel: 'AI / APPLIED ML',
    title: 'RAG Vector Pipelines',
    tagline: 'Contextual AI search engine with high-dimensional vector embeddings.',
    description:
      'Semantic document retrieval architecture integrating OpenAI language models with Pinecone vector indices for context-aware Retrieval-Augmented Generation across campus knowledge repositories.',
    tech: ['Python', 'Pinecone', 'Vector DB', 'LangChain', 'FastAPI'],
    github: 'https://github.com/gouomar/1337_chat',
    live: 'https://1337-chat.vercel.app',
    icon: Layers,
    colSpan: 'lg:col-span-4',
    badge: 'AI Search',
    architecture: {
      type: 'Retrieval Augmented Cycle',
      steps: [
        { label: 'Chunking & Embedding', detail: 'Converts unstructured documents into 1536-dim vector embeddings' },
        { label: 'Cosine Search', detail: 'Fast k-NN similarity lookup across Pinecone vector clusters' },
        { label: 'Augmented Context', detail: 'Injects relevant corpus chunks into dynamic LLM prompts' },
      ],
      features: [
        'Sub-100ms vector similarity lookup using Pinecone indexes',
        'Dynamic conversational history buffer with relevance ranking',
        'Interactive live chat interface deployed on Vercel',
        'Token-optimized context injection minimizing latency',
      ],
    },
  },
  {
    id: 'ba3bou3',
    categoryLabel: 'PRODUCT / FULL STACK',
    title: 'Ba3bou3 Learning Platform',
    tagline: 'Curriculum visualizer & student roadmap portal for 42.',
    description:
      'Curriculum progression platform for 42 students. Integrates OAuth2 with the official 42 Intra API, generating dynamic Mermaid-based project dependency graphs and interactive architecture nodes.',
    tech: ['42 Intra API', 'OAuth2', 'Mermaid.js', 'React', 'Node.js'],
    github: 'https://github.com/gouomar/ka3kou3_v2',
    live: 'https://www.ba3bou3.me/login',
    icon: Workflow,
    colSpan: 'lg:col-span-4',
    badge: 'Web App',
    architecture: {
      type: 'OAuth & Graph Visualizer',
      steps: [
        { label: 'OAuth2 Handshake', detail: 'Authenticates student identity via 42 Intra API with JWT session tokens' },
        { label: 'Curriculum Parsing', detail: 'Fetches real-time project grades, Blackhole dates, and XP milestones' },
        { label: 'Graph Generation', detail: 'Renders clickable interactive Mermaid architecture nodes' },
      ],
      features: [
        'Official 42 Intra API OAuth2 single sign-on authentication',
        'Interactive DAG visualizer showing prerequisites and unlock paths',
        'Live student progression calculation with Blackhole warning radar',
        'Responsive mobile-friendly interface designed for peer learners',
      ],
    },
  },
];

export function BentoGrid() {
  const [mousePositions, setMousePositions] = useState({});
  const [selectedProject, setSelectedProject] = useState(null);

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll while modal is open
  useEffect(() => {
    if (selectedProject) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [selectedProject]);

  const handleMouseMove = (e, id) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePositions((prev) => ({ ...prev, [id]: { x, y } }));
  };

  return (
    <div className="w-full">
      {/* ─── Apple iPhone 15 Pro Style Bento Grid ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
        {PROJECTS.map((project) => {
          const Icon = project.icon;
          const pos = mousePositions[project.id] || { x: 0, y: 0 };

          return (
            <article
              key={project.id}
              onMouseMove={(e) => handleMouseMove(e, project.id)}
              onClick={() => setSelectedProject(project)}
              className={`group relative rounded-none p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-300 ${project.colSpan} bg-white border border-zinc-200/90 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1`}
              style={{
                boxShadow: '0 1px 3px rgba(0,0,0,0.03), 0 12px 28px -10px rgba(0,0,0,0.05)',
              }}
            >
              {/* Radial Cursor Spotlight Glow */}
              <div
                className="pointer-events-none absolute -inset-px rounded-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(550px circle at ${pos.x}px ${pos.y}px, rgba(67, 56, 202, 0.08), transparent 75%)`,
                }}
              />

              {/* Background ambient technical square grid pattern */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06] group-hover:opacity-[0.10] transition-opacity"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />

              {/* Card Header: Category + Badges */}
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-none bg-zinc-100/90 border border-zinc-200/70 flex items-center justify-center text-zinc-800 group-hover:text-indigo-600 group-hover:border-indigo-200 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold tracking-wider text-zinc-500 uppercase">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-none text-[10px] font-mono font-medium tracking-tight bg-zinc-100 text-zinc-700 border border-zinc-200/60 group-hover:bg-indigo-50 group-hover:text-indigo-700 group-hover:border-indigo-100 transition-colors">
                    {project.badge}
                  </span>
                </div>

                {/* Title & Tagline with Apple-style typographic polish */}
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 group-hover:text-indigo-950 transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-zinc-600 line-clamp-2 mb-4 leading-relaxed">
                  {project.tagline}
                </p>

                {/* Architecture & Achievement Preview for ft_transcendence */}
                {project.id === 'ft-transcendence' && (
                  <div className="my-4 space-y-3">
                    {project.meta && (
                      <div className="flex flex-wrap items-center gap-2">
                        {project.meta.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center px-2.5 py-1 rounded-[2px] text-[11px] font-mono bg-indigo-50/80 text-indigo-700 border border-indigo-200/70 font-medium"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div className="p-3 rounded-none bg-zinc-50/90 border border-zinc-200/80">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-indigo-600 font-semibold block mb-1">
                          Frontend (My Focus)
                        </span>
                        <p className="text-xs font-semibold text-zinc-900">React + TypeScript SPA</p>
                        <p className="text-[11px] text-zinc-600 mt-0.5 leading-relaxed">
                          14 pages, reusable UI kit, EN/FR/AR i18n &amp; RTL mirroring
                        </p>
                      </div>
                      <div className="p-3 rounded-none bg-zinc-50/90 border border-zinc-200/80">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-semibold block mb-1">
                          Backend &amp; Auth
                        </span>
                        <p className="text-xs font-semibold text-zinc-900">Express + PostgreSQL</p>
                        <p className="text-[11px] text-zinc-600 mt-0.5 leading-relaxed">
                          Google OAuth 2.0, TOTP 2FA, 512 MiB quota, Public API
                        </p>
                      </div>
                      <div className="p-3 rounded-none bg-zinc-50/90 border border-zinc-200/80">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-semibold block mb-1">
                          Security &amp; Infra
                        </span>
                        <p className="text-xs font-semibold text-zinc-900">Nginx WAF + Vault</p>
                        <p className="text-[11px] text-zinc-600 mt-0.5 leading-relaxed">
                          ModSecurity TLS proxy, AppRole secrets, Grafana/Prometheus
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Real terminal output for Linux Container Runtime (myrun) */}
                {project.id === 'linux-container' && (
                  <div className="my-4 p-4 rounded-none bg-zinc-950 text-zinc-300 font-mono text-xs border border-zinc-800/90 shadow-inner overflow-hidden">
                    <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-zinc-800 text-[11px] text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <span className="text-zinc-200 font-semibold">myrun</span> (C11 / Linux ABI)
                      </span>
                      <span className="text-xs text-zinc-500 font-mono">PID: 48215</span>
                    </div>
                    <div className="space-y-1.5 text-[11.5px] leading-relaxed">
                      <p className="text-zinc-200">
                        <span className="text-emerald-400 font-bold">$</span> sudo ./bin/myrun run --id container-01 --rootfs /tmp/alpine-rootfs -m 256M --pids 64 /bin/sh
                      </p>
                      <p className="text-emerald-400/90 pl-3">
                        [INFO ] Spawning container 'container-01' in isolated namespaces...
                      </p>
                      <p className="text-zinc-400 pl-3">
                        [INFO ] cgroups v2 applied: memory.max=256M, pids.max=64
                      </p>
                      <p className="text-zinc-400 pl-3">
                        [INFO ] pivot_root into /tmp/alpine-rootfs complete (/proc, /sys mounted)
                      </p>
                      <p className="text-indigo-300 font-semibold pt-1">
                        / # uname -a &amp;&amp; id
                      </p>
                      <p className="text-zinc-400 pl-3">
                        Linux myrun-box 6.8.0 #1 SMP x86_64 Linux | uid=0(root) gid=0(root)
                      </p>
                    </div>
                  </div>
                )}

                {/* Mini Telemetry visual for EDRLite macOS */}
                {project.id === 'edrlite' && (
                  <div className="my-3.5 p-3 rounded-none bg-zinc-50/90 border border-zinc-200/80 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-zinc-700">FIM Watcher: Active</span>
                    </div>
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[10px] font-semibold">
                      THREAT SCORE: 0.00
                    </span>
                  </div>
                )}
              </div>

              {/* Card Footer: Tech tags + Inspect button */}
              <div className="relative z-10 pt-4 mt-2 border-t border-zinc-200/60">
                <div className="flex flex-wrap items-center gap-1.5 mb-4">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-[2px] text-[11px] font-mono bg-zinc-100/90 text-zinc-700 border border-zinc-200/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="inline-flex items-center gap-1 text-indigo-600 font-semibold group-hover:translate-x-0.5 transition-transform">
                    <span>Inspect Architecture</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>

                  <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-[2px] text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-[2px] text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}

        {/* ─── Apple / Editorial Bento Stat Card (Inspired by reference picture) ─── */}
        <article className="relative rounded-none p-6 sm:p-7 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-950 text-white lg:col-span-4 border border-zinc-800 shadow-xl">
          <div className="relative z-10">
            <div className="flex items-center justify-between text-zinc-400 font-mono text-xs mb-4">
              <span className="font-serif italic text-zinc-500">[ Core Specs ]</span>
              <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available 2026
              </span>
            </div>

            <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
              Systems &amp; <span className="font-serif italic text-indigo-300 font-normal">Kernel</span> Focus
            </h4>
            <p className="text-xs font-mono text-zinc-400 leading-relaxed mb-6">
              Trained at 1337 Coding School (42 Network). Specialized in memory isolation, Unix concurrency, and cryptographic endpoint telemetry.
            </p>

            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="p-3 rounded-none bg-white/5 border border-white/10">
                <span className="block text-2xl font-black text-white font-mono">100%</span>
                <span className="text-[11px] font-mono text-zinc-400">Zero-Leak C Clean Code</span>
              </div>
              <div className="p-3 rounded-none bg-white/5 border border-white/10">
                <span className="block text-2xl font-black text-indigo-400 font-mono">POSIX</span>
                <span className="text-[11px] font-mono text-zinc-400">Deep Unix Standards</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-5 mt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400">
            <span>Mohamed Amine Wardane</span>
            <span className="text-indigo-400 flex items-center gap-1">
              <span>github.com/mowardan</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </article>
      </div>

      {/* ─── Interactive Architecture Deep-Dive Modal Drawer (Apple Sheet Style) ─── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} Architecture Details`}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 bg-zinc-950/65 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              key="project-modal-card"
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-none p-6 sm:p-8 shadow-2xl border border-zinc-200/90 text-zinc-900 my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-100">
                <div className="pr-2">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-none text-[10.5px] font-mono font-semibold tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase">
                      {selectedProject.categoryLabel}
                    </span>
                    <span className="text-zinc-300">·</span>
                    <span className="text-[11px] font-mono text-zinc-500 font-medium">
                      {selectedProject.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 mt-1.5 font-medium leading-relaxed">
                    {selectedProject.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="flex-shrink-0 w-8 h-8 rounded-none bg-zinc-100 hover:bg-zinc-200/80 text-zinc-500 hover:text-zinc-900 flex items-center justify-center transition-colors cursor-pointer border border-zinc-200/60"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="py-5 space-y-6">
                {/* Description Summary */}
                <div className="space-y-2.5">
                  <p className="text-xs sm:text-[13px] text-zinc-700 leading-relaxed bg-zinc-50/80 p-3.5 rounded-none border border-zinc-200/60">
                    {selectedProject.description}
                  </p>
                  {selectedProject.meta && (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.meta.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-[2px] text-[11px] font-mono bg-indigo-50/80 text-indigo-700 border border-indigo-200/70 font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Architecture Pipeline Stages - Clean Minimal Timeline */}
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-3.5 flex items-center gap-2">
                    <GitBranch className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Architecture &amp; Execution Pipeline</span>
                  </h4>

                  <div className="relative pl-6 space-y-4 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-zinc-200">
                    {selectedProject.architecture.steps.map((step, idx) => (
                      <div key={step.label} className="relative group">
                        {/* Number Dot Bead */}
                        <div className="absolute -left-6 top-0 w-[22px] h-[22px] rounded-full bg-white border border-zinc-300 text-zinc-700 font-mono text-[10px] font-bold flex items-center justify-center shadow-xs group-hover:border-indigo-500 group-hover:text-indigo-600 transition-colors">
                          {idx + 1}
                        </div>
                        <div>
                          <span className="text-xs font-mono font-bold text-zinc-900 block tracking-tight">
                            {step.label}
                          </span>
                          <span className="text-xs text-zinc-600 mt-0.5 block leading-relaxed">
                            {step.detail}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Engineering Highlights */}
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Engineering Accomplishments</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.architecture.features.map((feat) => (
                      <div
                        key={feat}
                        className="p-2.5 rounded-none bg-zinc-50/70 border border-zinc-200/60 flex items-start gap-2 text-xs text-zinc-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Individual Contributions (when present) */}
                {selectedProject.architecture.contributions && (
                  <div>
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-3">
                      My Individual Contributions
                    </h4>
                    <div className="space-y-2">
                      {selectedProject.architecture.contributions.map((item) => (
                        <div
                          key={item}
                          className="p-2.5 rounded-none bg-zinc-50/70 border border-zinc-200/60 flex items-start gap-2 text-xs text-zinc-700 leading-relaxed"
                        >
                          <ChevronRight className="w-3.5 h-3.5 text-indigo-600 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technical Challenges & Solutions (when present) */}
                {selectedProject.architecture.challenges && (
                  <div>
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-3">
                      Technical Challenges &amp; Solutions
                    </h4>
                    <div className="space-y-2.5">
                      {selectedProject.architecture.challenges.map((item) => (
                        <div
                          key={item.challenge}
                          className="p-3 rounded-none bg-zinc-50/70 border border-zinc-200/60 text-xs leading-relaxed"
                        >
                          <span className="font-semibold text-zinc-900 block">
                            {item.challenge}
                          </span>
                          <span className="text-zinc-600 mt-0.5 block">
                            {item.solution}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technologies */}
                <div>
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-bold mb-2.5">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-[2px] text-[11px] font-mono bg-zinc-100 text-zinc-800 border border-zinc-200/80 font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-3 text-xs">
                <span className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
                  <kbd className="px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-700 border border-zinc-200 text-[10px]">
                    ESC
                  </kbd>
                  <span>to close</span>
                </span>

                <div className="flex items-center gap-2">
                  {selectedProject.live && (
                    <a
                      href={selectedProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-none text-xs font-mono font-bold bg-white text-zinc-800 border border-zinc-300 hover:bg-zinc-50 transition-colors shadow-xs"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  )}
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none text-xs font-mono font-bold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors shadow-xs"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
