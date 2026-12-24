# Общие поля ввода

Типы объявлены во внутренних компонентах и в публичный вход по имени `InputBaseProps` / `SelectBaseProps` не попадают. Они пересечением входят в пропсы модулей ниже. Реализация: [internal.md](internal.md).

## Поля InputBase

Их добавляют к своим пропсам: `CommonInput`, `CommonTextarea`, `CommonInputFile`, `CommonDatePicker`, `CommonSelect`, `CommonCombobox`.

| Поле | Тип | Смысл |
|---|---|---|
| `label` | `string` | Подпись |
| `hint` | `string` | Подсказка под полем |
| `maxLength` | `number` | Ограничение длины |
| `error` | `boolean \| null` | `null` оставляет показ по `errorText` и Vuelidate, `true` включает ошибку, `false` гасит текст и рамку |
| `disabled` | `boolean` | Поле выключено |
| `required` | `boolean` | Обязательность |
| `errorText` | `string` | Текст ошибки |
| `placeholder` | `string` | Плейсхолдер |
| `size` | `CommonGlobalPropSize` | Шкала размера, по умолчанию `md` |
| `validation` | `BaseValidation` из `@vuelidate/core` | Объект Vuelidate. Пакет Vuelidate хост ставит сам |

Слоты `InputBase`: `hint`, `label`, `error`, `default`.

У части модулей строки по умолчанию пустые (`hint`, `label`, `errorText`, `placeholder`). Исключения записаны на странице модуля: у файла плейсхолдер `'...'`, у textarea `maxLength` 999.

`CommonInput`, `CommonTextarea` и `CommonInputFile` передают в базу `id` поля: подпись становится `<label for>`, ошибка и подсказка получают `id` для `aria-describedby`. `CommonCombobox` и `CommonDatePicker` тоже связывают подпись с полем: у комбобокса это поле поиска, у даты — инпут календаря. У `CommonSelect` подпись остаётся `div`, имя кнопке списка даёт `aria-labelledby`.

Ошибку поля считает один порядок: `error` (если не `null`), иначе `errorText`, иначе `$error` у `validation`. Рамка, `aria-invalid` и текст следуют ему во всех шести полях. `validation.$touch()` вызывается на `blur` (у селекта и комбобокса — при уходе фокуса или закрытии списка). Блок ошибки — `role="alert"`.

## Кегль на тач-экране

На устройствах с `(hover: none) and (pointer: coarse)` текст `CommonInput`, `CommonTextarea`, `CommonSelect` и `CommonCombobox` (значение и плейсхолдер) всегда `1rem`, какой бы `size` ни был задан. Так iOS Safari не увеличивает страницу при фокусе, а поля формы стоят в одном кегле. Высота и паддинги по-прежнему идут от `size`. Размер поля с мышью не меняется.

## Поля SelectBase

Их добавляют `CommonSelect` и `CommonCombobox` вместе с полями InputBase.

| Поле | Тип | Смысл |
|---|---|---|
| `loading` | `boolean` | Индикатор загрузки списка |
| `multiple` | `boolean` | Несколько значений |
| `disabled` | `boolean` | Список выключен |
| `placeholder` | `string` | Плейсхолдер |
| `size` | `CommonGlobalPropSize` | Размер |
| `dropdownVisible` | `boolean` | Можно ли открыть список. У `CommonSelect` и `CommonCombobox` по умолчанию `true` |
| `validation` | `BaseValidation` | Vuelidate |

`SelectBase` внутри держит модели `opened`, `value`, `options`. Наружу модуля это выходит по-разному: см. страницы `CommonSelect` и `CommonCombobox`.

Слоты, которые селект прокидывает дальше: `select-item-${id}` (scope `{ text }`), `default`, `icon`, `option-text`, `option-icon`, `append-dropdown`.

Пункт списка (`DropdownItem` / `SelectBaseOption`): `{ id, text, selected, disabled }`. `id` имеет тип `ItemId` = `string | number | symbol | undefined` (`src/common/types/item-id.ts`). Тип `ItemId` с корня пакета не экспортируется.
