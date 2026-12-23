# CommonSkeleton

Плейсхолдер загрузки списка и карточки. Спиннер остаётся для короткого ожидания и кнопки: скелетон рисует каркас будущего содержимого.

Корень плашки — `<div class="common-skeleton">`. Область загрузки объявляет хост или `CommonSkeletonGroup`.

## Публичный API

`CommonSkeleton`, `CommonSkeletonGroup`.

Типы: `CommonSkeletonProps`, `CommonSkeletonVariant` (`text | rect | circle`), `CommonSkeletonSize` (шкала `CommonGlobalPropSize`), `CommonSkeletonGroupSlots`.

Отдельного типа пропсов у обёртки нет: она принимает слот и атрибуты хоста.

Темы у скелетона нет.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `variant` | `text` | `text \| rect \| circle`. Неизвестное значение даёт `text` |
| `size` | `md` | `xs \| sm \| md \| lg \| xl`. Неизвестное значение даёт `md` |
| `width` | `''` | CSS-ширина. Пустая строка оставляет ширину варианта |
| `height` | `''` | CSS-высота. Пустая строка оставляет высоту размера. У абзаца из нескольких строк высота корня не ставится |
| `animated` | `true` | Блик загрузки. `false` оставляет статичную плашку |
| `lines` | `1` | Число полос абзаца. Действует только при `variant="text"`. Нечисло, дробь и значение меньше `1` дают `1` |

## События

Нет.

## Слоты

У `CommonSkeleton` слотов нет.

| Слот | Смысл |
|---|---|
| `default` у `CommonSkeletonGroup` | Плашки и каркас загрузки хоста |

## Поведение

Классы плашки: `common-skeleton--variant-*`, `common-skeleton--size-*`, `common-skeleton--animated`, `common-skeleton--multiline`.

Сам скелетон всегда `aria-hidden="true"`: это картинка загрузки. Фокус внутрь плашки не ставится, указатель она не перехватывает.

`CommonSkeletonGroup` — обёртка того же модуля, как `CommonSpinnerOverlay` у спиннера. Корень — `<div class="common-skeleton-group">` с `role="status"`, `aria-label="Загрузка"` и `aria-busy="true"`. Имя можно заменить атрибутом `aria-label`. Вложенные `CommonSkeleton` остаются скрытыми, чтобы имя не повторялось.

Без обёртки хост сам ставит на область загрузки `aria-busy="true"` и при необходимости `role="status"` с именем «Загрузка».

Радиус текста — `--common-skeleton-text-radius`, меньше радиуса карточки. `rect` берёт `--common-border-radius`. `circle` — `50%`. Круг той же ступени совпадает с `CommonAvatar`: `md` — `2.5rem`.

Фон плашки — `--common-skeleton-background`. На белой странице `--common-color-ui-tertiary` почти не отличается от фона, поэтому плашка опирается на `--common-color-black-10`. Блик идёт по `--common-skeleton-highlight` за `--common-skeleton-duration`. Несколько строк абзаца рисуются внутри одного корня; последняя полоса короче. Корень абзаца остаётся прозрачным: фон держат только сами полосы.

| Токен | Значение |
|---|---|
| `--common-skeleton-background` | `var(--common-color-black-10)` |
| `--common-skeleton-highlight` | `var(--common-color-ui-tertiary)` |
| `--common-skeleton-duration` | `1.5s` |
| `--common-skeleton-text-radius` | `.25rem` |

Атрибуты хоста остаются на корне плашки и на корне обёртки.

При `prefers-reduced-motion: reduce` блик снимается, плашка остаётся. Правило перекрывает селектор класса `common-skeleton--animated`. В `forced-colors` плашка получает границу `CanvasText` и фон `Canvas`.

## Ловушки

- Скелетон сам статус загрузки не объявляет. Без `CommonSkeletonGroup` или разметки хоста скринридер область не услышит.
- `lines` на `rect` и `circle` не действует: плашка остаётся одной.
- `height` у абзаца из нескольких строк не ставится на корень: высоту держат сами полосы.
- Корень с `lines` больше `1` не заливается фоном. Иначе последняя короткая полоса ложится на полную плашку.
- Спиннер в кнопке и короткое ожидание скелетоном не заменяют.

## Файлы

`CommonSkeleton.vue`, `types.ts`, `components/CommonSkeletonGroup/CommonSkeletonGroup.vue`, `assets/styles/index.scss`.
