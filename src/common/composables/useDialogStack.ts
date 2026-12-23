import {
  type App,
  type ComputedRef,
  type Ref,
  computed,
  getCurrentInstance,
  ref,
} from 'vue';

type DialogStackEntry = {
  id: symbol;
};

type DialogStack = {
  items: ComputedRef<DialogStackEntry[]>;
  active: ComputedRef<DialogStackEntry | undefined>;
  add: (payload: DialogStackEntry) => void;
  remove: (payload: Pick<DialogStackEntry, 'id'>) => void;
};

const stores = new WeakMap<App, DialogStack>();

let fallbackStore: DialogStack | undefined;
let scrollLocked = false;
let previousOverflow = '';
let previousPaddingRight = '';

function syncDocumentScroll(hasOpenDialogs: boolean): void {
  if (typeof document === 'undefined') {
    return;
  }

  if (hasOpenDialogs && !scrollLocked) {
    previousOverflow = document.body.style.overflow;
    previousPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    scrollLocked = true;
    return;
  }

  if (!hasOpenDialogs && scrollLocked) {
    document.body.style.overflow = previousOverflow;
    document.body.style.paddingRight = previousPaddingRight;
    scrollLocked = false;
  }
}

function createStore(): DialogStack {
  const itemsState: Ref<DialogStackEntry[]> = ref([]);

  const items = computed<DialogStackEntry[]>(() => {
    return itemsState.value;
  });

  const active = computed<DialogStackEntry | undefined>(() => {
    return itemsState.value[itemsState.value.length - 1];
  });

  function add(payload: DialogStackEntry): void {
    itemsState.value = [
      ...itemsState.value.filter((dialog) => dialog.id !== payload.id),
      payload,
    ];
    syncDocumentScroll(itemsState.value.length > 0);
  }

  function remove(payload: Pick<DialogStackEntry, 'id'>): void {
    itemsState.value = itemsState.value.filter((dialog) => dialog.id !== payload.id);
    syncDocumentScroll(itemsState.value.length > 0);
  }

  return {
    items,
    active,
    add,
    remove,
  };
}

export function useDialogStack(): DialogStack {
  const instance = getCurrentInstance();
  const app = instance?.appContext.app;

  if (!app) {
    fallbackStore ??= createStore();
    return fallbackStore;
  }

  const existing = stores.get(app);

  if (existing) {
    return existing;
  }

  const store = createStore();

  stores.set(app, store);

  return store;
}
