export interface Percentages {
  a: number;
  b: number;
}

export function calcPercentages(
  seedA: number,
  seedB: number,
  votesA: number,
  votesB: number,
): Percentages {
  const totalA = seedA + votesA;
  const totalB = seedB + votesB;
  const total = totalA + totalB;
  if (total === 0) {
    return {a: 50, b: 50};
  }
  const a = Math.round((totalA / total) * 100);
  return {a, b: 100 - a};
}

export function getMicroCopy(
  selected: 'a' | 'b',
  pct: Percentages,
): string {
  const myPct = selected === 'a' ? pct.a : pct.b;
  if (myPct >= 55) {
    return 'Most people agree with you';
  }
  if (myPct <= 35) {
    return "You're in the minority!";
  }
  if (myPct <= 45) {
    return 'Bold choice — not many picked this';
  }
  return "It's a close call!";
}
