# CommonTable

Таблица по массиву заголовков и строк. Ячейку можно заменить слотом.

## Публичный API

`CommonTable`.

Типы: `CommonTableProps`, `CommonTableHeader`, `CommonTableRow`, `CommonTableHeaderWidth`, `CommonTableSlots`. Компонент generic по типу строки `T`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `headers` | `[]` | Колонки. В типе поле обязательное, значение по умолчанию — пустой массив |
| `rows` | `[]` | Строки |
| `hideHeader` | `false` | Скрыть шапку |

`CommonTableHeader<T>`: `id`, `name` (`keyof T`), `label`, необязательный `width`. Ширина — строка с суффиксом `px` или `%`.

`CommonTableRow<T>`: `id`, `data: T`.

## Слоты

| Имя | Scope |
|---|---|
| `th-${String(header.name)}` | `{ data: CommonTableHeader<T> }` |
| `td-${String(header.name)}` | `{ data: T }` |

Имя слота строится от `name` колонки (`keyof T`), не от `id`. `id` используется как `:key` ячейки. Пустой слот шапки показывает `label`, пустой слот ячейки — `row.data[name]`.

## Файлы

`CommonTable.vue`, `types.ts`.
