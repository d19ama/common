# CommonEmpty

Пустое состояние списка, таблицы или поиска. Это не ошибка и не алерт: блок стоит в потоке страницы и сообщает, что данных нет.

Корень — `<section class="common-empty">`. Если есть заголовок, секция получает доступное имя через `aria-labelledby`.

## Публичный API

`CommonEmpty`.

Типы: `CommonEmptyProps`, `CommonEmptySlots`, `CommonEmptySize` (шкала `CommonGlobalPropSize`).

Темы кнопки у пустого состояния нет. Для тёмного фона есть проп `inverted`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `title` | `''` | Заголовок, если слот `title` пуст |
| `text` | `''` | Текст тела, если слот `default` пуст |
| `icon` | `list` | Имя `CommonIconName`. Неизвестное в рантайме имя даёт пустой символ, страница не падает |
| `size` | `md` | `xs \| sm \| md \| lg \| xl`. Неизвестное значение даёт `md` |
| `inverted` | `false` | Светлые цвета для тёмного фона. Заголовок из пропа получает `inverted` у `CommonTitle` |

## События

Нет.

## Слоты

| Слот | Смысл |
|---|---|
| `icon` | Подменяет иконку |
| `title` | Подменяет заголовок |
| `default` | Тело. Важнее пропа `text` |
| `actions` | Действия хоста: `CommonButton`, `CommonLink` |

Кнопку по умолчанию компонент не рисует. Действие передаёт хост в слот `actions`.

## Поведение

Классы: `common-empty--size-*`, `common-empty--inverted` при `inverted`.

Иконка по умолчанию — `CommonIcon` с именем из пропа `icon`. Пока слот `icon` пуст, иконка декоративная: `aria-hidden="true"`. Отдельного пропа `label` у `CommonEmpty` нет: если иконка сама несёт смысл, хост кладёт в слот `CommonIcon` с `label`.

Размер глифа крупнее текста блока: `xs`, `sm` и `md` берут `lg`, `lg` и `xl` берут `xl`.

Заголовок из пропа рисует `CommonTitle` с `tag="h3"`. Уровень не всегда `h1`: пустой блок часто стоит внутри уже озаглавленной страницы. Кегль следует размеру: `xs` и `sm` — `h6`, `md` и `lg` — `h5`, `xl` — `h4`. Слот `title` хост оформляет сам.

Текст тела — `--common-empty-text-color`. Токен `--common-color-ui-secondary` на белом фоне для мелкого текста не читается, поэтому тело опирается на `--common-color-black-70`. Иконка — `--common-empty-icon-color` (`--common-color-black-50`). Заголовок — `--common-empty-color`.

Колонка стоит по центру. Кегль `md` — `.875rem`. Шрифт — `var(--common-font-family), Arial, Helvetica, sans-serif`, как у `body`.

| Токен | Значение |
|---|---|
| `--common-empty-color` | `var(--common-color-main)` |
| `--common-empty-text-color` | `var(--common-color-black-70)` |
| `--common-empty-icon-color` | `var(--common-color-black-50)` |
| `--common-empty-inverted-color` | `var(--common-color-inverted)` |
| `--common-empty-inverted-text-color` | `var(--common-color-white-70)` |
| `--common-empty-inverted-icon-color` | `var(--common-color-white-50)` |

`inverted` переключает заголовок, текст и иконку на инвертированные токены. Слот `title` хост красит сам.

`role="alert"` не ставится: пустой список — не ошибка.

Идентификатор заголовка даёт `useComponentId('common-empty-title')`, он совпадает на сервере и после гидратации.

Атрибуты хоста остаются на корне.

В `forced-colors` текст и иконка становятся `CanvasText`. Движения у блока нет.

`CommonTable` принимает любой контент в слоте `empty`. Туда можно положить `CommonEmpty`.

## Ловушки

- Пустой список — не алерт. Для ошибки на странице нужен `CommonAlert`.
- Кнопка сама не появляется. Без слота `actions` блока действий нет.
- Заголовок из пропа всегда `h3`. Другой уровень задают слотом `title`.
- `--common-color-ui-secondary` для текста тела не используется: контраст на белом фоне недостаточный.
- Слот `empty` у `CommonTable` сам `CommonEmpty` не подставляет.
- На тёмном фоне без `inverted` заголовок, текст и иконка остаются тёмными и пропадают.
- `inverted` не красит слот `title` и кнопки в `actions`: их цвет задаёт хост.

## Файлы

`CommonEmpty.vue`, `types.ts`, `assets/styles/index.scss`.
