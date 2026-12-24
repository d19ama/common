import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { isEmpty } from './shared';

// Локальная часть — ASCII по RFC 5322. Домен допускает кириллицу (`почта@мой-сайт.рф`),
// зона — от двух букв или punycode (`xn--p1ai`).
const EMAIL_PATTERN: RegExp = /^[\w!#$%&'*+/=?^`{|}~-]+(?:\.[\w!#$%&'*+/=?^`{|}~-]+)*@(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,61}[\p{L}\p{N}])?\.)+(?:\p{L}{2,}|xn--[a-z0-9-]{1,59})$/iu;

const EMAIL_MAX_LENGTH: number = 254;
const EMAIL_LOCAL_MAX_LENGTH: number = 64;

function isEmail(value: string): boolean {
  if (value.length > EMAIL_MAX_LENGTH) {
    return false;
  }

  const local: string = value.split('@')[0] ?? '';

  return local.length <= EMAIL_LOCAL_MAX_LENGTH && EMAIL_PATTERN.test(value);
}

export const email: ValidationRuleWithParams = helpers.withMessage('Некорректный email', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return typeof value === 'string' && isEmail(value);
});
