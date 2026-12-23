import {
  type App,
  type ComputedRef,
  type Ref,
  computed,
  getCurrentInstance,
  ref,
} from 'vue';

type CommonModalEntry = {
  id: symbol;
};

type CommonModalStore = {
  items: ComputedRef<CommonModalEntry[]>;
  active: ComputedRef<CommonModalEntry | undefined>;
  add: (payload: CommonModalEntry) => void;
  remove: (payload: Pick<CommonModalEntry, 'id'>) => void;
};

const stores = new WeakMap<App, CommonModalStore>();

let fallbackStore: CommonModalStore | undefined;
let scrollLocked = false;
let previousOverflow = '';
let previousPaddingRight = '';

function syncDocumentScroll(hasOpenModals: boolean): void {
  if (typeof document === 'undefined') {
    return;
  }

  if (hasOpenModals && !scrollLocked) {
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

  if (!hasOpenModals && scrollLocked) {
    document.body.style.overflow = previousOverflow;
    document.body.style.paddingRight = previousPaddingRight;
    scrollLocked = false;
  }
}

function createStore(): CommonModalStore {
  const itemsState: Ref<CommonModalEntry[]> = ref([]);

  const items = computed<CommonModalEntry[]>(() => {
    return itemsState.value;
  });

  const active = computed<CommonModalEntry | undefined>(() => {
    return itemsState.value[itemsState.value.length - 1];
  });

  function add(payload: CommonModalEntry): void {
    itemsState.value = [
      ...itemsState.value.filter((dialog) => dialog.id !== payload.id),
      payload,
    ];
    syncDocumentScroll(itemsState.value.length > 0);
  }

  function remove(payload: Pick<CommonModalEntry, 'id'>): void {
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

export function useCommonModalStore(): CommonModalStore {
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
