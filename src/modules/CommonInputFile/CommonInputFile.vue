<script lang="ts" setup>
import {
  computed,
  ref,
  useTemplateRef,
} from 'vue';
import type {
  CommonInputFileEmits,
  CommonInputFileProps,
  CommonInputFileSlots,
} from './types';
import { InputBase } from '@/common/components/InputBase';
import { useComponentId } from '@/common/composables';
import type { HTMLElementClass } from '@/types';
import { COMMON_GLOBAL_PROP_SIZE_DEFAULT } from '@/constants';

const props = withDefaults(defineProps<CommonInputFileProps>(), {
  hint: '',
  label: '',
  error: null,
  errorText: '',
  type: 'base64',
  multiple: false,
  required: false,
  placeholder: '...',
  acceptType: 'image',
  acceptSize: 1048576,
  buttonText: 'Загрузить',
  compact: false,
  size: COMMON_GLOBAL_PROP_SIZE_DEFAULT,
});

const emit = defineEmits<CommonInputFileEmits>();

const slots = defineSlots<CommonInputFileSlots>();

const ACCEPT_SETTINGS = {
  image: 'image/jpeg,image/png,image/gif,image/svg+xml,.jpg,.jpeg,.png,.gif,.svg',
  json: 'application/json,.json',
};

const SIZE_ERROR_TEXT = 'Размер файла превышает допустимый';

const input = useTemplateRef<HTMLInputElement>('inputRef');

const currentFiles = ref<File[]>([]);
const sizeError = ref<boolean>(false);

const currentFile = computed<File | undefined>(() => {
  return currentFiles.value[0];
});

// Стабильный id для SSR: случайное имя ломает гидратацию и связь label/for.
const generatedId = useComponentId('common-input-file');

const fieldId = computed<string>(() => {
  return props.id || generatedId;
});

const name = computed<string>(() => {
  return props.name || fieldId.value;
});

const elementClass = computed<HTMLElementClass>(() => {
  const classes: HTMLElementClass = [
    `common-input-file--size-${props.size}`,
  ];

  if (props.compact) {
    classes.push('common-input-file--compact');
  }

  return classes;
});

const hasButton = computed<boolean>(() => {
  return !!slots.button || !!props.buttonText;
});

const selectedFileNames = computed<string>(() => {
  return currentFiles.value.map((file) => {
    return file.name;
  }).join(', ');
});

const fileName = computed<string>(() => {
  if (!currentFiles.value.length) {
    return props.placeholder;
  }

  return selectedFileNames.value;
});

// В компактном виде плейсхолдера нет: выбранное имя занимает кнопку.
const buttonLabel = computed<string>(() => {
  if (props.compact && selectedFileNames.value) {
    return selectedFileNames.value;
  }

  return props.buttonText;
});

const acceptValue = computed<string>(() => {
  return props.accept || ACCEPT_SETTINGS[props.acceptType];
});

const isInvalid = computed<boolean>(() => {
  if (sizeError.value) {
    return true;
  }

  if (props.error !== null) {
    return props.error;
  }

  return !!props.errorText || !!props.validation?.$error;
});

const fieldError = computed<boolean | null>(() => {
  if (sizeError.value) {
    return true;
  }

  return props.error;
});

const fieldErrorText = computed<string>(() => {
  if (sizeError.value) {
    return props.errorText || SIZE_ERROR_TEXT;
  }

  return props.errorText;
});

function resetInput(): void {
  if (input.value) {
    input.value.value = '';
  }
}

function onChange(event: Event): void {
  const element = event.currentTarget as HTMLInputElement;
  const files: FileList | null = element.files;

  validate();
  sizeError.value = false;

  if (!files) {
    return;
  }

  const uploadedFiles = Array.from(files);
  const [
    uploadedFile,
  ] = uploadedFiles;

  if (!uploadedFile) {
    return;
  }

  const hasOversizedFile = uploadedFiles.some((file) => {
    return file.size > props.acceptSize;
  });

  if (hasOversizedFile) {
    sizeError.value = true;
    resetInput();
    return;
  }

  currentFiles.value = uploadedFiles;

  if (props.type === 'base64') {
    void emitBase64(uploadedFiles);
    return;
  }

  emit('update:file', uploadedFile);

  if (props.multiple) {
    emit('update:files', uploadedFiles);
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader: FileReader = new FileReader();

    reader.onload = (event: ProgressEvent<FileReader>) => {
      const result = event.target?.result;

      if (typeof result === 'string') {
        resolve(result);
        return;
      }

      reject(new Error('FileReader вернул не строку'));
    };

    reader.onerror = () => {
      reject(reader.error);
    };

    reader.readAsDataURL(file);
  });
}

