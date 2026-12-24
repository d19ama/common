import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { isEmpty } from './shared';

// БИК российского банка: девять цифр, первые две — «04».
export const bik: ValidationRuleWithParams = helpers.withMessage('Некорректный БИК', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return /^04\d{7}$/.test(String(value));
});
