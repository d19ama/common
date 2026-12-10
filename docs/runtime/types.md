# types

`export type *` из `src/types`. Импорт: `import { type CommonGlobalPropSize } from '@d19ama/common'`.

| Тип | Смысл |
|---|---|
| `CommonGlobalPropSize` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` |
| `CommonGlobalPropTheme` | `'primary' \| 'secondary' \| 'tertiary' \| 'unaccented' \| 'transparent'` |
| `CommonGlobalThemePrimary` и соседние литералы | Отдельные члены темы, плюс `CommonGlobalThemeForm = 'form'` и `CommonGlobalThemeTransparent` |
| `CommonGlobalPropThemeStyle` | `'fill' \| 'outline'` |
| `CommonGlobalPropTextStyle` | `'theme' \| 'text' \| 'inverted'` |
| `GenericItem<ID, LABEL>` | `{ id, label }` |
| `SizeDimensions<VALUE>` | `{ width?, height? }` |
| `ValueOf<T>` | `T[keyof T]` |
| `HTMLElementClass` | Строка, словарь флагов или массив из них. Так компоненты собирают `:class` |
| `DeepPartial<T>` | Вложенный объект уходит в `DeepPartial`. Ветка листа в `src/types/deep-partial.ts` возвращает `never`, не исходный тип поля |

`ItemId` (`string | number | symbol | undefined`) живёт в `src/common/types/item-id.ts` и с корня не экспортируется. Через него типизированы пункты селекта.
