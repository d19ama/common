# Внутренние базы

Каталог `src/common`. Из `src/index.ts` эти символы не экспортируются. Хост их не импортирует.

| Компонент | Файл | Кто использует |
|---|---|---|
| `InputBase` | `src/common/components/InputBase` | Поля ввода, textarea, файл, дата, селект, комбобокс |
| `SelectBase` | `src/common/components/SelectBase` | `CommonSelect`, `CommonCombobox` |
| `Dropdown` | `src/common/components/Dropdown` | `SelectBase` |

`SelectBase` для `CommonCombobox` включает режим `editable`: роль `combobox` стоит на поле ввода, клик по обёртке список не переключает. `Dropdown` ставит список вниз или вверх по свободному месту viewport и ограничивает высоту. Расчёт стороны — `resolveDropdownPlacement`.

Поля и слоты, которые из-за этого видны на публичных пропсах, собраны в [form-fields.md](form-fields.md).

`useComponentId(prefix?)` в `src/common/composables/useComponentId.ts` возвращает `useId()` и при переданном префиксе строку `` `${prefix}-${id}` ``. Идентификатор стабилен между SSR и гидратацией. С корня пакета функция не экспортируется. Её вызывают `CommonModal`, `CommonAccordionItem`, `CommonCheckbox`, `CommonCombobox` и `SelectBase`.

`componentNameByInstance` в `src/helpers/component-name.ts` тоже не входит в `helpers` на публичном входе. Её вызывают поле ввода, textarea, комбобокс и поле файла, когда проп `name` пустой: имя строится из `__name` компонента и случайного числа.
