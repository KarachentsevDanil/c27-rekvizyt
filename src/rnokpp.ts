// РНОКПП (реєстраційний номер облікової картки платника податків): 10 цифр.
export function isValidRnokpp(value: string): boolean {
  return /^\d{10}$/.test(value);
}
