import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  isEmpty,
  parseNumber,
} from './shared';

export const integerNumber: ValidationRuleWithParams = helpers.withMessage('Число должно быть целым', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return Number.isInteger(parseNumber(value));
});
