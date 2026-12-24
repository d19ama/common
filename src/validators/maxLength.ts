import {
  maxLength as _maxLength,
  helpers,
} from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { plural } from '@/format';

export function maxLength(max: number): ValidationRuleWithParams {
  return helpers.withMessage(({
    $params,
  }) => {
    const text: string = plural($params.max, {
      one: 'символа',
      few: 'символов',
      many: 'символов',
    });

    return `Длина строки не должна превышать ${text}`;
  }, helpers.withParams({
    max,
  }, _maxLength(max)));
}
