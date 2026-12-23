const LANG_PALETTE = [
  '#E32636',
  '#B91C2C',
  '#7A1A20',
  '#8A8A8A',
  '#5F5F5F',
  '#C9C9C9',
];

const GITHUB_TOKEN = import.meta.env.VITE_GITHUB_TOKEN || '';
const FETCH_TIMEOUT = 8000;
const CACHE_KEY = 'github-portfolio-cache-v7';
const CACHE_DURATION = 1000 * 60 * 30; // 30 minutes
const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Minimal MAW monogram used by the logo trace loader.
const LOGO_PATHS = [
  'M12 54 V18 L28 42 L44 18 V54',
  'M58 54 L74 18 L90 54',
  'M65 40 H83',
  'M102 18 L113 54 L125 28 L137 54 L148 18',
];

function renderLogoTraceLoader() {
  const strokePaths = (extra = '') =>
    LOGO_PATHS.map((d) => `<path d="${d}" ${extra} />`).join('');

  return `<svg class="gh-loader" viewBox="0 0 166 72" fill="none" aria-hidden="true">
    <g class="gh-loader__guide">${strokePaths()}</g>
    <g class="gh-loader__trace">${LOGO_PATHS.map(
      (d, index) =>
        `<path d="${d}" pathLength="1" style="animation-delay:${(index * 0.22).toFixed(2)}s" />`
    ).join('')}</g>
    <g class="gh-loader__resolve">${LOGO_PATHS.map(
      (d, index) =>
        `<path d="${d}" pathLength="1" style="animation-delay:${(index * 0.04).toFixed(3)}s" />`
    ).join('')}</g>
    <circle class="gh-loader__dot" cx="157" cy="50" r="3.5" fill="#E32636" />
  </svg>`;
}

const ICON_BOOK =
  '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 010-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/></svg>';

const ICON_STAR =
  '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z"/></svg>';

const ICON_FORK =
  '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75v-.878a2.25 2.25 0 111.5 0v.878a2.25 2.25 0 01-2.25 2.25h-1.5v2.128a2.251 2.251 0 11-1.5 0V8.5h-1.5A2.25 2.25 0 013.5 6.25v-.878a2.25 2.25 0 111.5 0zM3.5 2.5a.75.75 0 100 1.5.75.75 0 000-1.5zm9 0a.75.75 0 100 1.5.75.75 0 000-1.5zM6.5 12.5a.75.75 0 100 1.5.75.75 0 000-1.5z"/></svg>';

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => {
    switch (character) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      case "'":
        return '&#39;';
      default:
        return character;
    }
  });
}

function clearLegacyCache() {
  try {
    const toRemove = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (
        key &&
        key.startsWith('github-portfolio-cache') &&
        key !== CACHE_KEY
      ) {
        toRemove.push(key);
      }
    }
    toRemove.forEach((key) => localStorage.removeItem(key));
  } catch {
    // ignore storage restrictions
  }
}

function getCache() {
  clearLegacyCache();
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const { data, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp > CACHE_DURATION) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    if (
      typeof data === 'string' &&
      (data.includes('Recent Activity') || data.includes('gh-activity'))
    ) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function setCache(data) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ data, timestamp: Date.now() })
    );
  } catch {
    // ignore storage restrictions
  }
}

function fetchOptions() {
  const headers = { Accept: 'application/vnd.github.v3+json' };
  if (GITHUB_TOKEN) headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  return { headers };
}

