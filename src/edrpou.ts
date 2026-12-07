// Код ЄДРПОУ: 8 цифр, остання — контрольна.
export function isValidEdrpou(value: string): boolean {
  if (!/^\d{8}$/.test(value)) return false;
  const digits = [...value].map(Number);
  const code = Number(value);
  const base =
    code < 30000000 || code > 60000000
      ? [1, 2, 3, 4, 5, 6, 7]
      : [7, 1, 2, 3, 4, 5, 6];
  let control = weightedSum(digits, base) % 11;
  if (control === 10) {
    control =
      weightedSum(
        digits,
        base.map((w) => w + 2),
      ) % 11;
    if (control === 10) control = 0;
  }
  return control === digits[7];
}

function weightedSum(digits: number[], weights: number[]): number {
  return weights.reduce((sum, w, i) => sum + w * digits[i], 0);
}