async function emitBase64(files: File[]): Promise<void> {
  try {
    const encodedFiles = await Promise.all(files.map((file) => {
      return readFileAsDataUrl(file);
    }));
    const [
      encodedFile,
    ] = encodedFiles;

    if (!encodedFile) {
      return;
    }

    emit('update:base64', encodedFile);

    if (props.multiple) {
      emit('update:base64s', encodedFiles);
    }
  } catch {
    currentFiles.value = [];
    resetInput();
  }
}

function validate(): void {
  props.validation?.$touch();
}

function onFieldBlur(): void {
  validate();
}
</script>

<template>
  <InputBase
    :id="fieldId"
    class="common-input-file"
    :hint="props.hint"
    :size="props.size"
    :label="props.label"
    :class="elementClass"
    :required="props.required"
    :disabled="props.disabled"
    :error="fieldError"
    :error-text="fieldErrorText"
    :validation="props.validation"
    :placeholder="props.placeholder"
  >
    <template
      v-if="$slots.label"
      #label
    >
      <slot name="label" />
    </template>

    <template #default="{ describedBy }">
      <div class="common-input-file__control">
        <input
          :id="fieldId"
          ref="inputRef"
          type="file"
          class="common-input-file__field"
          :name="name"
          :multiple="props.multiple"
          :accept="acceptValue"
          :disabled="props.disabled"
          :required="props.required"
          :aria-invalid="isInvalid ? true : undefined"
          :aria-describedby="describedBy"
          @change="onChange"
          @blur="onFieldBlur"
        >
        <span
          v-if="hasButton"
          class="common-input-file__button"
        >
          <slot name="button">
            {{ buttonLabel }}
          </slot>
        </span>
        <span
          v-if="!props.compact"
          class="common-input-file__placeholder"
        >
          <slot
            name="file"
            :file="currentFile"
            :files="currentFiles"
          >
            {{ fileName }}
          </slot>
        </span>
      </div>
    </template>

    <template
      v-if="$slots.error"
      #error
    >
      <slot name="error" />
    </template>

    <template
      v-if="$slots.hint"
      #hint
    >
      <slot name="hint" />
    </template>
  </InputBase>
</template>

<style lang="scss">
.common-input-file {
  $parent: &;

  display: flex;
  flex-flow: column nowrap;
  width: 100%;
  gap: .25rem;

  &__control {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    position: relative;
    width: 100%;
  }

  &__field {
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
  }

  &__field:disabled {
    cursor: not-allowed;
  }

  &__field:focus-visible + &__button,
  &__field:focus-visible ~ &__placeholder {
    outline: 2px solid var(--common-color-ui-primary);
    outline-offset: 2px;
  }

  // Компакт оставляет одну кнопку: рамка поля и плейсхолдер не нужны.
  &--compact {
    .input-base__wrapper {
      border-color: transparent;
      background-color: transparent;
    }

    #{$parent}__button {
      justify-content: center;
      width: 100%;
      border-radius: var(--common-input-base-wrapper-border-radius);
    }
  }

  &__button,
  &__placeholder {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: flex-start;
    font-weight: 400;
    white-space: nowrap;
    cursor: pointer;
  }

  &__button {
    color: var(--common-input-base-button-color);
    border-radius: var(--common-input-base-wrapper-border-radius) 0 0 var(--common-input-base-wrapper-border-radius);
    background-color: var(--common-input-base-button-bg);
  }

  &__placeholder {
    display: block;
    width: 100%;
    opacity: .5;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--common-color-main);
  }

  // SIZES
  &--size-xs {
    gap: .125rem;

    #{$parent}__button,
    #{$parent}__placeholder {
      height: 2rem;
      padding: 0 .75rem;
      font-size: .625rem;
      line-height: 2rem;
    }
  }

  &--size-sm {
    gap: .125rem;

    #{$parent}__button,
    #{$parent}__placeholder {
      height: 2.5rem;
      padding: 0 .875rem;
      font-size: .75rem;
      line-height: 2.5rem;
    }
  }

  &--size-md {
    #{$parent}__button,
    #{$parent}__placeholder {
      height: 3rem;
      padding: 0 1rem;
      font-size: .875rem;
      line-height: 3rem;
    }
  }

  &--size-lg {
    #{$parent}__button,
    #{$parent}__placeholder {
      height: 3.5rem;
      padding: 0 1.125rem;
      font-size: 1rem;
      line-height: 3.5rem;
    }
  }

  &--size-xl {
    #{$parent}__button,
    #{$parent}__placeholder {
      height: 4rem;
      padding: 0 1.25rem;
      font-size: 1.125rem;
      line-height: 4rem;
    }
  }
}
</style>
