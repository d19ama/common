import { helpers } from '@vuelidate/validators';
import type { ValidationRuleWithParams } from '@vuelidate/core';

// Для чекбокса согласия: обычный `required` пропускает `false`.
export const requiredTrue: ValidationRuleWithParams = helpers.withMessage('Необходимо подтвердить', (value: unknown) => {
  return value === true;
});
