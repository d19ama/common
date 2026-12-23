# CommonCard

Контейнер сущности, настроек или превью. Сам по себе карточка не кнопка и не ссылка: клик по корню компонент не обрабатывает.

Корень по умолчанию — `<article class="common-card">`. Если карточка не самостоятельная сущность, хост ставит `tag="div"`.

## Публичный API

`CommonCard`.

Типы: `CommonCardProps`, `CommonCardSlots`, `CommonCardTag` (`article | div`), `CommonCardSize` (шкала `CommonGlobalPropSize`), `CommonCardTheme` (шкала `CommonGlobalPropTheme`), `CommonCardThemeStyle` (`shadow | outline`).

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `tag` | `article` | Корень: `article` или `div`. Неизвестное значение даёт `article` |
| `size` | `md` | `xs \| sm \| md \| lg \| xl`. Неизвестное значение даёт `md` |
| `theme` | `primary` | `primary \| secondary \| tertiary \| unaccented \| transparent`. Неизвестное значение даёт `primary` |
| `themeStyle` | `shadow` | `shadow \| outline`. Неизвестное значение даёт `shadow`. Общая заливка `fill \| outline` сюда не входит: фон карточки не заливается цветом темы |

Отдельной шкалы внутренних отступов нет: паддинг тела следует `size`.

## События

Нет.

## Слоты

| Слот | Смысл |
|---|---|
| `media` | Превью сверху. Картинка сохраняет свой `alt` |
| `header` | Шапка. Заголовок хост ставит через `CommonTitle` |
| `default` | Тело |
| `footer` | Подвал |
| `actions` | Действия хоста: `CommonButton`, `CommonLink` |

Карточка свой уровень `h*` не навязывает.

## Поведение

Классы: `common-card--size-*`, `common-card--theme-*`, `common-card--theme-style-*`.

Тема красит границу: `primary` — `--common-color-primary-light`, `secondary` — `--common-color-secondary-light`, `tertiary` — `--common-color-tertiary-light`, `unaccented` — `--common-color-black-10`. Стиль `shadow` держит фон `--common-color-white` и тень `--common-card-shadow`. Тема `unaccented` при `shadow` заливает `--common-color-ui-tertiary`. `transparent` снимает фон, границу и тень.

`outline` оставляет фон и снимает тень. У `unaccented` фон контура белый. У `transparent` контур — `--common-color-black-10`.

Радиус — `--common-border-radius`. Кегль `md` — `.875rem`. Шрифт — `var(--common-font-family), Arial, Helvetica, sans-serif`, как у `body`. Паддинг `md` — `1rem`. Слот `media` тянется на ширину карточки с пропорцией `16 / 9` и без внутреннего паддинга.

| Токен | Значение |
|---|---|
| `--common-card-border-width` | `.0625rem` |
| `--common-card-background` | `var(--common-color-white)` |
| `--common-card-background-muted` | `var(--common-color-ui-tertiary)` |
| `--common-card-border` | `var(--common-color-primary-light)` |
| `--common-card-color` | `var(--common-color-main)` |
| `--common-card-shadow` | `0 .25rem 1rem var(--common-color-black-10)` |

Если нужна ссылка на всю сущность, её кладут в слот: `CommonLink` или `CommonButton`. Корень клик не слушает и в обход клавиатуры сам не попадает.

`CommonImage` в `media` сохраняет `alt`. Чтобы радиус картинки не спорил с радиусом карточки, хост может передать `flat`.

Атрибуты хоста остаются на корне.

В `forced-colors` фон становится `Canvas`, текст и граница — `CanvasText`, тень снимается. При `prefers-reduced-motion: reduce` переход цвета и тени снимается.

## Ловушки

- Карточка не кнопка. Клик по всей площади на корень не вешают.
- Заголовок в `header` задаёт хост. Без `CommonTitle` или своего `h*` в шапке уровня в дереве документа нет.
- `tag="div"` нужен, когда блок вложен в другую сущность и `article` дал бы лишний ориентир.
- Пустые слоты обёртки не рисуют. Карточка только с `media` остаётся без тела и без паддинга.
- `CommonImage` без `flat` рисует свой `--common-border-radius` внутри слота `media`.

## Файлы

`CommonCard.vue`, `types.ts`, `assets/styles/index.scss`.
