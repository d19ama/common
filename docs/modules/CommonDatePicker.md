# CommonDatePicker

Поле даты на `@vuepic/vue-datepicker`. Общие поля ввода — [form-fields.md](../form-fields.md). Стили datepicker попадают в `dist/common.css`, потому что CSS внешних пакетов сборка не выкидывает.

## Публичный API

`CommonDatePicker`.

Типы: `CommonDatePickerProps`, `CommonDatePickerModel`, `CommonDatePickerSlots`.

`CommonDatePickerModel` = `Date | number | string | string[]`.

## Модель

`date`. В шаблоне она связана с `v-model` самого `VueDatePicker`.

## Пропсы

Поля `InputBase`, плюс пропсы datepicker:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `range` | `false` | Диапазон |
| `format` | `'yyyy.MM.dd'` | Формат виджета, токены datepicker |
| `minDate`, `maxDate` | — | Границы |
| `position` | `'left'` | Позиция попапа |
| `autoApply` | `true` | Применять без кнопки подтверждения |
| `modelType` | `'format'` | Как datepicker отдаёт модель |
| `yearPicker` | `false` | Выбор года |
| `monthPicker` | `false` | Выбор месяца |
| `enableTimePicker` | `false` | Время |
| `hint`, `errorText`, `placeholder` | `''` | Тексты поля |
| `disabled` | `false` | Выключен |
| `size` | `md` | Размер |

В типе `monthPicker` аннотирован как `VueDatePickerProps['yearPicker']`. На рантайме проп передаётся в `:month-picker`.

Локаль виджета компонент сам не задаёт. `dayjs` в этом файле не импортируется.

## Слоты

`InputBase` (`hint`, `label`, `error`, `default`) и те же `hint`, `label`, `error` ещё раз пересечением в `CommonDatePickerSlots`.

## Файлы

`CommonDatePicker.vue`, `types.ts`. Хост резолвит `@vuepic/vue-datepicker` из зависимостей пакета.
