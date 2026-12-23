# CommonDropdown

Меню действий. Открывается кнопкой, правой кнопкой или обоими жестами. Контекстное меню — тот же компонент, отдельного модуля нет.

Внутренний `Dropdown` из `src/common` обслуживает селект и наружу не выходит. Публичное имя — `CommonDropdown`.

Корень — `<div class="common-dropdown">`. Список — `role="menu"`.

## Публичный API

`CommonDropdown`.

Типы: `CommonDropdownProps`, `CommonDropdownSlots`, `CommonDropdownEmits`, `CommonDropdownItem`, `CommonDropdownSize` (шкала `CommonGlobalPropSize`), `CommonDropdownTheme` (`light | dark`), `CommonDropdownPlacement` (`auto | below | above`), `CommonDropdownTrigger` (`click | contextmenu | both`).

`CommonDropdownItem` = `{ id: string, text: string, disabled?: boolean, icon?: CommonIconName, danger?: boolean }`.

Тема меню — `light` или `dark`, не общая шкала кнопки. Кнопка-активатор по умолчанию — `CommonButton` темы `secondary`.

## Модель

`opened`, по умолчанию `false`. `v-model:opened`.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `items` | `[]` | Пункты меню. Подпись пункта — слот `item-${id}` или `item.text` |
| `size` | `md` | `xs \| sm \| md \| lg \| xl`. Неизвестное значение даёт `md` |
| `placement` | `auto` | `auto \| below \| above`. Неизвестное значение даёт `auto` |
| `disabled` | `false` | Меню не открывается. Кнопка по умолчанию тоже `disabled` |
| `trigger` | `click` | `click \| contextmenu \| both`. Неизвестное значение даёт `click` |
| `theme` | `light` | `light \| dark`. `light` — текущий светлый вид. `dark` — тёмная поверхность. Неизвестное значение даёт `light` |
| `label` | `Действия` | Текст и имя кнопки по умолчанию. Пустая строка даёт значение по умолчанию |

## События

`select` — `id` выбранного пункта. Выключенный пункт событие не шлёт.

`update:opened` — смена модели.

## Слоты

| Слот | Смысл |
|---|---|
| `activator` | Свой активатор. В слот приходит `{ opened }` |
| `item-${id}` | Подменяет содержимое пункта. В слот приходит `item` |
| `prepend` | Блок над списком |
| `append` | Блок под списком |

## Поведение

Классы: `common-dropdown--size-*`, `common-dropdown--theme-*`.

По умолчанию активатор — кнопка `CommonButton` с текстом `label`. На активаторе стоят `aria-haspopup="menu"`, `aria-expanded` и, пока меню открыто, `aria-controls`. Слот `activator` хост делает сам: внутри нужна кнопка или другой фокусируемый узел. Компонент дописывает те же ARIA-атрибуты на первый такой узел. Если фокусируемого узла нет, фокус и роль `button` получает обёртка слота.

Список — `role="menu"`, пункт — `role="menuitem"`. Выключенный пункт получает `aria-disabled="true"` и не выбирается. Имя пункта — текст. Иконка `CommonIcon` декоративная.

Фокус при открытии переходит на первый доступный пункт (roving tabindex). Стрелки вверх и вниз ходят по доступным пунктам по кругу, Home и End — к первому и последнему. Enter и Space выбирают пункт. Escape закрывает меню и возвращает фокус на активатор. Tab закрывает меню и уводит фокус дальше. Клик снаружи закрывает меню без возврата фокуса.

`trigger="click"` открывает меню кликом, Enter, Space и стрелками на активаторе. `trigger="contextmenu"` открывает то же меню в координатах указателя; нативное меню браузера на области активатора глушится через `preventDefault`, только пока компонент включён. Клавиатурный аналог — ContextMenu или Shift+F10 на фокусе активатора. `trigger="both"` совмещает оба жеста. При `trigger="click"` правая кнопка нативное меню не трогает.

Сторона, высота, ширина и сдвиг считаются теми же функциями, что у списка селекта: `resolveDropdownPlacement`, учёт `visualViewport` и предков с обрезкой overflow. `placement="auto"` выбирает сторону по свободному месту. `below` и `above` фиксируют сторону и ограничивают высоту доступным местом. Контекстное меню ставится в координатах указателя и тоже остаётся в видимой области.

| Токен | Значение |
|---|---|
| `--common-dropdown-background` | `var(--common-color-ui-tertiary)` |
| `--common-dropdown-color` | `var(--common-color-main)` |
| `--common-dropdown-border` | `1px solid var(--common-color-black-10)` |
| `--common-dropdown-border-radius` | `var(--common-border-radius)` |
| `--common-dropdown-item-hover-background` | `var(--common-color-unaccented-light)` |
| `--common-dropdown-danger-color` | `var(--common-color-error)` |
| `--common-dropdown-focus-color` | `var(--common-color-ui-primary)` |
| `--common-dropdown-dark-background` | `var(--common-color-ui-primary)` |
| `--common-dropdown-dark-color` | `var(--common-color-inverted)` |
| `--common-dropdown-dark-border` | `1px solid var(--common-color-white-20)` |
| `--common-dropdown-dark-item-hover-background` | `var(--common-color-white-10)` |
| `--common-dropdown-dark-danger-color` | `var(--common-color-error)` |
| `--common-dropdown-dark-focus-color` | `var(--common-color-inverted)` |
| `--common-dropdown-disabled-opacity` | `.5` |
| `--common-dropdown-z-index` | `10` |

`theme="dark"` подменяет фон, текст, границу, hover и кольцо фокуса на тёмные токены. Кнопка-активатор по умолчанию тему меню не повторяет.

Кегль пункта `md` — `.875rem`. Шрифт — `var(--common-font-family), Arial, Helvetica, sans-serif`. На ширине до `768px` пункт держит высоту не меньше `2.5rem`.

Кольцо фокуса на пункте рисует `:focus-visible` цветом `--common-dropdown-focus-color`. При `prefers-reduced-motion: reduce` переход фона пункта снимается. В `forced-colors` фон меню — `Canvas`, текст и граница — `CanvasText`.

Атрибуты хоста остаются на корне.

На сервере `window` и `document` не читаются: слушатели и расчёт положения включаются после монтирования и только пока меню открыто.

## Ловушки

- Это не внутренний список селекта. `CommonSelect` по-прежнему рисует `Dropdown` из `src/common`.
- `id` пунктов должны быть уникальны внутри одного меню: по ним строятся ключ списка и имя слота.
- Слот `item-${id}` заменяет иконку и текст. Роль `menuitem` остаётся на обёртке пункта.
- `trigger="click"` не открывает меню правой кнопкой и не вызывает `preventDefault` у `contextmenu`.
- Выключенный пункт остаётся в разметке с `aria-disabled`, из обхода стрелками выпадает.
- Контекстное меню позиционируется через `position: fixed`. Предок с `transform` может сместить его относительно указателя.
- `theme` красит только поверхность меню. Общая шкала `primary | secondary | …` сюда не подходит: неизвестное значение даёт `light`.

## Файлы

`CommonDropdown.vue`, `types.ts`, `composables/useCommonDropdownPosition.ts`, `assets/styles/index.scss`. Расчёт стороны берётся из внутреннего `resolveDropdownPlacement`, сам `Dropdown` селекта не используется.
