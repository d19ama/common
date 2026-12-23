type InertRecord = {
  count: number;
  owned: boolean;
};

const inertRecords = new WeakMap<HTMLElement, InertRecord>();

const SKIP_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'LINK',
]);

function isOverlayElement(element: HTMLElement): boolean {
  return element.classList.contains('common-spinner-overlay');
}

function isAlreadyInert(element: HTMLElement): boolean {
  return element.inert || element.hasAttribute('inert');
}

function shouldSkip(element: HTMLElement, overlay: HTMLElement): boolean {
  if (element === overlay) {
    return true;
  }

  if (SKIP_TAGS.has(element.tagName)) {
    return true;
  }

  // Второй оверлей в том же родителе должен остаться в дереве доступности.
  return isOverlayElement(element);
}

function acquireInert(element: HTMLElement): void {
  const record = inertRecords.get(element);

  if (record) {
    record.count += 1;
    return;
  }

  if (isAlreadyInert(element)) {
    inertRecords.set(element, {
      count: 1,
      owned: false,
    });
    return;
  }

  element.inert = true;
  element.setAttribute('inert', '');
  inertRecords.set(element, {
    count: 1,
    owned: true,
  });
}

function releaseInert(element: HTMLElement): void {
  const record = inertRecords.get(element);

  if (!record) {
    return;
  }

  record.count -= 1;

  if (record.count > 0) {
    return;
  }

  inertRecords.delete(element);

  if (!record.owned) {
    return;
  }

  element.inert = false;
  element.removeAttribute('inert');
}

export function bindOverlaySiblingsInert(overlay: HTMLElement): () => void {
  const overlayParent = overlay.parentElement;
  const acquired: HTMLElement[] = [];

  if (!overlayParent) {
    return () => {};
  }

  function acquireSibling(element: HTMLElement): void {
    if (shouldSkip(element, overlay) || acquired.includes(element)) {
      return;
    }

    acquireInert(element);
    acquired.push(element);
  }

  for (const child of Array.from(overlayParent.children)) {
    if (child instanceof HTMLElement) {
      acquireSibling(child);
    }
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of Array.from(mutation.addedNodes)) {
        if (node instanceof HTMLElement && node.parentElement === overlayParent) {
          acquireSibling(node);
        }
      }
    }
  });

  observer.observe(overlayParent, {
    childList: true,
  });

  return () => {
    observer.disconnect();

    for (const element of acquired) {
      releaseInert(element);
    }

    acquired.length = 0;
  };
}
