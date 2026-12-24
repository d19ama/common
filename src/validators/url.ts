import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { isEmpty } from './shared';

// Схема обязательна: `example.com` без `https://` не проходит.
const URL_SCHEME_PATTERN: RegExp = /^https?:\/\//i;

function isUrl(value: string): boolean {
  if (/\s/.test(value) || !URL_SCHEME_PATTERN.test(value)) {
    return false;
  }

  try {
    const {
      hostname,
    } = new URL(value);

    // Хост без точки допустим только у localhost и IPv6 в скобках.
    return hostname === 'localhost' || hostname.startsWith('[') || (hostname.includes('.') && !hostname.endsWith('.'));
  } catch {
    return false;
  }
}

/**
 * Адрес `http://` или `https://` с хостом. Другие схемы (`javascript:`, `ftp:`) не проходят.
 */
export const url: ValidationRuleWithParams = helpers.withMessage('Некорректная ссылка', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return typeof value === 'string' && isUrl(value);
});
