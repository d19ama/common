import {
  type MaybeRefOrGetter,
  toValue,
} from 'vue';
import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { isEmpty } from './shared';

/**
 * Значение совпадает с другим полем: повтор пароля, повтор email.
 * Передавай `ref`, `computed` или геттер: цель читается при каждой проверке.
 */
export function sameAs(target: MaybeRefOrGetter<unknown>, message: string = 'Значения не совпадают'): ValidationRuleWithParams {
  return helpers.withMessage(message, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    return value === toValue(target);
  });
}
