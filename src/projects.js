export const PROJECTS = [
  {
    id: 'ft-transcendence',
    categoryLabel: 'FULL-STACK WEB APPLICATION · 42 COMMON CORE',
    title: 'ft_transcendence — Secure File Sharing',
    tagline:
      'Containerized multi-user file sharing platform with OAuth2, TOTP 2FA, WAF, and Vault.',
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
          detail:
            'Nginx reverse proxy with ModSecurity WAF, TLS termination, and rate limiting',
        },
        {
          label: 'React + TypeScript SPA',
          detail:
            '14-page responsive interface with i18n (EN/FR/AR + RTL) and shared apiRequest<T>() client',
        },
        {
          label: 'Express + PostgreSQL API',
          detail:
            'RESTful backend with Google OAuth 2.0, TOTP 2FA, 512 MiB storage quota, and Public API keys',
        },
        {
          label: 'Secrets & Observability',
          detail:
            'HashiCorp Vault AppRole integration, Prometheus/Grafana monitoring, and automated backups',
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
          solution:
            'Implemented a one-time key-reveal modal in Settings.tsx so raw keys are never retained in browser storage.',
        },
        {
          challenge: 'Consistent multilingual & RTL presentation',
          solution:
            'Synced i18next dictionaries with dynamic dir="rtl" switching and mirrored navigation, forms, and dialogs.',
        },
        {
          challenge: 'Unified API error & cookie handling',
          solution:
            'Centralized credentialed requests, response parsing, and error normalization in a typed apiRequest<T>() helper.',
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
    badge: 'Flagship Systems',
    architecture: {
      type: 'Kernel Isolation Pipeline',
      steps: [
        {
          label: 'Namespace Provisioning',
          detail:
            'Spawns child via clone(2) with CLONE_NEWPID | CLONE_NEWUTS | CLONE_NEWNS | CLONE_NEWIPC',
        },
        {
          label: 'Filesystem Sandboxing',
          detail:
            'Mounts private rootfs and calls pivot_root() into isolated directory with /proc & /sys',
        },
        {
          label: 'cgroups v2 Enforcement',
          detail:
            'Writes resource constraints to cgroupfs: memory.max, cpu.max, and pids.max limits',
        },
        {
          label: 'Process Execution',
          detail:
            'execve(2) replaces the sandboxed container process with zero external runtime daemons',
        },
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
    badge: 'Security Agent',
    architecture: {
      type: 'Threat Detection Loop',
      steps: [
        {
          label: 'Telemetry Ingestion',
          detail: 'Real-time observation of filesystem mutations & process spawns',
        },
        {
          label: 'SHA-256 FIM Verification',
          detail: 'Cryptographic hash checks against trusted state baseline',
        },
        {
          label: 'Heuristic Threat Scoring',
          detail: 'Composite risk scoring on abnormal binary execution & persistence',
        },
        {
          label: 'Incident Response Vault',
          detail: 'Isolates malicious artifacts and captures forensic snapshots',
        },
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
    badge: 'Unix Shell',
    architecture: {
      type: 'Interpreter Execution Cycle',
      steps: [
        {
          label: 'Lexical Analysis',
          detail: 'Tokenizes raw prompt string handling quotes and environment variables',
        },
        {
          label: 'Recursive Descent Parser',
          detail: 'Constructs an Abstract Syntax Tree (AST) representing commands & logic',
        },
        {
          label: 'Pipeline Concurrency',
          detail: 'Spawns sub-processes connected via pipe(2) and dup2(2) redirections',
        },
        {
          label: 'Signal Dispatcher',
          detail: 'Non-blocking signal propagation (SIGINT, SIGQUIT) matching Bash behavior',
        },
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
    badge: 'DevOps Stack',
    architecture: {
      type: 'Container Bridge Topology',
      steps: [
        {
          label: 'TLS Gateway (Nginx)',
          detail: 'Alpine container with TLSv1.3 termination and reverse-proxy rules',
        },
        {
          label: 'Application Tier',
          detail:
            'Isolated WordPress + PHP-FPM container communicating over UNIX/TCP socket',
        },
        {
          label: 'Database Tier',
          detail: 'Hardened MariaDB instance with dedicated persistent volume mounts',
        },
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
    badge: 'AI Search',
    architecture: {
      type: 'Retrieval Augmented Cycle',
      steps: [
        {
          label: 'Chunking & Embedding',
          detail:
            'Converts unstructured documents into 1536-dim vector embeddings',
        },
        {
          label: 'Cosine Search',
          detail: 'Fast k-NN similarity lookup across Pinecone vector clusters',
        },
        {
          label: 'Augmented Context',
          detail:
            'Injects relevant corpus chunks into dynamic LLM prompts',
        },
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
    badge: 'Web App',
    architecture: {
      type: 'OAuth & Graph Visualizer',
      steps: [
        {
          label: 'OAuth2 Handshake',
          detail:
            'Authenticates student identity via 42 Intra API with JWT session tokens',
        },
        {
          label: 'Curriculum Parsing',
          detail:
            'Fetches real-time project grades, Blackhole dates, and XP milestones',
        },
        {
          label: 'Graph Generation',
          detail:
            'Renders clickable interactive Mermaid architecture nodes',
        },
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
