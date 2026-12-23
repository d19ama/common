# CommonSelect

Выпадающий список на `InputBase` и `SelectBase`. Общие поля — [form-fields.md](../form-fields.md).

## Публичный API

`CommonSelect`.

Типы: `CommonSelectProps`, `CommonSelectOption`, `CommonSelectSlots`.

`CommonSelectOption` = `{ id, text, selected, disabled }`. Компонент объявлен с generic `ID extends ItemId`.

## Модели

| Имя | Тип | По умолчанию |
|---|---|---|
| `value` | `string \| string[]` | `''` |
| `options` | `CommonSelectOption[]` | `[]` |

Проп `options` объявлен рядом с моделью `options`. Для списка используй `v-model:options`, для выбора — `v-model:value`.

Модель `opened` наружу не отдаётся: это внутренний `ref`, его получает `SelectBase`.

## Пропсы

Поля `InputBase` и `SelectBase`, плюс `options`.

| Проп | По умолчанию |
|---|---|
| `hint`, `label`, `errorText`, `placeholder` | `''` |
| `loading`, `multiple`, `disabled`, `required` | `false` |
| `dropdownVisible` | `true` |
| `size` | `md` |

`multiple: true` соответствует `value` как `string[]`.

Список открывается вниз, если снизу хватает места во viewport. Иначе открывается вверх. Высота списка ограничена свободным местом, длинный список прокручивается.

## События

Отдельного `defineEmits` у обёртки нет. Выбор меняет модель `value`.

## Слоты

Шаблон пробрасывает в базу: `label`, `icon`, `select-item-${id}`, `option-text`, `append-dropdown`.

Тип `CommonSelectSlots` шире шаблона: в нём есть и слоты `InputBase`, и `option-icon`. `option-icon` шаблон в `SelectBase` не прокидывает.

## Файлы

`CommonSelect.vue`, `types.ts`. Тест: `src/modules/CommonSelect/__tests__/CommonSelect.test.ts` — выбор пункта обновляет `v-model:value` и закрывает список в одиночном режиме.
