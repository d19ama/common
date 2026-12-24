import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  isEmpty,
  onlyDigits,
  weightedSum,
} from './shared';

const SNILS_WEIGHTS: number[] = [
  9,
  8,
  7,
  6,
  5,
  4,
  3,
  2,
  1,
];

// Номера до 001-001-998 выданы без контрольного числа.
const SNILS_CHECKED_FROM: number = 1001998;

function isSnils(value: string): boolean {
  if (!/^[\d\s-]+$/.test(value)) {
    return false;
  }

  const digits: string = onlyDigits(value);

  if (digits.length !== 11) {
    return false;
  }

  const number: string = digits.slice(0, 9);

  if (Number(number) <= SNILS_CHECKED_FROM) {
    return true;
  }

  const sum: number = weightedSum(number, SNILS_WEIGHTS);
  const control: number = sum < 100
    ? sum
    : sum % 101 % 100;

  return control === Number(digits.slice(9));
}

/**
 * СНИЛС: 11 цифр с контрольным числом. Пробелы и дефисы допустимы.
 */
export const snils: ValidationRuleWithParams = helpers.withMessage('Некорректный СНИЛС', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return isSnils(String(value));
});
