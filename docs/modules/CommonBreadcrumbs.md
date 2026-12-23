# CommonBreadcrumbs

Цепочка разделов. Показывает путь к текущей странице и даёт ссылки на предыдущие уровни.

Корень — `<nav class="common-breadcrumbs">` с `aria-label`. Внутри `<ol>` и пункты `<li>`.

## Публичный API

`CommonBreadcrumbs`.

Типы: `CommonBreadcrumbsProps`, `CommonBreadcrumbsSlots`, `CommonBreadcrumbsItem`, `CommonBreadcrumbsSize` (шкала `CommonGlobalPropSize`).

`CommonBreadcrumbsItem` = `{ id: string, text: string, to?: RouteLocationRaw }`.

Темы у цепочки нет.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `items` | `[]` | Пункты цепочки. Подпись пункта — слот `item-${id}` или `item.text` |
| `size` | `md` | `xs \| sm \| md \| lg \| xl`. Неизвестное значение даёт `md` |
| `label` | `Навигационная цепочка` | Имя `nav`. Пустая строка и строка из пробелов дают значение по умолчанию |

## События

Нет.

## Слоты

| Слот | Смысл |
|---|---|
| `item-${id}` | Подменяет содержимое пункта. В слот приходит `item` |
| `separator` | Подменяет разделитель между пунктами |

## Поведение

Классы: `common-breadcrumbs--size-*`.

Пункт с `to`, кроме последнего, рисует `CommonLink` без подчёркивания и с темой `transparent`. Внутренний путь и объект маршрута уходят в `RouterLink`. Строка со схемой URL или с `//` рисует нативный `<a>`, как у `CommonLink`. Пункт без `to` остаётся текстом.

Последний пункт — текущая страница: ссылки нет, на `<li>` стоит `aria-current="page"`. Если хост передал `to` у последнего пункта, ссылка всё равно не рисуется.

Разделитель по умолчанию — `CommonIcon` с именем `chevron-right`. Он стоит после пункта, не внутри текста ссылки, и скрыт от чтения: `aria-hidden="true"`. После последнего пункта разделителя нет.

Размер глифа следует кеглю цепочки: `xs` и `sm` берут иконку `xs`, `md` и `lg` — `sm`, `xl` — `md`.

Длинная цепочка переносится на следующую строку. Середину визуально не скрывают: полные имена остаются в разметке и в доступности.

Кегль `md` — `.875rem`. Шрифт — `var(--common-font-family), Arial, Helvetica, sans-serif`, как у `body`. На ширине до `768px` ссылка и текст пункта держат высоту не меньше `2.5rem`.

| Токен | Значение |
|---|---|
| `--common-breadcrumbs-color` | `var(--common-color-main)` |
| `--common-breadcrumbs-link-color` | `var(--common-color-black-70)` |
| `--common-breadcrumbs-link-hover-color` | `var(--common-color-main)` |
| `--common-breadcrumbs-separator-color` | `var(--common-color-black-50)` |

Фокус клавиатуры стоит на ссылках пунктов. Кольцо рисует `:focus-visible` цветом `--common-color-ui-primary`. Текущая страница в обход Tab не входит.

Атрибуты хоста остаются на корне.

При `prefers-reduced-motion: reduce` переход цвета ссылки снимается. В `forced-colors` текст и разделитель становятся `CanvasText`, ссылка — `LinkText`.

## Ловушки

- Последний пункт не становится ссылкой, даже если в нём есть `to`.
- `RouterLink` должен быть зарегистрирован в приложении: внутренние пункты идут через `CommonLink`.
- Слот `item-${id}` заменяет и ссылку, и текст. `aria-current` остаётся на `<li>`.
- Имена пунктов читаются из `text`. Пустой `text` даёт пустой пункт.
- `id` пунктов должны быть уникальны внутри одной цепочки: по ним строятся ключ списка и имя слота.

## Файлы

`CommonBreadcrumbs.vue`, `types.ts`, `assets/styles/index.scss`. Компонент `RouterLink` должен быть в приложении. Peer-зависимость — `vue-router`.
