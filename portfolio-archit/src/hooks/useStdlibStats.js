import { useEffect, useState } from 'react';

const API = 'https://api.github.com';
const QUERY = 'repo:stdlib-js/stdlib author:24archit';
const CACHE_KEY = 'stdlib-stats';
const CACHE_MS = 60 * 60 * 1000; // 1 hour

// Shown while loading, or if GitHub is unavailable (last updated: 2026-12-20).
const FALLBACK = { opened: 11, merged: 5, issues: 2, entropyMerged: false };

const getJSON = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`);
  return res.json();
};

const count = async (filter) => {
  const q = encodeURIComponent(`${QUERY} ${filter}`);
  const { total_count: total } = await getJSON(`${API}/search/issues?per_page=1&q=${q}`);
  if (!Number.isInteger(total)) throw new Error('Unexpected GitHub API response');
  return total;
};

const readCache = () => {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    return cached && Date.now() - cached.time < CACHE_MS ? cached.stats : null;
  } catch {
    return null;
  }
};

const writeCache = (stats) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), stats }));
  } catch {
    // Storage is unavailable (e.g., private browsing).
  }
};

/** Returns stdlib contribution stats, refreshed from GitHub at most once an hour per visitor. */
export const useStdlibStats = () => {
  const [stats, setStats] = useState(() => readCache() ?? FALLBACK);

  useEffect(() => {
    if (readCache()) return undefined;
    let active = true;

    Promise.all([
      count('is:pr'),
      count('is:pr is:merged'),
      count('is:issue'),
      getJSON(`${API}/repos/stdlib-js/stdlib/pulls/10041`),
    ])
      .then(([opened, merged, issues, entropy]) => {
        const latest = { opened, merged, issues, entropyMerged: Boolean(entropy.merged) };
        writeCache(latest);
        if (active) setStats(latest);
      })
      .catch(() => {}); // Keep the fallback values.

    return () => { active = false; };
  }, []);

  return stats;
};
