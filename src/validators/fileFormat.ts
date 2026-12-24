import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';
import {
  everyItem,
  isEmpty,
} from './shared';

function getName(item: unknown): string {
  if (typeof item === 'string') {
    return item;
  }

  if (typeof item === 'object' && item !== null && 'name' in item && typeof item.name === 'string') {
    return item.name;
  }

  return '';
}

/**
 * Расширение имени файла входит в список. Принимает `File`, имя файла
 * и массив таких значений. Список без точки и без учёта регистра: `['jpg', 'png']`.
 */
export function fileFormat(extensions: string[]): ValidationRuleWithParams {
  const normalized: string[] = extensions.map((extension) => {
    return extension.trim().replace(/^\./, '').toLowerCase();
  });

  return helpers.withMessage(({
    $params,
  }) => {
    return `Допустимые форматы: ${$params.extensions.join(', ')}`;
  }, helpers.withParams({
    extensions: normalized,
  }, (value: unknown) => {
    if (isEmpty(value)) {
      return true;
    }

    return everyItem(value, (item) => {
      const name: string = getName(item).trim().toLowerCase();

      return normalized.some((extension) => {
        // Пустое имя перед точкой (`.jpg`) — это скрытый файл, а не картинка.
        return name.length > extension.length + 1 && name.endsWith(`.${extension}`);
      });
    });
  }));
}
