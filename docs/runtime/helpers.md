# helpers

`import { helpers } from '@d19ama/common'`. Каталог `src/helpers`.

| Функция | Поведение |
|---|---|
| `slotName(prefix, body)` | `` `${prefix}-${body}`.toLowerCase() ``. Тип результата — шаблонная строка `` `${PREFIX}-${BODY}` `` |
| `componentName(prefix = 'component')` | `` `${prefix}-${случайное до 1000000}` `` в нижнем регистре |

`componentNameByInstance` из `component-name.ts` в баррель `helpers/index.ts` не входит и с корня пакета недоступен. Его вызывают поле ввода, textarea, комбобокс и поле файла.
