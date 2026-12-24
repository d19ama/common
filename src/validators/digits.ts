import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { isEmpty } from './shared';

// Только ASCII-цифры: без знака, пробелов и разделителей. Для кодов, индексов, номеров.
export const digits: ValidationRuleWithParams = helpers.withMessage('Допустимы только цифры', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return /^\d+$/.test(String(value));
});
