import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import dayjs from 'dayjs';
import {
  everyItem,
  isEmpty,
  toDay,
} from './shared';
import { date } from '@/format';

export type DateLimit = Date | string | number;

/**
 * Дата не раньше границы, сравнение по дням. Принимает `Date`, ISO-строку,
 * timestamp и массив таких значений (диапазон). Строка в формате `дд.мм.гггг` не разбирается.
 */
export function minDate(min: DateLimit): ValidationRuleWithParams {
  return helpers.withMessage(({
    $params,
  }) => {
    return `Дата не может быть раньше ${date(dayjs($params.min as DateLimit).toDate())}`;
  }, helpers.withParams({
    min,
  }, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    return everyItem(value, (item) => {
      const day = toDay(item);

      return day.isValid() && !day.isBefore(min, 'day');
    });
  }));
}
