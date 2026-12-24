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

// Год первым: `2024.05.10`, `2024-05-10`, `2024/05/10`. Порядок однозначный.
const YEAR_FIRST_PATTERN: RegExp = /^(\d{4})[-./](\d{1,2})[-./](\d{1,2})$/;

// День первым через точки, как пишут по-русски: `10.05.2024`.
const DAY_FIRST_PATTERN: RegExp = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/;

function fromParts(
  year: number,
  month: number,
  day: number,
): Dayjs {
  const result: Dayjs = dayjs(new Date(
    year,
    month - 1,
    day,
  ));

  // `Date` переносит 31.02 на март, а такой даты нет.
  const isSame: boolean = result.year() === year
    && result.month() === month - 1
    && result.date() === day;

  return isSame
    ? result
    : dayjs(Number.NaN);
}

/**
 * Разбор строки даты без догадок `Date`: `10.05.2024` голым `dayjs` читается как 5 октября.
 */
function fromText(value: string): Dayjs {
  const text: string = value.trim();
  const yearFirst: RegExpMatchArray | null = text.match(YEAR_FIRST_PATTERN);

  if (yearFirst) {
    return fromParts(
      Number(yearFirst[1]),
      Number(yearFirst[2]),
      Number(yearFirst[3]),
    );
  }

  const dayFirst: RegExpMatchArray | null = text.match(DAY_FIRST_PATTERN);

  if (dayFirst) {
    return fromParts(
      Number(dayFirst[3]),
      Number(dayFirst[2]),
      Number(dayFirst[1]),
    );
  }

  return dayjs(text);
}

/**
 * День из значения поля даты. Строки `гггг.мм.дд`, `гггг-мм-дд` и `дд.мм.гггг` читаются явно,
 * остальные уходят в `dayjs`. Невалидная дата возвращается как невалидный `Dayjs`.
 */
export function toDay(value: unknown): Dayjs {
  if (typeof value === 'string') {
    return fromText(value);
  }

  if (value instanceof Date || typeof value === 'number') {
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
