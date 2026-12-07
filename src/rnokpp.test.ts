import { describe, expect, it } from 'vitest';
import { isValidRnokpp } from './rnokpp';

describe('isValidRnokpp', () => {
  it('приймає номер із правильною контрольною цифрою', () => {
    expect(isValidRnokpp('1234567899')).toBe(true);
  });

  it('відхиляє номер із неправильною контрольною цифрою', () => {
    expect(isValidRnokpp('1234567890')).toBe(false);
  });

  it('рахує контрольну цифру за від\'ємної суми', () => {
    expect(isValidRnokpp('9000000002')).toBe(true);
  });

  it('відхиляє 9 цифр', () => {
    expect(isValidRnokpp('123456789')).toBe(false);
  });

  it('відхиляє літери', () => {
    expect(isValidRnokpp('12345678AB')).toBe(false);
  });
});
