/**
 * Parses human-friendly numbers: "700000", "700,000", "700k", "1.5m", "2b".
 * Returns undefined for anything else (never guesses, never returns NaN).
 */
export function parseHumanNumber(text: string): number | undefined {
  const cleaned = text.trim().replace(/[,_\s]/g, '').toLowerCase();
  const match = /^(\d+(?:\.\d+)?)([kmb])?$/.exec(cleaned);
  if (!match) return undefined;
  const multiplier = { k: 1e3, m: 1e6, b: 1e9 }[match[2] as 'k' | 'm' | 'b'] ?? 1;
  const value = Number(match[1]) * multiplier;
  return Number.isFinite(value) ? Math.round(value * 1e6) / 1e6 : undefined;
}

/** 999 -> "999", 12_400 -> "12.4k", 700_000 -> "700k", 1_500_000 -> "1.5M". */
export function formatHumanNumber(value: number): string {
  const abs = Math.abs(value);
  const fmt = (n: number, suffix: string) => `${Number(n.toFixed(n >= 100 ? 0 : n >= 10 ? 1 : 2))}${suffix}`;
  if (abs >= 1e9) return fmt(value / 1e9, 'B');
  if (abs >= 1e6) return fmt(value / 1e6, 'M');
  if (abs >= 1e3) return fmt(value / 1e3, 'k');
  if (Number.isInteger(value)) return String(value);
  return Number(value.toFixed(abs >= 10 ? 1 : 2)).toString();
}

/** GB -> "850 GB" / "1.4 TB" / "2.1 PB" (decimal units, as cloud providers bill). */
export function formatGB(gb: number): string {
  if (gb >= 1e6) return `${Number((gb / 1e6).toFixed(1))} PB`;
  if (gb >= 1e3) return `${Number((gb / 1e3).toFixed(1))} TB`;
  if (gb >= 10) return `${Math.round(gb)} GB`;
  return `${Number(gb.toFixed(2))} GB`;
}