async function json(url) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT);

  try {
    const res = await fetch(url, {
      ...fetchOptions(),
      signal: controller.signal,
    });
    if (!res.ok) {
      const error = new Error(`GitHub API ${res.status}`);
      error.status = res.status;
      throw error;
    }
    return res.json();
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error(
        'Request timeout - GitHub API took too long to respond',
        { cause: err }
      );
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function renderGitHubSection(username = 'mowardan') {
  const root = document.getElementById('github-section');
  if (!root) return;

  const cached = getCache();
  if (cached) {
    root.innerHTML = cached;
    return;
  }

  const loaderMarkup = `<div class="gh-state gh-state--loading" role="status" aria-live="polite" data-gh-loader>
    <div class="gh-loader-wrap">
      ${renderLogoTraceLoader()}
      <div class="gh-loader-copy">
        <span class="gh-state__row"><span>Syncing GitHub data…</span></span>
        <span class="gh-loader-sub">Fetching profile / repositories / languages</span>
      </div>
    </div>
  </div>`;

  root.setAttribute('aria-busy', 'true');
  root.innerHTML = loaderMarkup;

  try {
    const [user, repos] = await Promise.all([
      json(`https://api.github.com/users/${username}`),
      json(
        `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100&type=public`
      ),
    ]);

    repos.sort((a, b) => b.stargazers_count - a.stargazers_count);
    const topRepos = repos.slice(0, 6);

    const reposWithLangs = await Promise.all(
      topRepos.map(async (repo) => {
        try {
          return { ...repo, languages: await json(repo.languages_url) };
        } catch {
          return { ...repo, languages: {} };
        }
      })
    );

    const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);

    let contribData = null;
    if (GITHUB_TOKEN) {
      try {
        contribData = await fetchContributionsGraphQL(username);
      } catch (err) {
        console.warn('[GitHub] Failed to fetch contributions:', err.message);
      }
    }

    const html =
      renderStats(user, totalStars) +
      (contribData ? renderContributionGraph(contribData) : '') +
      renderRepos(reposWithLangs, username) +
      `<div class="gh-footer"><a href="https://github.com/${encodeURIComponent(
        username
      )}" target="_blank" rel="noreferrer" class="btn btn--outline-light gh-profile-link">View full GitHub profile <span aria-hidden="true">↗</span></a></div>`;

    const loader = root.querySelector('[data-gh-loader]');
    if (loader && !REDUCED_MOTION) {
      loader.classList.add('is-complete');
      await new Promise((resolve) => setTimeout(resolve, 540));
    }

    root.removeAttribute('aria-busy');
    root.innerHTML = html;
    setCache(html);
  } catch (err) {
    console.error('[GitHub] Error rendering section:', err);
    const errorMsg = escapeHtml(err.message || 'Unknown error');
    root.removeAttribute('aria-busy');
    root.innerHTML = `<div class="gh-state gh-state--error">
      <p>Could not load GitHub data.</p>
      <p class="gh-state__detail">${errorMsg} — try refreshing the page.</p>
      <a href="https://github.com/${encodeURIComponent(
        username
      )}" target="_blank" rel="noreferrer" class="btn btn--outline-light">Visit GitHub profile <span aria-hidden="true">↗</span></a>
    </div>`;
  }
}

