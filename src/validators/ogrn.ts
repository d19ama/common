import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { isEmpty } from './shared';

function isOgrn(value: string): boolean {
  if (!/^\d+$/.test(value)) {
    return false;
  }

  // ОГРН — 13 цифр, ОГРНИП — 15. Делитель 11 и 13 соответственно.
  const divider: number = value.length === 13
    ? 11
    : 13;

  if (value.length !== 13 && value.length !== 15) {
    return false;
  }

  const body: string = value.slice(0, -1);

  return Number(body) % divider % 10 === Number(value.slice(-1));
}

/**
 * ОГРН организации (13 цифр) или ОГРНИП (15 цифр), с контрольной цифрой.
 */
export const ogrn: ValidationRuleWithParams = helpers.withMessage('Некорректный ОГРН', (value: unknown) => {
  if (isEmpty(value)) {
    return true;
  }

  return isOgrn(String(value));
});
