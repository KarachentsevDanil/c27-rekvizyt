import { describe, expect, it } from 'vitest';
import { isValidRnokpp } from './rnokpp';

describe('isValidRnokpp', () => {
  it('приймає 10 цифр', () => {
    expect(isValidRnokpp('1234567899')).toBe(true);
  });

  it('відхиляє 9 цифр', () => {
    expect(isValidRnokpp('123456789')).toBe(false);
  });

  it('відхиляє літери', () => {
    expect(isValidRnokpp('12345678AB')).toBe(false);
  });
});
