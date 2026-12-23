import {
  closeAllToasts,
  closeToast,
  showToast,
} from '@/modules/CommonToast/queue';
import type {
  CommonToastShowOptions,
  CommonToastStatus,
} from '@/modules/CommonToast/types';

export type UseCommonToastReturn = {
  show: (options?: CommonToastShowOptions) => string;
  info: (options?: CommonToastShowOptions) => string;
  success: (options?: CommonToastShowOptions) => string;
  warning: (options?: CommonToastShowOptions) => string;
  error: (options?: CommonToastShowOptions) => string;
  close: (id: string) => void;
  closeAll: () => void;
};

function showWithStatus(status: CommonToastStatus, options: CommonToastShowOptions = {}): string {
  return showToast({
    ...options,
    status,
  });
}

export function useCommonToast(): UseCommonToastReturn {
  function show(options: CommonToastShowOptions = {}): string {
    return showToast(options);
  }

  function info(options: CommonToastShowOptions = {}): string {
    return showWithStatus('info', options);
  }

  function success(options: CommonToastShowOptions = {}): string {
    return showWithStatus('success', options);
  }

  function warning(options: CommonToastShowOptions = {}): string {
    return showWithStatus('warning', options);
  }

  function error(options: CommonToastShowOptions = {}): string {
    return showWithStatus('error', options);
  }

  function close(id: string): void {
    closeToast(id);
  }

  function closeAll(): void {
    closeAllToasts();
  }

  return {
    show,
    info,
    success,
    warning,
    error,
    close,
    closeAll,
  };
}
