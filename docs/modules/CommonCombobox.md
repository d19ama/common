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

Список открывается, когда в поле больше символов, чем `COMMON_DEFAULT_SEARCH_LENGTH` (сейчас `2`). Модель `search` обновляется с задержкой `COMMON_DEFAULT_DELAY` (сейчас `500` мс). Короткий запрос пишет `search` сразу.

После выбора пункта в поле и в `search` попадает `text` пункта, список закрывается. Если потом текст в поле разошёлся с `text` выбранного пункта, `value` сбрасывается в `''`, и правило `required` снова срабатывает. Пока текст совпадает, `value` остаётся.

`validation.$touch()` вызывается, когда фокус уходит из поля при закрытом списке, и при закрытии открытого списка. Для «грязного» состояния не нужно открывать список.

## Пропсы

Поля `InputBase` и `SelectBase`, плюс:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `name` | — | Имя поля |
| `loading` | `false` | Загрузка списка |
| `searchError` | `false` | Ошибка поиска |
| `filter` | `true` | Локальный отбор пунктов по `text` |
| `dropdownVisible` | `true` | Можно ли открыть список |
| `hint`, `label`, `errorText`, `placeholder` | `''` | Тексты поля |
| `disabled`, `required` | `false` | Состояние |
| `size` | `md` | Размер |

`value` у комбобокса — строка. Компонент всегда работает в одиночном выборе: проп `multiple` из `SelectBase` на список не действует.

При `filter: true` список показывает пункты, чей `text` содержит текущую строку поля без учёта регистра. Модель `options` при этом остаётся полным списком хоста. Для удалённого поиска передай уже отобранные пункты и `filter: false`.

Пустой локальный результат показывает текст «Ничего не найдено». `searchError` показывает сообщение об ошибке загрузки.

## Клавиатура и доступность

Поле ввода — `role="combobox"`, список — `role="listbox"`. Подпись — `<label for>` на поле. `aria-invalid` ставится при `error`, `errorText` или `$error` у `validation` в том же порядке, что у остальных полей. `aria-describedby` указывает на показанную ошибку или подсказку.

| Клавиша | Действие |
|---|---|
| `ArrowDown` / `ArrowUp` | Открывает список и двигает активный пункт |
| `Home` / `End` | Первый и последний доступный пункт |
| `Enter` | Выбирает активный пункт |
| `Escape` | Закрывает список |
| `Tab` | Закрывает список и уводит фокус |

Список открывается вниз, если снизу хватает места. Иначе открывается вверх. Высота и ширина ограничены доступной областью: `visualViewport` с `safe-area` и предки с обрезкой overflow. На телефоне учитывается открытая клавиатура. При необходимости список сдвигается по горизонтали.

## События

`focus`, `blur`. Оба без payload.

## Слоты

Слоты `InputBase` и `SelectBase`: `hint`, `label`, `error`, `default`, `select-item-${id}`, `icon`, `option-text`, `option-icon`, `append-dropdown`.

## Файлы

`CommonCombobox.vue`, `types.ts`. Тест: `src/modules/CommonCombobox/__tests__/CommonCombobox.test.ts`. Базы — [internal.md](../internal.md).
