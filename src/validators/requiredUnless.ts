import {
  requiredUnless as _requiredUnless,
  helpers,
} from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';

export function requiredUnless(...params: Parameters<typeof _requiredUnless>): ValidationRuleWithParams {
  return helpers.withMessage('Обязательное поле', _requiredUnless(...params));
}
