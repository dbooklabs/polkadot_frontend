export function formatTokenAmount(amount: number | string, symbol?: string): string {
  const num = Number(amount);

  if (!Number.isFinite(num) || isNaN(num)) return `-`;
  if (num === 0) return `0${symbol ? ` ${symbol}` : ''}`;
  if (num < 0.0001) return `< 0.0001${symbol ? ` ${symbol}` : ''}`;

  // Truncate to 4 decimal places without rounding
  const truncated = Math.floor(num * 1000) / 1000;

  return `${truncated.toFixed(3).replace(/\.?0+$/, '')}${symbol ? ` ${symbol}` : ''}`;
}
