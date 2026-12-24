import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import type { DateLimit } from './minDate';
import {
  everyItem,
  isEmpty,
  toDay,
} from './shared';
import { date } from '@/format';

/**
 * Дата не позже границы, сравнение по дням. Принимает `Date`, ISO-строку,
 * timestamp и массив таких значений (диапазон). Строки `гггг.мм.дд`, `гггг-мм-дд` и `дд.мм.гггг` читаются явно, день и месяц не путаются.
 */
export function maxDate(max: DateLimit): ValidationRuleWithParams {
  return helpers.withMessage(({
    $params,
  }) => {
    return `Дата не может быть позже ${date(toDay($params.max).toDate())}`;
  }, helpers.withParams({
    max,
  }, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    return everyItem(value, (item) => {
      const day = toDay(item);

      return day.isValid() && !day.isAfter(toDay(max), 'day');
    });
  }));
}
