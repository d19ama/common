import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  everyItem,
  formatBytes,
  isEmpty,
  parseNumber,
} from './shared';
import { COMMON_MAX_FILE_SIZE } from '@/constants';

// Размер data URL: base64 занимает 4 символа на 3 байта, `=` в конце — добивка.
function getDataUrlSize(value: string): number {
  const payload: string = value.slice(value.indexOf(',') + 1);
  const padding: number = payload.endsWith('==')
    ? 2
    : Number(payload.endsWith('='));

  return Math.floor(payload.length * 3 / 4) - padding;
}

function getSize(item: unknown): number {
  if (typeof Blob !== 'undefined' && item instanceof Blob) {
    return item.size;
  }

  if (typeof item === 'string' && item.startsWith('data:')) {
    return getDataUrlSize(item);
  }

  return parseNumber(item);
}

/**
 * Размер файла не больше лимита. Принимает `File`, data URL, число байт
 * и массив таких значений. Размер ровно в лимит проходит.
 */
export function fileSize(maxFileSize: number = COMMON_MAX_FILE_SIZE): ValidationRuleWithParams {
  return helpers.withMessage(({
    $params,
  }) => {
    return `Размер файла не должен превышать ${formatBytes($params.maxFileSize)}`;
  }, helpers.withParams({
    maxFileSize,
  }, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    return everyItem(value, (item) => {
      return getSize(item) <= maxFileSize;
    });
  }));
}
