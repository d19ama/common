import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import { mount } from '@vue/test-utils';
import {
  defineComponent,
  nextTick,
  ref,
} from 'vue';
import { CommonTransition } from '../index';

const transitionStubs = {
  Transition: false,
  transition: false,
};

function mountHost(options: {
  appear?: boolean;
  mode?: 'out-in' | 'in-out' | 'default';
  css?: boolean;
  duration?: number;
} = {}) {
  const Host = defineComponent({
    components: {
      CommonTransition,
    },
    setup() {
      const visible = ref(true);
      const showFirst = ref(true);

      return {
        appear: options.appear ?? false,
        mode: options.mode,
        css: options.css ?? true,
        duration: options.duration,
        visible,
        showFirst,
      };
    },
    template: `
      <div>
        <CommonTransition
          class="host-class"
          id="host-id"
          :appear="appear"
          :css="css"
          :duration="duration"
        >
          <p
            v-if="visible"
            class="fade-target"
          >
            Текст
          </p>
        </CommonTransition>
        <CommonTransition :mode="mode">
          <p
            v-if="showFirst"
            key="first"
            class="panel-first"
          >
            Первая
          </p>
          <p
            v-else
            key="second"
            class="panel-second"
          >
            Вторая
          </p>
        </CommonTransition>
      </div>
    `,
  });

  return mount(Host, {
    attachTo: document.body,
    global: {
      stubs: transitionStubs,
    },
  });
}

describe('component CommonTransition', () => {
  it('рисует слот и переносит class и id хоста на дочерний узел', () => {
    const wrapper = mountHost();
    const target = wrapper.find('.fade-target');

    expect(target.exists()).toBe(true);
    expect(target.text()).toBe('Текст');
    expect(target.classes()).toContain('host-class');
    expect(target.attributes('id')).toBe('host-id');

    wrapper.unmount();
  });

  it('не запускает enter-классы при монтировании без appear', () => {
    const wrapper = mountHost();
    const target = wrapper.find('.fade-target');

    expect(target.classes()).not.toContain('common-transition-fade-enter-from');
    expect(target.classes()).not.toContain('common-transition-fade-enter-active');

    wrapper.unmount();
  });

  it('ставит enter-классы при appear', () => {
    const wrapper = mountHost({
      appear: true,
    });
    const target = wrapper.find('.fade-target');

    expect(target.classes()).toContain('common-transition-fade-enter-from');
    expect(target.classes()).toContain('common-transition-fade-enter-active');

    wrapper.unmount();
  });

  it('ставит leave-классы при скрытии слота', async () => {
    const wrapper = mountHost();

    wrapper.vm.visible = false;
    await nextTick();

    const target = wrapper.find('.fade-target');

    expect(target.exists()).toBe(true);
    expect(target.classes()).toContain('common-transition-fade-leave-from');
    expect(target.classes()).toContain('common-transition-fade-leave-active');

    wrapper.unmount();
  });

  it('в режиме out-in сначала снимает текущую панель', async () => {
    const wrapper = mountHost({
      mode: 'out-in',
    });

    wrapper.vm.showFirst = false;
    await nextTick();

    expect(wrapper.find('.panel-first').exists()).toBe(true);
    expect(wrapper.find('.panel-first').classes()).toContain('common-transition-fade-leave-active');
    expect(wrapper.find('.panel-second').exists()).toBe(false);

    wrapper.unmount();
  });

  it('при css=false не ставит классы анимации и сразу снимает узел', async () => {
    const wrapper = mountHost({
      appear: true,
      css: false,
    });
    const appeared = wrapper.find('.fade-target');

    expect(appeared.classes()).not.toContain('common-transition-fade-enter-active');

    wrapper.vm.visible = false;
    await nextTick();

    expect(wrapper.find('.fade-target').exists()).toBe(false);

    wrapper.unmount();
  });

  it('пробрасывает хук after-enter на внутренний Transition', async () => {
    const onAfterEnter = vi.fn();
    const Host = defineComponent({
      components: {
        CommonTransition,
      },
      setup() {
        return {
          onAfterEnter,
        };
      },
      template: `
        <CommonTransition
          appear
          :duration="0"
          @after-enter="onAfterEnter"
        >
          <p class="hook-target">
            Текст
          </p>
        </CommonTransition>
      `,
    });

    const wrapper = mount(Host, {
      attachTo: document.body,
      global: {
        stubs: transitionStubs,
      },
    });

    await nextTick();
    await vi.waitFor(() => {
      expect(onAfterEnter).toHaveBeenCalled();
    });

    wrapper.unmount();
  });

  it('не использует устаревший префикс fade-', () => {
    const wrapper = mountHost({
      appear: true,
    });
    const target = wrapper.find('.fade-target');

    expect(target.classes()).not.toContain('fade-enter-from');
    expect(target.classes()).not.toContain('fade-enter-active');

    wrapper.unmount();
  });
});
