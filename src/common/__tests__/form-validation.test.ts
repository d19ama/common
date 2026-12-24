import {
  describe,
  expect,
  it,
} from 'vitest';
import { nextTick } from 'vue';
import { mountWithValidation } from './mountWithValidation';
import { CommonInput } from '@/modules/CommonInput';
import { CommonTextarea } from '@/modules/CommonTextarea';
import { CommonInputFile } from '@/modules/CommonInputFile';
import { CommonDatePicker } from '@/modules/CommonDatePicker';
import { CommonCombobox } from '@/modules/CommonCombobox';
import { CommonSelect } from '@/modules/CommonSelect';
import {
  minDate,
  required,
} from '@/validators';

const REQUIRED_TEXT = 'Обязательное поле';

describe('поля формы с Vuelidate', () => {
  describe('commonInput', () => {
    it('«трогает» поле на blur, показывает сообщение и связывает его с инпутом', async () => {
      const {
        wrapper,
        getValidation,
      } = mountWithValidation({
        component: CommonInput,
        rules: {
          required,
        },
        initial: '',
        model: 'value',
        props: {
          id: 'name',
          label: 'Имя',
        },
      });

      const input = wrapper.get('input');

      expect(wrapper.find('.input-base__error').exists()).toBe(false);
      expect(input.attributes('aria-describedby')).toBeUndefined();

      await input.trigger('blur');
      await nextTick();

      expect(getValidation().$dirty).toBe(true);
      expect(wrapper.get('.input-base__error').text()).toBe(REQUIRED_TEXT);
      expect(wrapper.get('.input-base__error').attributes('role')).toBe('alert');
      expect(input.attributes('aria-invalid')).toBe('true');
      expect(input.attributes('aria-describedby')).toBe('name-error');

      wrapper.unmount();
    });

    it('на ввод вроде «1e» в числовом поле показывает ошибку, а не пустое значение', async () => {
      const {
        wrapper,
      } = mountWithValidation({
        component: CommonInput,
        rules: {},
        initial: '',
        model: 'value',
        props: {
          type: 'number',
        },
      });

      const input = wrapper.get('input');

      Object.defineProperty(
        input.element,
        'validity',
        {
          configurable: true,
          value: {
            badInput: true,
          },
        },
      );

      await input.trigger('input');

      expect(wrapper.get('.input-base__error').text()).toBe('Введите число');
      expect(input.attributes('aria-invalid')).toBe('true');

      Object.defineProperty(
        input.element,
        'validity',
        {
          configurable: true,
          value: {
            badInput: false,
          },
        },
      );

      await input.trigger('input');

      expect(wrapper.find('.input-base__error').exists()).toBe(false);
      expect(input.attributes('aria-invalid')).toBeUndefined();

      wrapper.unmount();
    });
  });

  describe('commonTextarea', () => {
    it('«трогает» поле на blur и описывает его ошибкой и счётчиком', async () => {
      const {
        wrapper,
        getValidation,
      } = mountWithValidation({
        component: CommonTextarea,
        rules: {
          required,
        },
        initial: '',
        model: 'value',
        props: {
          id: 'about',
        },
      });

      const field = wrapper.get('textarea');

      expect(field.attributes('aria-describedby')).toBe('about-counter');

      await field.trigger('blur');
      await nextTick();

      expect(getValidation().$dirty).toBe(true);
      expect(wrapper.get('.input-base__error').text()).toBe(REQUIRED_TEXT);
      expect(field.attributes('aria-invalid')).toBe('true');
      expect(field.attributes('aria-describedby')).toBe('about-error about-counter');

      wrapper.unmount();
    });
  });

  describe('commonInputFile', () => {
    it('принимает первый файл при правиле required и пустой модели', async () => {
      const {
        wrapper,
        getValidation,
      } = mountWithValidation({
        component: CommonInputFile,
        rules: {
          required,
        },
        initial: undefined,
        props: {
          type: 'file',
        },
        listen: {
          'onUpdate:file': (file: never) => file,
        },
      });

      const file = new File(
        [
          'a',
        ],
        'photo.png',
        {
          type: 'image/png',
        },
      );
      const input = wrapper.get('input[type="file"]');

      Object.defineProperty(
        input.element,
        'files',
        {
          value: [
            file,
          ],
        },
      );

      await input.trigger('change');
      await nextTick();

      expect(getValidation().$invalid).toBe(false);
      expect(wrapper.find('.input-base__error').exists()).toBe(false);

      wrapper.unmount();
    });

    it('даёт заменить файл, который не прошёл правило, на верный', async () => {
      const {
        wrapper,
        getValidation,
      } = mountWithValidation({
        component: CommonInputFile,
        rules: {
          required,
          sizeLimit: (value: unknown) => !value || (value as File).size <= 2,
        },
        initial: undefined,
        props: {
          type: 'file',
        },
        listen: {
          'onUpdate:file': (file: never) => file,
        },
      });

      const input = wrapper.get('input[type="file"]');

      async function pick(file: File): Promise<void> {
        Object.defineProperty(
          input.element,
          'files',
          {
            configurable: true,
            value: [
              file,
            ],
          },
        );

        await input.trigger('change');
        await nextTick();
      }

      await pick(new File([
        'abcd',
      ], 'big.png'));

      expect(getValidation().$invalid).toBe(true);

      await pick(new File([
        'a',
      ], 'small.png'));

      expect(getValidation().$invalid).toBe(false);

      wrapper.unmount();
    });
  });

  describe('commonDatePicker', () => {
    it('связывает подпись с инпутом календаря и «трогает» поле на blur', async () => {
      const {
        wrapper,
        getValidation,
      } = mountWithValidation({
        component: CommonDatePicker,
        rules: {
          required,
        },
        initial: '',
        model: 'date',
        props: {
          id: 'birth',
          label: 'Дата рождения',
        },
      });

      const input = wrapper.get('[data-test-id="dp-input"]');

      expect(input.attributes('id')).toBe('dp-input-birth');
      expect(wrapper.get('label').attributes('for')).toBe('dp-input-birth');

      await input.trigger('blur');
      await nextTick();

      expect(getValidation().$dirty).toBe(true);
      expect(wrapper.get('.input-base__error').text()).toBe(REQUIRED_TEXT);
      expect(input.attributes('aria-invalid')).toBe('true');

      wrapper.unmount();
    });

    it('считает модель-строку `гггг.мм.дд` датой для minDate', async () => {
      const {
        getValidation,
        wrapper,
      } = mountWithValidation({
        component: CommonDatePicker,
        rules: {
          minDate: minDate('2024-05-10'),
        },
        initial: '2024.05.09',
        model: 'date',
      });

      expect(getValidation().$invalid).toBe(true);

      wrapper.unmount();
    });
  });

  describe('commonCombobox', () => {
    it('«трогает» поле на уходе фокуса, даже если список не открывался', async () => {
      const {
        wrapper,
        getValidation,
      } = mountWithValidation({
        component: CommonCombobox,
        rules: {
          required,
        },
        initial: '',
        model: 'value',
        props: {
          options: [],
        },
      });

      const input = wrapper.get('input.common-combobox__field');

      await input.trigger('focus');
      await input.trigger('blur');
      await input.trigger('focusout');
      await nextTick();

      expect(getValidation().$dirty).toBe(true);
      expect(wrapper.get('.input-base__error').text()).toBe(REQUIRED_TEXT);
      expect(input.attributes('aria-invalid')).toBe('true');
      expect(input.attributes('aria-describedby')).toContain('-error');

      wrapper.unmount();
    });

    it('связывает подпись с полем поиска', () => {
      const {
        wrapper,
      } = mountWithValidation({
        component: CommonCombobox,
        rules: {},
        initial: '',
        model: 'value',
        props: {
          label: 'Город',
          options: [],
        },
      });

      const input = wrapper.get('input.common-combobox__field');

      expect(wrapper.get('label').attributes('for')).toBe(input.attributes('id'));

      wrapper.unmount();
    });
  });

  describe('commonSelect', () => {
    const options = [
      {
        id: '1',
        text: 'One',
        selected: false,
        disabled: false,
      },
    ];

    it('«трогает» поле на уходе фокуса при закрытом списке', async () => {
      const {
        wrapper,
        getValidation,
      } = mountWithValidation({
        component: CommonSelect,
        rules: {
          required,
        },
        initial: '',
        model: 'value',
        props: {
          options,
        },
      });

      const control = wrapper.get('.select-base__control');

      await control.trigger('focusout');
      await nextTick();

      expect(getValidation().$dirty).toBe(true);
      expect(wrapper.get('.input-base__error').text()).toBe(REQUIRED_TEXT);
      expect(control.attributes('aria-invalid')).toBe('true');

      wrapper.unmount();
    });

    it('error=false гасит и рамку, и aria-invalid при ошибке Vuelidate', async () => {
      const {
        wrapper,
        getValidation,
      } = mountWithValidation({
        component: CommonSelect,
        rules: {
          required,
        },
        initial: '',
        model: 'value',
        props: {
          options,
          error: false,
        },
      });

      getValidation().$touch();
      await nextTick();

      expect(wrapper.classes()).not.toContain('input-base--error');
      expect(wrapper.get('.select-base__control').attributes('aria-invalid')).toBeUndefined();

      wrapper.unmount();
    });

    it('называет список подписью и описывает ошибкой по id', async () => {
      const {
        wrapper,
        getValidation,
      } = mountWithValidation({
        component: CommonSelect,
        rules: {
          required,
        },
        initial: '',
        model: 'value',
        props: {
          options,
          label: 'Страна',
        },
      });

      const control = wrapper.get('.select-base__control');
      const label = wrapper.get('.input-base__label');

      expect(label.element.tagName).toBe('DIV');
      expect(control.attributes('aria-labelledby')).toBe(label.attributes('id'));
      expect(control.attributes('aria-describedby')).toBeUndefined();

      getValidation().$touch();
      await nextTick();

      expect(control.attributes('aria-describedby')).toBe(wrapper.get('.input-base__error').attributes('id'));

      wrapper.unmount();
    });
  });
});