async function fetchContributionsGraphQL(username) {
  const query = `query($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          weeks {
            contributionDays { contributionCount date }
          }
        }
      }
    }
  }`;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${GITHUB_TOKEN}`,
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  const jsonRes = await res.json();
  if (jsonRes.errors) throw new Error(jsonRes.errors[0].message);

  const data = {};
  for (const week of jsonRes.data.user.contributionsCollection
    .contributionCalendar.weeks) {
    for (const day of week.contributionDays) {
      data[day.date] = day.contributionCount;
    }
  }
  return data;
}

function renderStats(user, totalStars) {
  const stats = [
    { value: user.public_repos, label: 'Public repositories' },
    { value: totalStars, label: 'Total stars' },
    { value: user.followers, label: 'Followers' },
    { value: user.following, label: 'Following' },
  ];

  return `<div class="gh-stats">${stats
    .map(
      (stat, index) => `<div class="gh-stat">
      <span class="gh-stat__index">${String(index + 1).padStart(2, '0')}</span>
      <strong>${escapeHtml(stat.value)}</strong>
      <span class="gh-stat__label">${escapeHtml(stat.label)}</span>
    </div>`
    )
    .join('')}</div>`;
}

function renderContributionGraph(contribData) {
  const today = new Date();
  const endUtc = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate()
  );
  const days = [];

  for (let i = 363; i >= 0; i -= 1) {
    const date = new Date(endUtc - i * 86400000);
    const key = date.toISOString().split('T')[0];
    const count = contribData[key] || 0;
    const level =
      count === 0 ? 0 : count <= 3 ? 1 : count <= 8 ? 2 : count <= 15 ? 3 : 4;
    days.push({ level, count, date: key });
  }

  const total = days.reduce((sum, day) => sum + day.count, 0);
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeks = [];
  let column = new Array(7).fill(null);

  days.forEach((day, index) => {
    const dow = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    column[dow] = day;
    if (dow === 6 || index === days.length - 1) {
      weeks.push(column);
      column = new Array(7).fill(null);
    }
  });

  return `<div class="gh-contrib">
    <div class="gh-contrib-header">
      <div>
        <span class="gh-eyebrow">Contribution graph / last 12 months</span>
        <p class="gh-contrib-total"><strong>${total}</strong> contributions in the last year</p>
      </div>
      <div class="gh-contrib-legend" aria-hidden="true">
        <span>Less</span>
        <span class="gh-cell gh-cell--0"></span>
        <span class="gh-cell gh-cell--1"></span>
        <span class="gh-cell gh-cell--2"></span>
        <span class="gh-cell gh-cell--3"></span>
        <span class="gh-cell gh-cell--4"></span>
        <span>More</span>
      </div>
    </div>
    <div class="gh-contrib-grid">
      <div class="gh-contrib-labels" aria-hidden="true">
        ${dayNames
          .map((name) => `<span class="gh-row-label">${name}</span>`)
          .join('')}
      </div>
      <div class="gh-contrib-cells" role="img" aria-label="${total} GitHub contributions in the last year">
        ${weeks
          .map(
            (week) =>
              `<div class="gh-week">${week
                .map((cell) =>
                  cell
                    ? `<span class="gh-cell gh-cell--${cell.level}" title="${cell.date}: ${cell.count} contributions"></span>`
                    : '<span class="gh-cell gh-cell--none"></span>'
                )
                .join('')}</div>`
          )
          .join('')}
      </div>
    </div>
  </div>`;
}

function renderRepos(repos, username) {
  if (!repos.length) return '';

  return `<section class="gh-repos" aria-label="Top repositories">
    <div class="gh-repos-head">
      <h3 class="gh-repos-title">Top repositories</h3>
      <span class="gh-repos-count">Sorted by stars · ${repos.length} shown · @${escapeHtml(
        username
      )}</span>
    </div>
    <div class="gh-repos-grid">${repos
      .map((repo, index) => renderRepoCard(repo, index))
      .join('')}</div>
  </section>`;
}

function renderRepoCard(repo, index) {
  const langs = Object.entries(repo.languages || {}).sort(
    (a, b) => b[1] - a[1]
  );
  const total = langs.reduce((sum, [, value]) => sum + value, 0);
  const languageList = langs
    .map(([name, value], langIndex) => ({
      name,
      percent: total > 0 ? (value / total) * 100 : 0,
      color: LANG_PALETTE[langIndex % LANG_PALETTE.length],
    }))
    .filter((language) => language.percent > 0);

  const bars = languageList.length
    ? `<div class="gh-lang-bars" aria-hidden="true">${languageList
        .map(
          (language) =>
            `<span class="gh-lang-bar" style="width:${language.percent.toFixed(
              1
            )}%;background:${language.color}"></span>`
        )
        .join('')}</div>
      <div class="gh-lang-labels">${languageList
        .slice(0, 4)
        .map(
          (language) =>
            `<span class="gh-lang-label"><span class="gh-lang-dot" style="background:${
              language.color
            }"></span>${escapeHtml(language.name)}</span>`
        )
        .join('')}${
        languageList.length > 4
          ? `<span class="gh-lang-label">+${languageList.length - 4} more</span>`
          : ''
      }</div>`
    : '';

  return `<a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noreferrer" class="gh-repo-card">
    <div class="gh-repo-top">
      <span class="gh-repo-index">R.${String(index + 1).padStart(2, '0')}</span>
      <span class="gh-repo-arrow" aria-hidden="true">↗</span>
    </div>
    <div class="gh-repo-header">
      ${ICON_BOOK}
      <span class="gh-repo-name">${escapeHtml(repo.name)}</span>
    </div>
    <p class="gh-repo-desc">${escapeHtml(
      repo.description || 'No description provided.'
    )}</p>
    <div class="gh-repo-bottom">
      <div class="gh-repo-meta">
        ${
          languageList.length
            ? `<span class="gh-repo-primary-lang"><span class="gh-lang-dot" style="background:${languageList[0].color}"></span>${escapeHtml(
                languageList[0].name
              )}</span>`
            : ''
        }
        <span>${ICON_STAR} ${escapeHtml(repo.stargazers_count)}</span>
        <span>${ICON_FORK} ${escapeHtml(repo.forks_count)}</span>
      </div>
      ${bars}
    </div>
  </a>`;
}
