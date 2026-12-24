import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  isEmpty,
  parseNumber,
} from './shared';

// Целое или дробное, точка или запятая, пробелы-разделители тысяч.
export const decimalNumber: ValidationRuleWithParams = helpers.withMessage('Введите число', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return Number.isFinite(parseNumber(value));
});
