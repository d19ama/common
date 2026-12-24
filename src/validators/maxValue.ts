import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  isEmpty,
  parseNumber,
} from './shared';
import { numeric } from '@/format';

export function maxValue(max: number): ValidationRuleWithParams {
  return helpers.withMessage(({
    $params,
  }) => {
    return `Значение не должно превышать ${numeric($params.max)}`;
  }, helpers.withParams({
    max,
  }, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    return parseNumber(value) <= max;
  }));
}
