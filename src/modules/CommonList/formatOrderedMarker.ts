import type {
  CommonListItemType,
  CommonListOrderedType,
} from './types';

const ROMAN_MAP: Array<[number, string]> = [
  [
    1000,
    'M',
  ],
  [
    900,
    'CM',
  ],
  [
    500,
    'D',
  ],
  [
    400,
    'CD',
  ],
  [
    100,
    'C',
  ],
  [
    90,
    'XC',
  ],
  [
    50,
    'L',
  ],
  [
    40,
    'XL',
  ],
  [
    10,
    'X',
  ],
  [
    9,
    'IX',
  ],
  [
    5,
    'V',
  ],
  [
    4,
    'IV',
  ],
  [
    1,
    'I',
  ],
];

export function normalizeListStart(value: number | undefined, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return fallback;
  }

  return Math.trunc(value);
}

export function orderedOrdinals(
  items: CommonListItemType[],
  start: number | undefined,
  reversed: boolean,
): number[] {
  const fallbackStart = reversed
    ? items.length
    : 1;
  let current = normalizeListStart(start, fallbackStart);
  const step = reversed
    ? -1
    : 1;
  const ordinals: number[] = [];

  for (const item of items) {
    if (typeof item.value === 'number' && Number.isFinite(item.value)) {
      current = Math.trunc(item.value);
    }

    ordinals.push(current);
    current += step;
  }

  return ordinals;
}

function toAlpha(value: number, upper: boolean): string {
  if (value < 1) {
    return String(value);
  }

  let remaining = value;
  let result = '';

  while (remaining > 0) {
    remaining -= 1;
    result = String.fromCharCode((upper
      ? 65
      : 97) + (remaining % 26)) + result;
    remaining = Math.floor(remaining / 26);
  }

  return result;
}

function toRoman(value: number): string {
  if (value < 1) {
    return String(value);
  }

  let remaining = value;
  let result = '';

  for (const [
    amount,
    glyph,
  ] of ROMAN_MAP) {
    while (remaining >= amount) {
      result += glyph;
      remaining -= amount;
    }
  }

  return result;
}

export function formatOrderedMarker(ordinal: number, type: CommonListOrderedType): string {
  if (type === 'a') {
    return `${toAlpha(ordinal, false)}.`;
  }

  if (type === 'A') {
    return `${toAlpha(ordinal, true)}.`;
  }

  if (type === 'i') {
    return `${toRoman(ordinal).toLowerCase()}.`;
  }

  if (type === 'I') {
    return `${toRoman(ordinal)}.`;
  }

  return `${ordinal}.`;
}
