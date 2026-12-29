<script lang="ts" setup>
import { computed } from 'vue';
import {
  CommonIcon,
  type CommonIconName,
  type CommonIconSize,
} from '../CommonIcon';
import {
  CommonTitle,
  type CommonTitleTags,
} from '../CommonTitle';
import type {
  CommonEmptyProps,
  CommonEmptySize,
  CommonEmptySlots,
} from './types';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';
import { useComponentId } from '@/common/composables';

const props = withDefaults(defineProps<CommonEmptyProps>(), {
  title: '',
  text: '',
  icon: 'list',
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
  inverted: false,
});

const slots = defineSlots<CommonEmptySlots>();

const titleId = useComponentId('common-empty-title');

const DEFAULT_ICON: CommonIconName = 'list';

function resolveEmptySize(value: unknown): CommonEmptySize {
  if (
    value === 'xs'
    || value === 'sm'
    || value === 'md'
    || value === 'lg'
    || value === 'xl'
  ) {
    return value;
  }

  return COMMON_GLOBAL_PROP_SIZE_DEFAULT;
}

function resolveEmptyIcon(value: unknown): CommonIconName {
  if (typeof value === 'string' && value) {
    return value as CommonIconName;
  }

  return DEFAULT_ICON;
}

const resolvedSize = computed<CommonEmptySize>(() => {
  return resolveEmptySize(props.size);
});

const resolvedIcon = computed<CommonIconName>(() => {
  return resolveEmptyIcon(props.icon);
});

const iconSize = computed<CommonIconSize>(() => {
  // Глиф пустого состояния крупнее текста: md берёт lg, крупный блок — xl.
  if (resolvedSize.value === 'lg' || resolvedSize.value === 'xl') {
    return 'xl';
  }

  return 'lg';
});

const titleTag = computed<CommonTitleTags>(() => {
  // Пустой блок не должен всегда становиться h1 страницы.
  return 'h3';
});

const titleSize = computed<CommonTitleTags>(() => {
  if (resolvedSize.value === 'xs' || resolvedSize.value === 'sm') {
    return 'h6';
  }

  if (resolvedSize.value === 'xl') {
    return 'h4';
  }

  return 'h5';
});

const hasTitle = computed<boolean>(() => {
  return Boolean(slots.title || props.title);
});

const hasBody = computed<boolean>(() => {
  return Boolean(slots.default || props.text);
});

const labelledBy = computed<string | undefined>(() => {
  if (!hasTitle.value) {
    return undefined;
  }

  return titleId;
});

const elementClass = computed<HTMLElementClass>(() => {
  return [
    `common-empty--size-${resolvedSize.value}`,
    {
      'common-empty--inverted': props.inverted,
    },
  ];
});
</script>

<template>
  <section
    class="common-empty"
    :class="elementClass"
    :aria-labelledby="labelledBy"
  >
    <div class="common-empty__icon">
      <slot name="icon">
        <CommonIcon
          :name="resolvedIcon"
          :size="iconSize"
        />
      </slot>
    </div>
    <div
      v-if="hasTitle"
      :id="titleId"
      class="common-empty__title"
    >
      <slot name="title">
        <CommonTitle
          :tag="titleTag"
          :size="titleSize"
          :text="props.title"
          :inverted="props.inverted"
        />
      </slot>
    </div>
    <div
      v-if="hasBody"
      class="common-empty__text"
    >
      <slot>
        {{ props.text }}
      </slot>
    </div>
    <div
      v-if="slots.actions"
      class="common-empty__actions"
    >
      <slot name="actions" />
    </div>
  </section>
</template>

<style lang="scss">
@import './assets/styles/index.scss';

.common-empty {
  $parent: &;

  box-sizing: border-box;
  display: flex;
  flex-flow: column nowrap;
  align-items: center;
  justify-content: center;
  width: 100%;
  text-align: center;
  color: var(--common-empty-color);
  // Тот же стек, что у body: без запасных семейств браузер рисует свой шрифт, если jb не подключён.
  font-family: var(--common-font-family), Arial, Helvetica, sans-serif;

  &__icon {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    color: var(--common-empty-icon-color);
  }

  &__title {
    min-width: 0;
    max-width: 36rem;
  }

  &__text {
    min-width: 0;
    max-width: 36rem;
    color: var(--common-empty-text-color);
    font-weight: 400;
    line-height: 1.5;
  }

  &__actions {
    display: flex;
    flex-flow: row wrap;
    align-items: center;
    justify-content: center;
  }

  // SIZES
  &--size-xs {
    gap: .5rem;
    padding: 1rem .75rem;
    font-size: .625rem;

    #{$parent}__actions {
      gap: .5rem;
    }
  }

  &--size-sm {
    gap: .75rem;
    padding: 1.25rem 1rem;
    font-size: .75rem;

    #{$parent}__actions {
      gap: .5rem;
    }
  }

  &--size-md {
    gap: 1rem;
    padding: 1.5rem 1rem;
    font-size: .875rem;

    #{$parent}__actions {
      gap: .75rem;
    }
  }

  &--size-lg {
    gap: 1.25rem;
    padding: 2rem 1.25rem;
    font-size: 1rem;

    #{$parent}__actions {
      gap: .75rem;
    }
  }

  &--size-xl {
    gap: 1.5rem;
    padding: 2.5rem 1.5rem;
    font-size: 1.125rem;

    #{$parent}__actions {
      gap: 1rem;
    }
  }

  // На тёмном фоне тёмные токены текста и иконки не читаются.
  &--inverted {
    color: var(--common-empty-inverted-color);

    #{$parent}__icon {
      color: var(--common-empty-inverted-icon-color);
    }

    #{$parent}__text {
      color: var(--common-empty-inverted-text-color);
    }
  }
}

@media (forced-colors: active) {
  .common-empty {
    color: CanvasText;

    .common-empty__icon,
    .common-empty__text {
      color: CanvasText;
    }
  }
}
</style>
