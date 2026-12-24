import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  isEmpty,
  parseNumber,
} from './shared';

export const positiveNumber: ValidationRuleWithParams = helpers.withMessage('Число не может быть меньше или равно нулю', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return parseNumber(value) > 0;
});
