import {
  readFileSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import {
  dirname,
  join,
} from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ICONS_DIR = join(ROOT, 'src/modules/CommonIcon/icons');
const NAMES_FILE = join(ROOT, 'src/modules/CommonIcon/names.ts');
const SPRITE_FILE = join(ROOT, 'src/modules/CommonIcon/sprite.generated.ts');

const COMMON_ICON_ALIASES = {
  'x': 'cross',
  'x-lg': 'cross-large',
  'envelope': 'letter',
  'pencil': 'pen',
};

function optimizeSvg(source) {
  let svg = source.trim();

  svg = svg.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '');
  svg = svg.replace(/\s(?:width|height|class)="[^"]*"/gi, '');
  svg = svg.replace(/\s+/g, ' ');
  svg = svg.replace(/>\s+</g, '><');

  if (!/\sviewBox="/i.test(svg))
    svg = svg.replace('<svg', '<svg viewBox="0 0 16 16"');

  if (!/\sfill="/i.test(svg))
    svg = svg.replace('<svg', '<svg fill="currentColor"');

  return `${svg.trim()}\n`;
}

function readOptimizedIcon(fileName) {
  const filePath = join(ICONS_DIR, fileName);
  const optimized = optimizeSvg(readFileSync(filePath, 'utf8'));

  writeFileSync(filePath, optimized);

  return optimized;
}

function extractSymbolParts(svg) {
  const openTagMatch = svg.match(/^<svg\b([^>]*)>/i);
  const inner = svg
    .replace(/^<svg\b[^>]*>/i, '')
    .replace(/<\/svg>\s*$/i, '')
    .trim();
  const attrs = openTagMatch?.[1] ?? '';
  const viewBoxMatch = attrs.match(/\sviewBox="([^"]*)"/i);
  const fillMatch = attrs.match(/\sfill="([^"]*)"/i);

  return {
    inner,
    viewBox: viewBoxMatch?.[1] ?? '0 0 16 16',
    fill: fillMatch?.[1] ?? 'currentColor',
  };
}

function toSymbol(name, svg) {
  const {
    inner,
    viewBox,
    fill,
  } = extractSymbolParts(svg);

  return `<symbol id="common-icon-${name}" viewBox="${viewBox}" fill="${fill}">${inner}</symbol>`;
}

function escapeTemplate(value) {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/`/g, '\\`')
    .replace(/\$\{/g, '\\${');
}

function formatStringUnion(names) {
  return names
    .map(name => `  | '${name}'`)
    .join('\n');
}

function formatConstArray(names) {
  return names
    .map(name => `  '${name}',`)
    .join('\n');
}

function generate() {
  const fileNames = readdirSync(ICONS_DIR)
    .filter(fileName => fileName.endsWith('.svg'))
    .map(fileName => fileName.replace(/\.svg$/, ''))
    .sort((left, right) => left.localeCompare(right));

  const svgByName = new Map();

  fileNames.forEach((name) => {
    svgByName.set(name, readOptimizedIcon(`${name}.svg`));
  });

  Object.entries(COMMON_ICON_ALIASES).forEach(([
    alias,
    canonical,
  ]) => {
    if (!svgByName.has(canonical))
      throw new Error(`Алиас ${alias} ссылается на отсутствующий файл ${canonical}.svg`);

    if (svgByName.has(alias))
      throw new Error(`Алиас ${alias} дублирует файл ${alias}.svg`);
  });

  const aliasNames = Object.keys(COMMON_ICON_ALIASES).sort((left, right) => left.localeCompare(right));
  const publicNames = [
    ...fileNames,
    ...aliasNames,
  ].sort((left, right) => left.localeCompare(right));

  const symbols = fileNames.map(name => toSymbol(name, svgByName.get(name)));

  aliasNames.forEach((alias) => {
    const canonical = COMMON_ICON_ALIASES[alias];
    symbols.push(toSymbol(alias, svgByName.get(canonical)));
  });

  const spriteMarkup = [
    '<svg xmlns="http://www.w3.org/2000/svg" id="common-icon-sprite" class="common-icon-sprite" aria-hidden="true" focusable="false">',
    symbols.join(''),
    '</svg>',
  ].join('');

  const namesSource = `// Файл собирает scripts/generate-icon-sprite.mjs. Руками не править.

export const COMMON_ICON_FILE_NAMES = [
${formatConstArray(fileNames)}
] as const;

export const COMMON_ICON_ALIASES = {
  'x': 'cross',
  'x-lg': 'cross-large',
  'envelope': 'letter',
  'pencil': 'pen',
} as const;

export const COMMON_ICON_NAMES = [
${formatConstArray(publicNames)}
] as const;

export type CommonIconFileName =
${formatStringUnion(fileNames)};

export type CommonIconAliasName = keyof typeof COMMON_ICON_ALIASES;

export type CommonIconName =
${formatStringUnion(publicNames)};
`;

  const spriteSource = `// Файл собирает scripts/generate-icon-sprite.mjs. Руками не править.

export const COMMON_ICON_SPRITE_ID = 'common-icon-sprite';

export const COMMON_ICON_SPRITE_MARKUP = \`${escapeTemplate(spriteMarkup)}\`;
`;

  writeFileSync(NAMES_FILE, namesSource);
  writeFileSync(SPRITE_FILE, spriteSource);
}

generate();
