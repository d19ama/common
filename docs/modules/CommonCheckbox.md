# CommonCheckbox

Флажок. Значение приводится к boolean через `Boolean(checked)` для классов, в модели остаётся исходное значение.

## Публичный API

`CommonCheckbox`.

Типы: `CommonCheckboxProps`, `CommonCheckboxSlots`, `CommonCheckboxTheme`. Тип `CommonCheckboxChecked` объявлен в `types.ts` и из `index.ts` не экспортируется: `boolean | undefined | null`.

## Модель

`checked`, обязательная (`defineModel` с `required: true`). Родитель передаёт `v-model:checked`.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `name` | имя из экземпляра компонента | Имя поля |
| `text` | — | Подпись |
| `required` | `false` | Обязательность |
| `disabled` | `false` | Выключен |
| `size` | `md` | Шкала размера |
| `theme` | `'form'` | `primary \| secondary \| tertiary \| unaccented \| form` |

## Слоты

`default`.

## Поведение

Пустой `name` заполняет `componentNameByInstance`: префикс из имени компонента и случайное число. Функция с корня пакета не экспортируется.

Тема `form` в общую шкалу `CommonGlobalPropTheme` не входит.

## Файлы

`CommonCheckbox.vue`, `types.ts`.
