// РНОКПП (реєстраційний номер облікової картки платника податків): 10 цифр,
// десята — контрольна.
const WEIGHTS = [-1, 5, 7, 9, 4, 6, 10, 5, 7];

export function isValidRnokpp(value: string): boolean {
  if (!/^\d{10}$/.test(value)) return false;
  const digits = [...value].map(Number);
  const sum = WEIGHTS.reduce((acc, w, i) => acc + w * digits[i], 0);
  const control = (((sum % 11) + 11) % 11) % 10;
  return control === digits[9];
}
