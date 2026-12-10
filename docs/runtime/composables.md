# composables

С корня пакета экспортируется одна функция: `useCommonBreakpoints`. Файл — `src/composables/useCommonBreakpoints.ts`.

Она читает ширину окна через `useWindowSize` (`@vueuse/core`) и `COMMON_BREAKPOINTS`.

Возврат:

| Поле | Смысл |
|---|---|
| `currentBreakpoint` | `xs`, если ширина `<= 320`; `sm`, если `<= 768`; `md`, если `<= 1024`; `lg`, если `<= 1440`; иначе `xl` |
| `isXs`, `isSm`, `isMd`, `isLg`, `isXl` | Равенство `currentBreakpoint` одному ключу |

Границы включительные сверху: ширина 768 — это `sm`, 769 — уже `md`. Ширина 0 тоже `xs`.

`useComponentId` с корня не экспортируется. См. [internal.md](../internal.md).
