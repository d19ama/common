import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  isEmpty,
  weightedSum,
} from './shared';

const INN_WEIGHTS_10: number[] = [
  2,
  4,
  10,
  3,
  5,
  9,
  4,
  6,
  8,
];

const INN_WEIGHTS_11: number[] = [
  7,
  2,
  4,
  10,
  3,
  5,
  9,
  4,
  6,
  8,
];

const INN_WEIGHTS_12: number[] = [
  3,
  ...INN_WEIGHTS_11,
];

function getCheckDigit(value: string, weights: number[]): number {
  return weightedSum(value, weights) % 11 % 10;
}

function isInn(value: string): boolean {
  if (!/^\d+$/.test(value)) {
    return false;
  }

  if (value.length === 10) {
    return getCheckDigit(value, INN_WEIGHTS_10) === Number(value[9]);
  }

  if (value.length === 12) {
    return getCheckDigit(value, INN_WEIGHTS_11) === Number(value[10])
      && getCheckDigit(value, INN_WEIGHTS_12) === Number(value[11]);
  }

  return false;
}

/**
 * ИНН организации (10 цифр) или физического лица и ИП (12 цифр), с контрольной суммой.
 */
export const inn: ValidationRuleWithParams = helpers.withMessage('Некорректный ИНН', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return isInn(String(value));
});
