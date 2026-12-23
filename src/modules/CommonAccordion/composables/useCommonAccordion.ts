import {
  type InjectionKey,
  type MaybeRefOrGetter,
  reactive,
  toValue,
  watch,
} from 'vue';

export type CommonAccordionContext = {
  isOpen: (name: string) => boolean;
  toggle: (name: string) => void;
  open: (name: string) => void;
  register: (name: string, active: boolean) => void;
  unregister: (name: string) => void;
};

export const commonAccordionContextKey: InjectionKey<CommonAccordionContext>
  = Symbol('commonAccordionContext');

export function useCommonAccordion(multiple: MaybeRefOrGetter<boolean> = false): CommonAccordionContext {
  const state = reactive(new Map<string, boolean>());

  function isMultiple(): boolean {
    return toValue(multiple);
  }

  function isOpen(name: string): boolean {
    return state.get(name) === true;
  }

  function closeOthers(except: string): void {
    state.forEach((_value, key) => {
      if (key !== except) {
        state.set(key, false);
      }
    });
  }

  function hasOpenItem(): boolean {
    for (const value of state.values()) {
      if (value) {
        return true;
      }
    }

    return false;
  }

  function setOpen(name: string, open: boolean): void {
    state.set(name, open);

    if (open && !isMultiple()) {
      closeOthers(name);
    }
  }

  function toggle(name: string): void {
    setOpen(name, !isOpen(name));
  }

  function open(name: string): void {
    setOpen(name, true);
  }

  function register(name: string, active: boolean): void {
    if (state.has(name)) {
      return;
    }

    // В одиночном режиме второй active не открывает ещё один пункт.
    const nextActive = active && (isMultiple() || !hasOpenItem());

    state.set(name, nextActive);
  }

  function unregister(name: string): void {
    state.delete(name);
  }

  watch(() => isMultiple(), (value) => {
    if (value) {
      return;
    }

    let keptOpen = false;

    state.forEach((isItemOpen, key) => {
      if (!isItemOpen) {
        return;
      }

      if (!keptOpen) {
        keptOpen = true;
        return;
      }

      state.set(key, false);
    });
  });

  return {
    isOpen,
    toggle,
    open,
    register,
    unregister,
  };
}
