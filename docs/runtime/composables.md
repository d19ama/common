# composables

С корня пакета экспортируются `useCommonBreakpoints` и `useCommonToast`.

## useCommonBreakpoints

Файл — `src/composables/useCommonBreakpoints.ts`.

Она читает ширину окна через `useWindowSize` (`@vueuse/core`) и `COMMON_BREAKPOINTS`.

Возврат:

| Поле | Смысл |
|---|---|
| `currentBreakpoint` | `xs`, если ширина `<= 320`; `sm`, если `<= 768`; `md`, если `<= 1024`; `lg`, если `<= 1440`; иначе `xl` |
| `isXs`, `isSm`, `isMd`, `isLg`, `isXl` | Равенство `currentBreakpoint` одному ключу |

Границы включительные сверху: ширина 768 — это `sm`, 769 — уже `md`. Ширина 0 тоже `xs`.

## useCommonToast

Файл — `src/composables/useCommonToast.ts`. Тип возврата — `UseCommonToastReturn`.

Композабл пишет в общую очередь тостов. На странице должен быть смонтирован один `CommonToast`. Подробности очереди, статусов и слота — [modules/CommonToast.md](../modules/CommonToast.md).

| Метод | Смысл |
|---|---|
| `show` | Кладёт сообщение. `status` по умолчанию `info`. Возвращает `id` |
| `info`, `success`, `warning`, `error` | То же, статус задаёт метод |
| `close` | Снимает тост по `id` |
| `closeAll` | Очищает очередь |

`install()` эту функцию не регистрирует. Импорт — именованный, с корня пакета.

`useComponentId` с корня не экспортируется. См. [internal.md](../internal.md).
