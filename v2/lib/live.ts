// Server-side fetchers for the Code page. Cached by Next for an hour; null on any failure (page shows a fallback).
const HOUR = 3600;

export type LeetCode = {
  ranking: number | null;
  solved: { difficulty: string; count: number; total: number }[];
};

export async function getLeetCode(username: string): Promise<LeetCode | null> {
  const query = `query($u: String!) {
    matchedUser(username: $u) { profile { ranking } submitStatsGlobal { acSubmissionNum { difficulty count } } }
    allQuestionsCount { difficulty count }
  }`;
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
      body: JSON.stringify({ query, variables: { u: username } }),
      next: { revalidate: HOUR },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const { data } = await res.json();
    const user = data?.matchedUser;
    if (!user) return null;
    const totals = new Map<string, number>(
      (data.allQuestionsCount as { difficulty: string; count: number }[]).map((q) => [q.difficulty, q.count]),
    );
    const solved = (user.submitStatsGlobal.acSubmissionNum as { difficulty: string; count: number }[]).map((s) => ({
      difficulty: s.difficulty,
      count: s.count,
      total: totals.get(s.difficulty) ?? 0,
    }));
    return { ranking: user.profile?.ranking ?? null, solved };
  } catch {
    return null;
  }
}

export type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

export async function getRepos(username: string, limit = 6): Promise<Repo[] | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: HOUR },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const repos = (await res.json()) as Repo[];
    return repos
      .filter((r) => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at))
      .slice(0, limit);
  } catch {
    return null;
  }
}
