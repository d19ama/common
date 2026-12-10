# CommonCombobox

Поле поиска со списком. Собрано из `InputBase` и `SelectBase`. Общие поля — [form-fields.md](../form-fields.md).

## Публичный API

`CommonCombobox`.

Типы: `CommonComboboxProps`, `CommonComboboxOption`, `CommonComboboxEmits`, `CommonComboboxSlots`.

`CommonComboboxOption` — тот же пункт, что у селекта: `{ id, text, selected, disabled }`.

## Модели

| Имя | Тип | Смысл |
|---|---|---|
| `value` | `string` | Выбранное значение |
| `search` | `string` | Строка поиска |
| `options` | `CommonComboboxOption[]` | Пункты |

Отдельной публичной модели `opened` нет: открытие держит внутренний `ref`.

## Пропсы

Поля `InputBase` и `SelectBase`, плюс:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `name` | — | Имя поля |
| `loading` | `false` | Загрузка списка |
| `searchError` | `false` | Ошибка поиска |
| `hint`, `label`, `errorText`, `placeholder` | `''` | Тексты поля |
| `disabled`, `required` | `false` | Состояние |
| `size` | `md` | Размер |

`value` у комбобокса — строка. Множественный выбор здесь типом модели не описан, хотя проп `multiple` приходит из `SelectBase`.

## События

`focus`, `blur`. Оба без payload.

## Слоты

Слоты `InputBase` и `SelectBase`: `hint`, `label`, `error`, `default`, `select-item-${id}`, `icon`, `option-text`, `option-icon`, `append-dropdown`.

## Файлы

`CommonCombobox.vue`, `types.ts`. Базы — [internal.md](../internal.md).
