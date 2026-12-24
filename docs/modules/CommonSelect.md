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

Пока `loading` истинно, в открытом списке крутится индикатор, пункты скрыты. Пустой `options` показывает текст «Нет вариантов». Слот `append-dropdown` заменяет оба состояния.

## Позиционирование списка

Список открывается вниз, если в доступной области снизу хватает места или там просторнее, чем сверху. Иначе открывается вверх. Доступная область — пересечение `visualViewport` (с учётом `safe-area`) и предков с `overflow: auto | scroll | hidden | clip`. Так список не уезжает за экран, не прячется под вырез телефона и не обрезается модалкой или другим контейнером с прокруткой.

Высота ограничена свободным местом, длинный список прокручивается. Если список шире доступной области, ширина сжимается и при необходимости список сдвигается по горизонтали. На телефоне учитывается изменение `visualViewport`, в том числе при экранной клавиатуре.

## Клавиатура и доступность

Поле — `role="combobox"`, список — `role="listbox"`. Имя поля берётся из пропа `label` и из `aria-labelledby` на подпись (работает и со слотом `label`). Подпись остаётся `div`: у кнопки списка нет нативной связи `label for`. `aria-describedby` указывает на показанную ошибку или подсказку. `aria-invalid` считается в том же порядке, что у `InputBase`: `error` важнее `errorText` и Vuelidate, поэтому `error="false"` гасит и рамку, и атрибут.

`validation.$touch()` вызывается при закрытии списка и при уходе фокуса с закрытым списком. Фокус остаётся на поле, активный пункт задаётся через `aria-activedescendant`.

| Клавиша | Действие |
|---|---|
| `ArrowDown` / `ArrowUp` | Открывает список и двигает активный пункт |
| `Home` / `End` | Первый и последний доступный пункт |
| `Enter` / `Space` | Открывает список или выбирает активный пункт |
| Печатный символ | Открывает список и переходит к пункту, чей `text` начинается с набранных букв |
| `Escape` | Закрывает список |
| `Tab` | Закрывает список и уводит фокус |

Отключённый пункт пропускается. В режиме `multiple` выбор не закрывает список.

## События

Отдельного `defineEmits` у обёртки нет. Выбор меняет модель `value`.

## Слоты

Шаблон пробрасывает: `label`, `hint`, `error`, `icon`, `select-item-${id}`, `option-text`, `option-icon`, `append-dropdown`.

## Файлы

`CommonSelect.vue`, `types.ts`. Тест: `src/modules/CommonSelect/__tests__/CommonSelect.test.ts` — выбор пункта, клавиатура, пустой список, загрузка. Базы — [internal.md](../internal.md).
