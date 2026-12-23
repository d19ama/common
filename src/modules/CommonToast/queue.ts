import {
  computed,
  ref,
} from 'vue';
import type {
  CommonToastMessage,
  CommonToastShowOptions,
  CommonToastStatus,
} from './types';

export const COMMON_TOAST_VISIBLE_LIMIT = 5;

export const COMMON_TOAST_DURATION_DEFAULT = 5000;

type CommonToastRecord = CommonToastMessage & {
  remaining: number;
  startedAt: number | null;
  timeoutId: number | null;
  hovered: boolean;
  focused: boolean;
};

const toasts = ref<CommonToastRecord[]>([]);

let nextToastNumber = 1;

function resolveToastStatus(value: unknown): CommonToastStatus {
  if (
    value === 'info'
    || value === 'success'
    || value === 'warning'
    || value === 'error'
  ) {
    return value;
  }

  return 'info';
}

function resolveDuration(value: unknown): number {
  if (typeof value !== 'number' || Number.isNaN(value) || value < 0) {
    return COMMON_TOAST_DURATION_DEFAULT;
  }

  return value;
}

function canUseTimers(): boolean {
  return typeof window !== 'undefined';
}

function findToast(id: string): CommonToastRecord | undefined {
  return toasts.value.find((toast) => {
    return toast.id === id;
  });
}

function isVisible(id: string): boolean {
  const index = toasts.value.findIndex((toast) => {
    return toast.id === id;
  });

  return index !== -1 && index < COMMON_TOAST_VISIBLE_LIMIT;
}

function clearToastTimer(toast: CommonToastRecord): void {
  if (toast.timeoutId === null) {
    return;
  }

  if (canUseTimers()) {
    window.clearTimeout(toast.timeoutId);
  }

  toast.timeoutId = null;
}

function startToastTimer(toast: CommonToastRecord): void {
  if (!canUseTimers() || toast.duration === 0 || toast.hovered || toast.focused) {
    return;
  }

  if (!isVisible(toast.id) || toast.timeoutId !== null) {
    return;
  }

  toast.startedAt = Date.now();
  toast.timeoutId = window.setTimeout(() => {
    closeToast(toast.id);
  }, toast.remaining);
}

function pauseToastTimer(toast: CommonToastRecord): void {
  if (toast.timeoutId === null || toast.startedAt === null) {
    return;
  }

  clearToastTimer(toast);
  toast.remaining = Math.max(0, toast.remaining - (Date.now() - toast.startedAt));
  toast.startedAt = null;
}

function syncVisibleTimers(): void {
  toasts.value.forEach((toast) => {
    if (isVisible(toast.id)) {
      startToastTimer(toast);
      return;
    }

    // Ожидающий тост ещё не на экране: таймер чтения не идёт.
    pauseToastTimer(toast);
  });
}

function toPublicMessage(toast: CommonToastRecord): CommonToastMessage {
  return {
    id: toast.id,
    title: toast.title,
    text: toast.text,
    status: toast.status,
    duration: toast.duration,
    closable: toast.closable,
  };
}

export const visibleToasts = computed<CommonToastMessage[]>(() => {
  return toasts.value.slice(0, COMMON_TOAST_VISIBLE_LIMIT).map(toPublicMessage);
});

export function showToast(options: CommonToastShowOptions = {}): string {
  const id = options.id?.trim() || `toast-${nextToastNumber}`;

  if (!options.id?.trim()) {
    nextToastNumber += 1;
  }

  const existing = findToast(id);

  if (existing) {
    return existing.id;
  }

  const duration = resolveDuration(options.duration);
  const record: CommonToastRecord = {
    id,
    title: options.title ?? '',
    text: options.text ?? '',
    status: resolveToastStatus(options.status),
    duration,
    closable: options.closable ?? true,
    remaining: duration,
    startedAt: null,
    timeoutId: null,
    hovered: false,
    focused: false,
  };

  toasts.value = [
    ...toasts.value,
    record,
  ];
  syncVisibleTimers();

  return id;
}

export function closeToast(id: string): void {
  const toast = findToast(id);

  if (!toast) {
    return;
  }

  clearToastTimer(toast);
  toasts.value = toasts.value.filter((item) => {
    return item.id !== id;
  });
  syncVisibleTimers();
}

export function closeAllToasts(): void {
  toasts.value.forEach((toast) => {
    clearToastTimer(toast);
  });
  toasts.value = [];
}

export function pauseToast(id: string, reason: 'hover' | 'focus'): void {
  const toast = findToast(id);

  if (!toast) {
    return;
  }

  if (reason === 'hover') {
    toast.hovered = true;
  } else {
    toast.focused = true;
  }

  pauseToastTimer(toast);
}

export function resumeToast(id: string, reason: 'hover' | 'focus'): void {
  const toast = findToast(id);

  if (!toast) {
    return;
  }

  if (reason === 'hover') {
    toast.hovered = false;
  } else {
    toast.focused = false;
  }

  if (toast.hovered || toast.focused) {
    return;
  }

  startToastTimer(toast);
}

export function resetToastQueue(): void {
  closeAllToasts();
  nextToastNumber = 1;
}
