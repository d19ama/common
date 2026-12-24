import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  isEmpty,
  onlyDigits,
} from './shared';

const PHONE_PATTERN: RegExp = /^\+?[\d\s()-]+$/;

// Российские коды: 3xx, 4xx, 5xx, 8xx, 9xx.
const PHONE_AREA_PATTERN: RegExp = /^[34589]/;

function isPhone(value: string): boolean {
  const text: string = value.trim();

  if (!PHONE_PATTERN.test(text)) {
    return false;
  }

  const digits: string = onlyDigits(text);
  const hasPlus: boolean = text.startsWith('+');

  if (digits.length === 10 && !hasPlus) {
    return PHONE_AREA_PATTERN.test(digits);
  }

  if (digits.length !== 11) {
    return false;
  }

  // `+8` не бывает: восьмёрка — внутренний префикс без плюса.
  const isCountryCode: boolean = digits.startsWith('7') || (digits.startsWith('8') && !hasPlus);

  return isCountryCode && PHONE_AREA_PATTERN.test(digits.slice(1));
}

/**
 * Российский номер: `+7`, `7`, `8` или без кода страны, 10 цифр.
 * Скобки, пробелы и дефисы допустимы. Недозаполненная маска не проходит.
 */
export const phone: ValidationRuleWithParams = helpers.withMessage('Некорректный номер телефона', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return typeof value === 'string' && isPhone(value);
});
