import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  isEmpty,
  parseNumber,
} from './shared';
import { numeric } from '@/format';

export function minValue(min: number): ValidationRuleWithParams {
  return helpers.withMessage(({
    $params,
  }) => {
    return `Значение не должно быть меньше ${numeric($params.min)}`;
  }, helpers.withParams({
    min,
  }, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    return parseNumber(value) >= min;
  }));
}
