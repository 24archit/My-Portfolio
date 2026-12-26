import { useEffect, useState } from 'react';

const URL = 'https://api.github.com/search/issues?per_page=100&sort=created&order=asc&q='
  + encodeURIComponent('repo:stdlib-js/stdlib author:24archit');
const CACHE_KEY = 'stdlib-work';
const CACHE_MS = 60 * 60 * 1000; // 1 hour

// Friendlier names for known contributions; anything newer falls back to its GitHub title.
const TITLES = {
  10041: 'Hypergeometric entropy in JavaScript and C',
  17645: 'Refactor hypergeometric mean',
  17646: 'Refactor hypergeometric variance',
  17647: 'Accuracy loss in hypergeometric pmf',
  17683: 'Refactor hypergeometric skewness',
  17684: 'Refactor hypergeometric kurtosis',
  17685: 'Refactor hypergeometric mode',
  17686: 'Proposal: negative binomial entropy',
  17823: 'Test fixtures for Gumbel mgf',
  17881: 'Improve accuracy of hypergeometric pmf',
};

// Shown while loading, or if GitHub is unavailable (last updated: 2026-12-26).
const FALLBACK = [
  [10041, 'review'], [17645, 'merged'], [17646, 'merged'], [17647, 'issue'], [17683, 'merged'],
  [17684, 'merged'], [17685, 'merged'], [17686, 'issue'], [17823, 'review'], [17881, 'review'],
].map(([number, status]) => ({ number, status, title: TITLES[number] }));

const statusOf = (item) => {
  if (!item.pull_request) return 'issue';
  if (item.pull_request.merged_at) return 'merged';
  return item.state === 'open' ? 'review' : 'closed';
};

const load = async () => {
  const res = await fetch(URL);
  if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`);
  const { items } = await res.json();
  if (!Array.isArray(items) || items.length === 0) throw new Error('Unexpected GitHub API response');
  return items
    .map((item) => ({
      number: item.number,
      status: statusOf(item),
      title: TITLES[item.number] ?? item.title.replace(/`/g, '').replace(/^(\w+|\[\w+\]):\s*/, ''),
    }))
    .filter(({ status }) => status !== 'closed');
};

const readCache = () => {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    return cached && Date.now() - cached.time < CACHE_MS ? cached.work : null;
  } catch {
    return null;
  }
};

const writeCache = (work) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), work }));
  } catch {
    // Storage is unavailable (e.g., private browsing).
  }
};

/** Returns stdlib contributions, oldest first, refreshed from GitHub at most once an hour per visitor. */
export const useStdlibStats = () => {
  const [work, setWork] = useState(() => readCache() ?? FALLBACK);

  useEffect(() => {
    if (readCache()) return undefined;
    let active = true;
    load()
      .then((latest) => {
        writeCache(latest);
        if (active) setWork(latest);
      })
      .catch(() => {}); // Keep the fallback values.
    return () => { active = false; };
  }, []);

  return work;
};
