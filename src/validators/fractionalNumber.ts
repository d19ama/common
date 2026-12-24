import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  countFractionDigits,
  isEmpty,
} from './shared';
import { plural } from '@/format';

export function fractionalNumber(max: number): ValidationRuleWithParams {
  return helpers.withMessage(({
    $params,
  }) => {
    const text: string = plural($params.max, {
      one: 'знака',
      few: 'знаков',
      many: 'знаков',
    });

    return `Не более ${text} после запятой`;
  }, helpers.withParams({
    max,
  }, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    const digits: number | null = countFractionDigits(value);

    // Не число — не забота этой проверки, формат ловит другое правило.
    return digits === null || digits <= max;
  }));
}
