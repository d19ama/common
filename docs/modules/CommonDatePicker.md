# CommonDatePicker

Поле даты на `@vuepic/vue-datepicker`. Общие поля ввода — [form-fields.md](../form-fields.md). Стили datepicker попадают в `dist/common.css`, потому что CSS внешних пакетов сборка не выкидывает.

## Публичный API

`CommonDatePicker`.

Типы: `CommonDatePickerProps`, `CommonDatePickerModel`, `CommonDatePickerEmits`, `CommonDatePickerSlots`.

`CommonDatePickerModel` = `Date | Date[] | number | number[] | string | string[] | null`.

## Модель

`date`. В шаблоне она связана с `v-model` самого `VueDatePicker`. Пустое значение после очистки — `null`. Для `range` модель — массив из двух значений того же вида, что задаёт `modelType`.

## Пропсы

Поля `InputBase`, плюс:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `id` | `useComponentId('common-date-picker')` | База для `id` инпута: виджет ставит `dp-input-${id}` |
| `name` | значение `id` | Имя поля формы |
| `range` | `false` | Диапазон |
| `format` | `'yyyy.MM.dd'` | Формат виджета, токены datepicker |
| `minDate`, `maxDate` | — | Границы |
| `position` | `'left'` | Позиция попапа |
| `autoApply` | `true` | Применять без кнопки подтверждения |
| `modelType` | `'format'` | Как datepicker отдаёт модель |
| `yearPicker` | `false` | Выбор года |
| `monthPicker` | `false` | Выбор месяца |
| `enableTimePicker` | `false` | Время |
| `locale` | `'ru'` | Локаль календаря, BCP 47. Названия месяцев и дней виджет берёт из `Intl` |
| `textInput` | `true` | Дату можно набрать в поле, как в `input type="date"` |
| `clearable` | `true` | Кнопка очистки |
| `readonly` | `false` | Поле только для чтения |
| `autocomplete` | `'off'` | Нативный `autocomplete` |
| `selectText` | `'Выбрать'` | Подпись подтверждения, если `autoApply` выключен |
| `cancelText` | `'Отмена'` | Подпись отмены |
| `ariaLabels` | русские строки виджета | Подписи для чтения с экрана. Поле `input` по умолчанию берётся из `label` |
| `hint`, `label`, `errorText`, `placeholder` | `''` | Тексты поля |
| `disabled`, `required` | `false` | Уходят на нативный инпут виджета |
| `size` | `md` | Размер |

`disabled`, `required` и `readonly` стоят на самом инпуте: одного `pointer-events: none` у `InputBase` мало, поле иначе остаётся в обходе с клавиатуры и участвует в отправке формы.

При ошибке (`error`, `errorText` или `$error` у `validation`) на инпуте появляется `aria-invalid="true"`.

Попап сам выбирает сторону: `autoPosition` включён. Стрелки двигают день в открытом календаре (`arrowNavigation`). Меню остаётся внутри поля: предок с `overflow: hidden` может его обрезать.

`maxLength` из `InputBase` компонент принимает и на виджет не передаёт: длина задаётся `format`.

## События

| Событие | Когда |
|---|---|
| `focus` | Фокус на поле |
| `blur` | Поле потеряло фокус. Перед событием вызывается `validation.$touch()` |
| `cleared` | Значение очистили кнопкой виджета |

## Слоты

`InputBase`: `hint`, `label`, `error`, `default`.

## Поведение

Подпись `InputBase` — `<label for>` на инпут календаря (`dp-input-${id}`). Доступное имя поля — ещё и `aria-label` инпута: проп `label`, иначе строка «Дата». Виджет не принимает `aria-describedby`, поэтому текст ошибки с инпутом по id не связан: его озвучивает `role="alert"`. Слот `label` сам имя не подставляет: тогда задай `ariaLabels.input` или проп `label`.

Пустые `id` и `name` заполняет `useComponentId`: идентификатор совпадает на сервере и после гидратации. Функция с корня пакета не экспортируется.

Кольцо фокуса рисует `:focus-visible` у инпута виджета.

## Ловушки

- `v-model` без аргумента `date` модель не заполняет: имя модели — `date`.
- Без `label` и без `ariaLabels.input` доступное имя поля — «Дата», даже если слот `label` показывает другой текст.
- Календарь, кнопки подтверждения и подписи для чтения с экрана по умолчанию на русском.
- При `textInput: true` дату можно набрать в поле. Чтобы оставить выбор только из календаря, передай `textInput: false`.

## Файлы

`CommonDatePicker.vue`, `types.ts`. Тест: `src/modules/CommonDatePicker/__tests__/CommonDatePicker.test.ts` — подпись, `disabled`, `aria-invalid`, русская локаль, ввод с клавиатуры. Хост резолвит `@vuepic/vue-datepicker` из зависимостей пакета.
