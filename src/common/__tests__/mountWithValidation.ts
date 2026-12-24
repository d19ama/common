import {
  type Component,
  defineComponent,
  h,
  reactive,
} from 'vue';
import { mount } from '@vue/test-utils';
import useVuelidate, {
  type BaseValidation,
  type ValidationArgs,
} from '@vuelidate/core';

type Options = {
  // Дженерик-компоненты (`CommonSelect`) не ложатся в `Component`, поэтому `object`.
  component: object;
  rules: ValidationArgs;
  initial: unknown;
  // Имя модели поля: `value`, `date`. Без неё значение в поле не передаётся.
  model?: string;
  props?: Record<string, unknown>;
  // Обработчики событий компонента, например `onUpdate:file`. Результат пишется в состояние.
  listen?: Record<string, (payload: never) => unknown>;
};

/**
 * Поле внутри хоста с настоящим Vuelidate: так проверяется то, что видит хост,
 * а не заглушка `validation`.
 */
export function mountWithValidation(options: Options) {
  const state = reactive<{ value: unknown }>({
    value: options.initial,
  });

  let validation: BaseValidation | undefined;

  const Host = defineComponent({
    setup() {
      const v$ = useVuelidate({
        value: options.rules,
      }, state);

      return () => {
        validation = v$.value.value as BaseValidation;

        const modelProps: Record<string, unknown> = options.model
          ? {
              [options.model]: state.value,
              [`onUpdate:${options.model}`]: (next: unknown) => {
                state.value = next;
              },
            }
          : {};

        const listeners: Record<string, unknown> = {};

        Object.entries(options.listen ?? {}).forEach(([
          name,
          handler,
        ]) => {
          listeners[name] = (payload: never) => {
            state.value = handler(payload);
          };
        });

        return h(options.component as Component, {
          ...options.props,
          ...modelProps,
          ...listeners,
          validation,
        });
      };
    },
  });

  const wrapper = mount(Host, {
    attachTo: document.body,
  });

  return {
    wrapper,
    state,
    getValidation: (): BaseValidation => validation as BaseValidation,
  };
}
