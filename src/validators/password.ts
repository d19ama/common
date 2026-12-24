import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import { isEmpty } from './shared';
import { plural } from '@/format';

export type PasswordOptions = {
  /** Минимальная длина. По умолчанию 8 */
  minLength?: number;
  /** Хотя бы одна буква любого алфавита. По умолчанию `true` */
  letter?: boolean;
  /** Хотя бы одна цифра. По умолчанию `true` */
  digit?: boolean;
  /** Строчная и заглавная буквы. По умолчанию `false` */
  mixedCase?: boolean;
  /** Хотя бы один символ, не буква, не цифра и не пробел. По умолчанию `false` */
  special?: boolean;
};

const PASSWORD_DEFAULTS: Required<PasswordOptions> = {
  minLength: 8,
  letter: true,
  digit: true,
  mixedCase: false,
  special: false,
};

// Первое невыполненное требование: его же показывает сообщение об ошибке.
function getProblem(value: unknown, options: Required<PasswordOptions>): string | null {
  const text: string = typeof value === 'string'
    ? value
    : '';

  if (text.length < options.minLength) {
    const count: string = plural(options.minLength, {
      one: 'символа',
      few: 'символов',
      many: 'символов',
    });

    return `Пароль должен содержать не менее ${count}`;
  }

  if (options.mixedCase && !(/\p{Ll}/u.test(text) && /\p{Lu}/u.test(text))) {
    return 'Пароль должен содержать строчную и заглавную буквы';
  }

  if (options.letter && !/\p{L}/u.test(text)) {
    return 'Пароль должен содержать букву';
  }

  if (options.digit && !/\d/.test(text)) {
    return 'Пароль должен содержать цифру';
  }

  if (options.special && !/[^\p{L}\p{N}\s]/u.test(text)) {
    return 'Пароль должен содержать специальный символ';
  }

  return null;
}

/**
 * Сложность пароля. Сообщение называет первое невыполненное требование.
 */
export function password(options: PasswordOptions = {}): ValidationRuleWithParams {
  const resolved: Required<PasswordOptions> = {
    ...PASSWORD_DEFAULTS,
    ...options,
  };

  return helpers.withMessage(({
    $model,
  }) => {
    return getProblem($model, resolved) ?? '';
  }, helpers.withParams({
    ...resolved,
  }, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    return getProblem(value, resolved) === null;
  }));
}
