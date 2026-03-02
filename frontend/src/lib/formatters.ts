export function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}

export function formatKDA(k: number, d: number, a: number): string {
  const ratio = d === 0 ? "Perfect" : ((k + a) / d).toFixed(2);
  return `${k} / ${d} / ${a}  (${ratio} KDA)`;
}

export function kdaRatio(k: number, d: number, a: number): number {
  return d === 0 ? k + a : (k + a) / d;
}

export function formatWinrate(wins: number, losses: number): string {
  const total = wins + losses;
  if (total === 0) return "0%";
  return `${Math.round((wins / total) * 100)}%`;
}

export function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins  = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days  = Math.floor(diff / 86_400_000);
  if (mins  < 1)  return "Just now";
  if (hours < 1)  return `${mins}m ago`;
  if (days  < 1)  return `${hours}h ago`;
  if (days  < 30) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString();
}

export function formatLP(lp: number): string {
  return `${lp} LP`;
}

export function formatMasteryPoints(pts: number): string {
  if (pts >= 1_000_000) return `${(pts / 1_000_000).toFixed(1)}M`;
  if (pts >= 1_000)     return `${(pts / 1_000).toFixed(0)}K`;
  return String(pts);
}
