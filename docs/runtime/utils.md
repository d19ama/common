# utils

`import { utils } from '@d19ama/common'`. Каталог `src/utils`.

| Функция | Поведение |
|---|---|
| `delay(interval)` | `Promise`, который резолвится через `setTimeout` на `interval` миллисекунд |
| `roundNumber(value, precision = 2)` | Считает `Math.ceil(value * 100) / 100`, затем `Number(....toFixed(precision))`. Множитель 100 не зависит от `precision` |

Других утилит баррель `src/utils/index.ts` не экспортирует.
