import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { CommonInputFile } from '../index';

function createFile(
  name: string,
  size: number,
  type: string,
): File {
  const file = new File(
    [
      'a'.repeat(size),
    ],
    name,
    {
      type,
    },
  );

  return file;
}

describe('component CommonInputFile', () => {
  it('связывает поле с подписью и оставляет нативный file input в обходе с клавиатуры', () => {
    const wrapper = mount(CommonInputFile, {
      props: {
        id: 'avatar',
        name: 'avatar',
        label: 'Аватар',
        required: true,
      },
    });

    const input = wrapper.get('input[type="file"]');
    const label = wrapper.get('label');

    expect(input.attributes('id')).toBe('avatar');
    expect(input.attributes('name')).toBe('avatar');
    expect(input.attributes('required')).toBeDefined();
    expect(input.attributes('accept')).toContain('image/png');
    expect(label.attributes('for')).toBe('avatar');
  });

  it('ставит disabled на нативный инпут', () => {
    const wrapper = mount(CommonInputFile, {
      props: {
        disabled: true,
      },
    });

    expect(wrapper.get('input[type="file"]').attributes('disabled')).toBeDefined();
  });

  it('шлёт update:file и показывает имя выбранного файла', async () => {
    const wrapper = mount(CommonInputFile, {
      props: {
        type: 'file',
        acceptType: 'json',
      },
    });

    const file = createFile(
      'data.json',
      4,
      'application/json',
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

    expect(wrapper.emitted('update:file')?.[0]?.[0]).toBe(file);
    expect(wrapper.text()).toContain('data.json');
  });

  it('не принимает файл больше acceptSize и показывает ошибку', async () => {
    const wrapper = mount(CommonInputFile, {
      props: {
        type: 'file',
        acceptSize: 2,
      },
    });

    const file = createFile(
      'big.png',
      8,
      'image/png',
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

    expect(wrapper.emitted('update:file')).toBeUndefined();
    expect(wrapper.text()).toContain('Размер файла превышает допустимый');
    expect(wrapper.get('input[type="file"]').attributes('aria-invalid')).toBe('true');
  });

  it('при multiple шлёт список файлов и оставляет update:file с первым', async () => {
    const wrapper = mount(CommonInputFile, {
      props: {
        type: 'file',
        multiple: true,
        acceptType: 'json',
      },
    });

    const firstFile = createFile(
      'one.json',
      4,
      'application/json',
    );
    const secondFile = createFile(
      'two.json',
      4,
      'application/json',
    );
    const input = wrapper.get('input[type="file"]');

    Object.defineProperty(
      input.element,
      'files',
      {
        value: [
          firstFile,
          secondFile,
        ],
      },
    );

    await input.trigger('change');

    expect(wrapper.emitted('update:file')?.[0]?.[0]).toBe(firstFile);
    expect(wrapper.emitted('update:files')?.[0]?.[0]).toEqual([
      firstFile,
      secondFile,
    ]);
    expect(wrapper.text()).toContain('one.json, two.json');
  });

  it('в compact прячет плейсхолдер и после выбора пишет имя файла на кнопку', async () => {
    const wrapper = mount(CommonInputFile, {
      props: {
        type: 'file',
        compact: true,
        buttonText: 'Выбрать фото',
        placeholder: 'JPEG, PNG, GIF или WebP',
      },
    });

    expect(wrapper.find('.common-input-file__placeholder').exists()).toBe(false);
    expect(wrapper.get('.common-input-file__button').text()).toBe('Выбрать фото');
    expect(wrapper.classes()).toContain('common-input-file--compact');

    const file = createFile(
      'avatar.png',
      4,
      'image/png',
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

    expect(wrapper.emitted('update:file')?.[0]?.[0]).toBe(file);
    expect(wrapper.get('.common-input-file__button').text()).toBe('avatar.png');
    expect(wrapper.text()).not.toContain('JPEG, PNG, GIF или WebP');
  });

  it('без multiple не шлёт update:files', async () => {
    const wrapper = mount(CommonInputFile, {
      props: {
        type: 'file',
        acceptType: 'json',
      },
    });

    const file = createFile(
      'data.json',
      4,
      'application/json',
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

    expect(wrapper.emitted('update:file')?.[0]?.[0]).toBe(file);
    expect(wrapper.emitted('update:files')).toBeUndefined();
  });

  it('при multiple отклоняет выбор, если хотя бы один файл больше acceptSize', async () => {
    const wrapper = mount(CommonInputFile, {
      props: {
        type: 'file',
        multiple: true,
        acceptSize: 4,
      },
    });

    const firstFile = createFile(
      'ok.png',
      4,
      'image/png',
    );
    const secondFile = createFile(
      'big.png',
      8,
      'image/png',
    );
    const input = wrapper.get('input[type="file"]');

    Object.defineProperty(
      input.element,
      'files',
      {
        value: [
          firstFile,
          secondFile,
        ],
      },
    );

    await input.trigger('change');

    expect(wrapper.emitted('update:file')).toBeUndefined();
    expect(wrapper.emitted('update:files')).toBeUndefined();
    expect(wrapper.text()).toContain('Размер файла превышает допустимый');
  });
});
