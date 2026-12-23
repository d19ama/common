const inertedElements: HTMLElement[] = [];

function shouldKeep(element: HTMLElement, nodes: HTMLElement[]): boolean {
  return nodes.some((node) => {
    return node === element || element.contains(node);
  });
}

export function clearDialogBackgroundInert(): void {
  for (const element of inertedElements) {
    element.inert = false;
    element.removeAttribute('inert');
  }

  inertedElements.length = 0;
}

export function setDialogBackgroundInert(nodes: HTMLElement[]): void {
  clearDialogBackgroundInert();

  if (nodes.length === 0 || typeof document === 'undefined') {
    return;
  }

  let current: HTMLElement | null = nodes[0];

  while (current) {
    const parent: HTMLElement | null = current.parentElement;

    if (!parent) {
      break;
    }

    for (const child of Array.from(parent.children)) {
      if (!(child instanceof HTMLElement)) {
        continue;
      }

      if (child.tagName === 'SCRIPT' || child.tagName === 'STYLE' || child.tagName === 'LINK') {
        continue;
      }

      if (shouldKeep(child, nodes) || child.inert) {
        continue;
      }

      child.inert = true;
      child.setAttribute('inert', '');
      inertedElements.push(child);
    }

    if (parent === document.body) {
      break;
    }

    current = parent;
  }
}
