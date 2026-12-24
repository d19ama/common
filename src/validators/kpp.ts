import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { isEmpty } from './shared';

// Пятый и шестой знаки — причина постановки на учёт, это может быть латинская буква.
export const kpp: ValidationRuleWithParams = helpers.withMessage('Некорректный КПП', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return /^\d{4}[\dA-Z]{2}\d{3}$/.test(String(value));
});
