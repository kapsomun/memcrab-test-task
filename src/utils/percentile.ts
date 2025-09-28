export const percentile = (arr: number[], p: number): number => {
  if (arr.length === 0) return 0;

  const sorted = [...arr].sort((a, b) => a - b);
  const pos = (p / 100) * (sorted.length - 1);
  const lower = Math.floor(pos);
  const upper = Math.ceil(pos);

  if (lower === upper) return sorted[lower];

  const weight = pos - lower;
  return sorted[lower] + weight * (sorted[upper] - sorted[lower]);
};