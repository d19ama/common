import dayjs, { type Dayjs } from 'dayjs';
import { helpers } from '@vuelidate/validators';
import { numeric } from '@/format';

// Мантисса, необязательная экспонента. Запятая и пробелы убираются до проверки.
const NUMBER_PATTERN: RegExp = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

const BYTE_UNITS: string[] = [
  'Б',
  'КБ',
  'МБ',
  'ГБ',
];

/**
 * Пустое значение в смысле Vuelidate: `undefined`, `null`, `''`, пустой массив.
 * Необязательное поле с таким значением не должно падать на проверке формата.
 */
export function isEmpty(value: unknown): boolean {
  // `File` и `Blob` не имеют собственных полей, Vuelidate принял бы их за пустой объект.
  if (typeof Blob !== 'undefined' && value instanceof Blob) {
    return false;
  }

  return !helpers.req(value);
}

/**
 * Приводит русскую запись числа (`1 000,5`) к виду, понятному `Number`.
 */
export function normalizeNumberText(value: string): string {
  return value.replace(/\s/g, '').replace(',', '.');
}

/**
 * Число из значения поля. Принимает `number`, `Date` и строку с запятой или пробелами.
 * Всё остальное — `NaN`, а не `0`, как у голого `Number('')`.
 */
export function parseNumber(value: unknown): number {
  if (typeof value === 'number') {
    return value;
  }

  if (value instanceof Date) {
    return value.getTime();
  }

  if (typeof value !== 'string') {
    return Number.NaN;
  }

  const text: string = normalizeNumberText(value);

  return NUMBER_PATTERN.test(text)
    ? Number(text)
    : Number.NaN;
}

/**
 * Количество знаков после запятой. `null`, если значение не число.
 */
export function countFractionDigits(value: unknown): number | null {
  let text: string = '';

  if (typeof value === 'number') {
    text = String(value);
  }

  if (typeof value === 'string') {
    text = normalizeNumberText(value);
  }

  if (!NUMBER_PATTERN.test(text)) {
    return null;
  }

  const [
    mantissa = '',
    exponent = '0',
  ] = text.toLowerCase().split('e');

  const fraction: number = mantissa.split('.')[1]?.length ?? 0;

  // `1e-7` — это семь знаков, хотя точки в записи нет.
  return Math.max(0, fraction - Number(exponent));
}

/**
 * Проверка для одного значения или для каждого элемента массива.
 * Пустые элементы (диапазон дат без второго конца) пропускаются.
 */
export function everyItem(value: unknown, check: (item: unknown) => boolean): boolean {
  const items: unknown[] = Array.isArray(value)
    ? value
    : [
        value,
      ];

  return items.every((item) => {
    if (item === null || item === undefined) {
      return true;
    }

    return check(item);
  });
}

/**
 * День из значения поля даты. Невалидная дата возвращается как невалидный `Dayjs`.
 */
export function toDay(value: unknown): Dayjs {
  if (value instanceof Date || typeof value === 'string' || typeof value === 'number') {
    return dayjs(value);
  }

  return dayjs(Number.NaN);
}

/**
 * Цифры из значения. Остальные символы отбрасываются.
 */
export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/**
 * Размер в байтах человеческим языком: `1,5 МБ`.
 */
export function formatBytes(bytes: number): string {
  let size: number = bytes;
  let index: number = 0;

  while (size >= 1024 && index < BYTE_UNITS.length - 1) {
    size /= 1024;
    index += 1;
  }

  return `${numeric(size, [
    0,
    1,
  ])}\xA0${BYTE_UNITS[index]}`;
}

/**
 * Контрольная сумма по весам: сумма произведений цифр на веса по модулю.
 */
export function weightedSum(digits: string, weights: number[]): number {
  return weights.reduce((
    sum,
    weight,
    index,
  ) => {
    return sum + weight * Number(digits[index]);
  }, 0);
}
