import {
  describe,
  expect,
  it,
} from 'vitest';
import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { CommonImage } from '../../CommonImage';
import { CommonCard } from '../index';

describe('component CommonCard', () => {
  it('по умолчанию рисует article с классами размера и темы', () => {
    const wrapper = mount(CommonCard, {
      slots: {
        default: 'Текст карточки',
      },
    });

    expect(wrapper.element.tagName).toBe('ARTICLE');
    expect(wrapper.classes()).toContain('common-card');
    expect(wrapper.classes()).toContain('common-card--size-md');
    expect(wrapper.classes()).toContain('common-card--theme-primary');
    expect(wrapper.classes()).toContain('common-card--theme-style-shadow');
    expect(wrapper.text()).toContain('Текст карточки');
  });

  it('рисует слоты media, header, default, footer и actions', () => {
    const wrapper = mount(CommonCard, {
      slots: {
        media: '<span class="host-media">Медиа</span>',
        header: '<span class="host-header">Шапка</span>',
        default: '<span class="host-body">Тело</span>',
        footer: '<span class="host-footer">Подвал</span>',
        actions: '<button type="button" class="host-actions">Действие</button>',
      },
    });

    expect(wrapper.find('.common-card__media .host-media').exists()).toBe(true);
    expect(wrapper.find('.common-card__header .host-header').exists()).toBe(true);
    expect(wrapper.find('.common-card__content .host-body').exists()).toBe(true);
    expect(wrapper.find('.common-card__footer .host-footer').exists()).toBe(true);
    expect(wrapper.find('.common-card__actions .host-actions').exists()).toBe(true);
  });

  it('ставит запрошенный тег div', () => {
    const wrapper = mount(CommonCard, {
      props: {
        tag: 'div',
      },
      slots: {
        default: 'Вложенный блок',
      },
    });

    expect(wrapper.element.tagName).toBe('DIV');
  });

  it('подменяет неизвестный tag на article', () => {
    const wrapper = mount(CommonCard, {
      props: {
        tag: 'section' as 'article',
      },
      slots: {
        default: 'Безопасный корень',
      },
    });

    expect(wrapper.element.tagName).toBe('ARTICLE');
  });

  it('ставит классы размера, темы и стиля', () => {
    const wrapper = mount(CommonCard, {
      props: {
        size: 'lg',
        theme: 'secondary',
        themeStyle: 'outline',
      },
      slots: {
        default: 'Контур',
      },
    });

    expect(wrapper.classes()).toContain('common-card--size-lg');
    expect(wrapper.classes()).toContain('common-card--theme-secondary');
    expect(wrapper.classes()).toContain('common-card--theme-style-outline');
    expect(wrapper.classes()).not.toContain('common-card--size-md');
    expect(wrapper.classes()).not.toContain('common-card--theme-primary');
    expect(wrapper.classes()).not.toContain('common-card--theme-style-shadow');
  });

  it('по умолчанию ставит стиль shadow', () => {
    const wrapper = mount(CommonCard, {
      slots: {
        default: 'Тень',
      },
    });

    expect(wrapper.classes()).toContain('common-card--theme-primary');
    expect(wrapper.classes()).toContain('common-card--theme-style-shadow');
    expect(wrapper.classes()).not.toContain('common-card--theme-style-outline');
  });

  it('подменяет неизвестные size, theme и themeStyle на значения по умолчанию', () => {
    const wrapper = mount(CommonCard, {
      props: {
        size: 'xxl' as 'md',
        theme: 'brand' as 'primary',
        themeStyle: 'ghost' as 'shadow',
      },
      slots: {
        default: 'Дефолт',
      },
    });

    expect(wrapper.classes()).toContain('common-card--size-md');
    expect(wrapper.classes()).toContain('common-card--theme-primary');
    expect(wrapper.classes()).toContain('common-card--theme-style-shadow');
  });

  it('оставляет атрибуты хоста на корне', () => {
    const wrapper = mount(CommonCard, {
      attrs: {
        'id': 'entity-card',
        'class': 'host-card',
        'aria-label': 'Карточка заказа',
      },
      slots: {
        default: 'Заказ',
      },
    });

    expect(wrapper.attributes('id')).toBe('entity-card');
    expect(wrapper.classes()).toContain('host-card');
    expect(wrapper.classes()).toContain('common-card');
    expect(wrapper.attributes('aria-label')).toBe('Карточка заказа');
  });

  it('не делает корень кнопкой и не ставит карточке роль клика', () => {
    const wrapper = mount(CommonCard, {
      slots: {
        default: 'Статичный блок',
        actions: '<button type="button" class="host-action">Открыть</button>',
      },
    });

    expect(wrapper.element.tagName).toBe('ARTICLE');
    expect(wrapper.element.tagName).not.toBe('BUTTON');
    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.attributes('tabindex')).toBeUndefined();
    expect(wrapper.find('.host-action').exists()).toBe(true);
  });

  it('сохраняет alt у CommonImage в слоте media', () => {
    const Host = defineComponent({
      components: {
        CommonCard,
        CommonImage,
      },
      template: `
        <CommonCard>
          <template #media>
            <CommonImage
              src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="
              alt="Обложка сущности"
            />
          </template>
          Описание
        </CommonCard>
      `,
    });

    const wrapper = mount(Host);

    const image = wrapper.get('img');

    expect(image.attributes('alt')).toBe('Обложка сущности');
    expect(wrapper.find('.common-card__media img').exists()).toBe(true);
  });
});
