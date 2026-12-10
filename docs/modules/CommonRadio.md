# CommonRadio

Группа радиокнопок. Один выбранный `id` живёт в модели `value`.

## Публичный API

`CommonRadio`.

Типы: `CommonRadioProps`, `CommonRadioSlots`, `CommonRadioEmits`, `CommonRadioOption`, `CommonRadioTheme`.

`CommonRadioOption<T>` = `{ id: T, text: string, checked: boolean, disabled: boolean }`. По умолчанию `T` — `string`. `id` в слотах типизирован шире, через `ItemId`.

## Модель

`value`, обязательная (`defineModel` с `required: true`). Родитель передаёт `v-model:value`.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `id` | — | Идентификатор группы |
| `name` | имя экземпляра | Общий `name` инпутов |
| `disabled` | `false` | Группа выключена |
| `required` | `false` | Обязательность |
| `size` | `md` | Шкала размера |
| `theme` | `'form'` | `primary \| secondary \| tertiary \| unaccented \| form` |
| `options` | `[]` | Пункты |

## События

`change` и `input`. Payload — id выбранного пункта.

## Слоты

Имя `` `radio-${id}` ``, scope `{ text }`.

## Файлы

`CommonRadio.vue`, `types.ts`. Тема `form` в общую шкалу темы не входит.
