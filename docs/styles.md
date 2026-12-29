# Стили

Исходники: `src/assets/styles`. В пакете они доступны как `@d19ama/common/assets/styles/*`.

## Два способа подключить

1. Готовый бандл `@d19ama/common/common.css`. В нём CSS-переменные `--common-*` и классы компонентов (`common-button`, `common-modal` и остальные, чей стиль собирается вместе с SFC или импортом SCSS модуля).
2. Исходный SCSS, если хосту нужны утилитарные классы. Алиаса `@` в хосте нет: файлы, которые ссылаются на `@/assets/fonts`, из хоста не собираются.

В `dist/common.css` нет `@font-face`, классов `.icon-*`, `.margin-*`, `.padding-*`, `.row`, `.col-*`, `.text-color-*`, `.background-color-*` и сброса из `main.scss`.

Каталог `src/assets/fonts` в `files` пакета не входит. Переменная `--common-font-family` равна `jb`, а `@font-face` для `jb` и `icon-font` указывает на файлы, которых в npm нет.

## Файлы

| Файл | Роль |
|---|---|
| `globals.scss` | Подмешивается в каждый SCSS библиотеки. Тянет `vars`, `colors`, `breakpoints` |
| `vars/vars.scss` | `--common-transition`, `--common-font-family`, `--common-border-radius`, `--common-border` |
| `colors/vars.scss` | Палитра `--common-color-*` |
| `colors/utils.scss` | Классы `.text-<ключ>` и `.background-<ключ>` по ключам карты `$colors` |
| `colors/index.scss` | `vars` + `utils`. Утилиты цветов подключают отсюда: в `utils.scss` карта `$colors` сама не объявлена |
| `breakpoints/vars.scss` | `--common-breakpoint-xs` 320px, `sm` 768px, `md` 1024px, `lg` 1440px, `xl` 1920px. Те же числа, что `COMMON_BREAKPOINTS` |
| `fonts/jetbrains.scss` | `@font-face` семейства `jb` |
| `fonts/icon-font.scss` | `@font-face` семейства `icon-font` |
| `utils/spacers.scss` | Отступы |
| `utils/grid.scss` | Сетка |
| `utils/icons.scss` | Классы `.icon` и `.icon-*` |
| `utils/others.scss` | `.position-relative` |
| `index.scss` | Шрифты и `utils`. Его импортирует локальный `src/main.ts` |
| `main.scss` | Сброс `body`, заголовков, ссылок и класс `.container`. В бандл библиотеки не входит |

## Токены, которые уже есть в бандле

Преамбула сборки копирует `:root` в `dist/common.css`.

| Переменная | Значение |
|---|---|
| `--common-transition` | `.3s ease-in-out` |
| `--common-font-family` | `jb` |
| `--common-border-radius` | `.5rem` |
| `--common-border` | `none` |
| `--common-color-white` … `--common-color-white-90` | `#ffffff` и альфа 0.1–0.9 |
| `--common-color-black` … `--common-color-black-90` | `#212121` и альфа 0.1–0.9 |
| `--common-color-main` | `#212121` |
| `--common-color-inverted` | `#ffffff` |
| `--common-color-error` | `#E73121` |
| `--common-color-success` | `#89F336` |
| `--common-color-warning` | `#FFEE8C` |
| `--common-color-required` | `#FF0038` |
| `--common-color-info` | `#90D5FF` |
| `--common-color-ui-primary` | `#2d2d2d` |
| `--common-color-ui-secondary` | `#a3a3a3` |
| `--common-color-ui-tertiary` | `#f1f1f1` |
| `--common-color-primary-light` / `medium` / `dark` | `#ed174b` / `#c20f3b` / `#700922` |
| `--common-color-secondary-light` / `medium` / `dark` | `#6ac5e8` / `#4392b1` / `#387a94` |
| `--common-color-tertiary-light` / `medium` / `dark` | `#ffe17f` / `#ffd54c` / `#b28800` |
| `--common-color-unaccented-light` / `medium` / `dark` | `#eaeaea` / `#c2c2c2` / `#b6b6b6` |
| `--common-breakpoint-xs` … `xl` | `320px`, `768px`, `1024px`, `1440px`, `1920px` |

Компонентные токены (`--common-divider-*`, `--common-alert-*`, `--common-switch-*`, `--common-card-*`, `--common-empty-*`, `--common-skeleton-*`, `--common-breadcrumbs-*`, `--common-dropdown-*`, `--common-drawer-*`, `--common-toast-*`, `--common-scroll-to-*`, `--common-tabs-*` и соседние) задаются в `assets/styles/vars` своего модуля и приезжают в бандл вместе со стилем модуля.

Класс цвета из `colors/utils.scss` называется по ключу карты: ключ `color-main` даёт `.text-color-main` и `.background-color-main`, свойство читает `var(--common-color-main)`.

## Отступы

`utils/spacers.scss`. Блоки: `.margin-bottom`, `.margin-top`, `.margin-left`, `.margin-right`, `.padding-bottom`, `.padding-top`, `.padding-left`, `.padding-right`.

Модификатор — шаг:

| Суффикс | Значение |
|---|---|
| `--xs` | 1rem |
| `--xsm` | 1.5rem |
| `--s` | 2rem |
| `--sm` | 2.5rem |
| `--m` | 3rem |
| `--mm` | 3.5rem |
| `--l` | 4rem |
| `--lm` | 4.5rem |
| `--xl` | 5rem |
| `--no` | 0 |
| `--no-important` | 0 с `!important` |

Пример класса: `.margin-bottom--m`. Шкала `xs…xl` здесь в rem и с шагами `xsm`, `s`, `mm`, `lm`. Это не шкала размера компонента.

## Сетка

`utils/grid.scss`. 12 колонок. Класс `.row` — flex-обёртка. Колонка: `.col-<режим>`, `.col-<режим>-<1…12>`, `.col-<режим>-offset-<0…12>`, `.col-<режим>-hide`, `.col-<режим>-show`.

| Режим | Когда действует |
|---|---|
| `default` | без media |
| `desktop` | `max-width: 1240px` |
| `tablet` | `max-width: 1024px` |
| `mobile` | `max-width: 768px` |
| `v-mobile` | `max-width: 480px` |

Видимость: `.hide-me--default|desktop|tablet|mobile|v-mobile` и парные `.show-me--*`. У mobile есть `.col-mobile-show-inline`.

Эти пороги не равны `COMMON_BREAKPOINTS`. Компоненты на сетку не завязаны: `useCommonBreakpoints` читает JS-шкалу.

## Иконки

`.icon` задаёт семейство `icon-font`. Конкретная иконка — класс `.icon-*` в `utils/icons.scss` (content в `:before`). Аккордеон в открытом пункте ставит класс `icon-folder-open`. Шрифт `icon-font.ttf` в пакет не публикуется, поэтому в хосте глиф появится только если файл шрифта подключён отдельно.

`CommonIcon` этот шрифт не использует. Глиф рисует SVG-спрайт из JS-бандла, классы `common-icon` и размеры `--common-icon-size-xs` … `--common-icon-size-xl` приезжают в `dist/common.css`. Сам спрайт в CSS не лежит. Подробности — [modules/CommonIcon.md](modules/CommonIcon.md).
