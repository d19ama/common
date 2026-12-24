# Внутренние базы

Каталог `src/common`. Из `src/index.ts` эти символы не экспортируются. Хост их не импортирует.

| Компонент | Файл | Кто использует |
|---|---|---|
| `InputBase` | `src/common/components/InputBase` | Поля ввода, textarea, файл, дата, селект, комбобокс |
| `SelectBase` | `src/common/components/SelectBase` | `CommonSelect`, `CommonCombobox` |
| `Dropdown` | `src/common/components/Dropdown` | `SelectBase` |

Публичный `CommonDropdown` этот список не рисует и наружу его не отдаёт. Меню действий переиспользует только расчёт стороны, ширины и сдвига: `resolveDropdownPlacement` и соседние функции из того же каталога.

`SelectBase` для `CommonCombobox` включает режим `editable`: роль `combobox` стоит на поле ввода, клик по обёртке список не переключает. У `CommonSelect` та же база держит клавиатуру списка: стрелки, Home/End, Enter, набор букв, `aria-activedescendant`. `Dropdown` ставит список вниз или вверх по свободному месту, ограничивает высоту и ширину и сдвигает список по горизонтали. Доступная область — пересечение `visualViewport` и предков с обрезкой overflow. Расчёт стороны — `resolveDropdownPlacement`.

Поля и слоты, которые из-за этого видны на публичных пропсах, собраны в [form-fields.md](form-fields.md).

`InputBase` принимает внутренний `id`. Если он задан, подпись — `<label for>`, у текста ошибки `id` вида `${id}-error`, у подсказки — `${id}-hint`. Без `id` подпись остаётся `div`. Внутренний проп `labelable: false` оставляет подпись `div` и при заданном `id`, но даёт ей `id` вида `${id}-label`: так работает `CommonSelect`, чью кнопку списка нельзя связать через `for`. Слот `default` отдаёт полю scope `{ describedBy }`: ids блока ошибки и подсказки, которые сейчас есть в DOM (без `id` — `undefined`). Блок ошибки — `role="alert"`.

`SelectBase` не считает ошибку сам: рамкой и `aria-invalid` управляет внутренний проп `invalid`, который передаёт владелец поля. Внутренние `labelledby` и `describedby` ставятся на кнопку списка (не у режима `editable`). Уход фокуса из базы при закрытом списке вызывает `validation.$touch()`, как и закрытие открытого списка. Звёздочка обязательности скрыта от чтения с экрана: её объявляет нативный `required` у поля.

`useComponentId(prefix?)` в `src/common/composables/useComponentId.ts` возвращает `useId()` и при переданном префиксе строку `` `${prefix}-${id}` ``. Идентификатор стабилен между SSR и гидратацией. С корня пакета функция не экспортируется. Её вызывают `CommonModal`, `CommonDrawer`, `CommonAccordionItem`, `CommonCheckbox`, `CommonSwitch`, `CommonRadio`, `CommonCombobox`, `CommonSelect`, `CommonDatePicker`, `CommonInput`, `CommonTextarea`, `CommonInputFile`, `CommonEmpty`, `CommonDropdown` и `SelectBase`.

`CommonModal` и `CommonDrawer` делят один стек диалогов: `useDialogStack` в `src/common/composables/useDialogStack.ts`. С корня пакета стек не экспортируется. Последняя запись активна, нижний диалог остаётся в DOM скрытым. Пока в стеке есть открытый диалог, прокрутка `body` блокируется один раз. Ловушка фокуса — `src/common/utils/dialogFocus.ts`, `inert` фона — `src/common/utils/dialogBackground.ts`. Это обычные функции, не композаблы. Два независимых `overflow: hidden` на `body` из-за модалки и панели не ставятся.

`componentNameByInstance` в `src/helpers/component-name.ts` тоже не входит в `helpers` на публичном входе. Её вызывает комбобокс, когда проп `name` пустой: имя строится из `__name` компонента и случайного числа.
