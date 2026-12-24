import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { isEmpty } from './shared';

/**
 * Значение целиком проходит регулярное выражение. Для артикулов, номеров, кодов.
 */
export function pattern(regexp: RegExp, message: string = 'Неверный формат'): ValidationRuleWithParams {
  return helpers.withMessage(message, helpers.withParams({
    regexp,
  }, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    // У `g` и `y` регулярка помнит позицию, и второй вызов `test` вернул бы другой ответ.
    regexp.lastIndex = 0;

    return regexp.test(String(value));
  }));
}
