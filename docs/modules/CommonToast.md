# CommonToast

Краткое уведомление о результате действия. На странице нужен один хост очереди: контейнер `CommonToast`. Показ из кода идёт через `useCommonToast`.

Корень контейнера — `<div class="common-toast">` в `Teleport` на `body`.

## Публичный API

`CommonToast`, `useCommonToast`.

Типы: `CommonToastProps`, `CommonToastSlots`, `CommonToastSize` (шкала `CommonGlobalPropSize`), `CommonToastPlacement` (`top-right | top-left | bottom-right | bottom-left`), `CommonToastStatus` (`info | success | warning | error`), `CommonToastMessage`, `CommonToastShowOptions`, `UseCommonToastReturn`.

Темы кнопки у тоста нет: цвет задаёт `status`.

`install()` регистрирует `CommonToast` как компонент. `useCommonToast` через `app.component` не регистрируется.

## Модель

Модели нет. Очередь живёт в общем состоянии приложения, контейнер её только рисует.

## Пропсы контейнера

| Проп | По умолчанию | Смысл |
|---|---|---|
| `placement` | `top-right` | `top-right \| top-left \| bottom-right \| bottom-left`. Неизвестное значение даёт `top-right` |
| `size` | `md` | `xs \| sm \| md \| lg \| xl`. Неизвестное значение даёт `md` |

## Сообщение

`useCommonToast` принимает поля сообщения:

| Поле | По умолчанию | Смысл |
|---|---|---|
| `id` | `toast-N` | Стабильный ключ. Повторный `show` с тем же `id` второй тост не добавляет |
| `title` | `''` | Заголовок |
| `text` | `''` | Текст |
| `status` | `info` | `info \| success \| warning \| error`. Неизвестное значение даёт `info` |
| `duration` | `5000` | Миллисекунды до автозакрытия. `0` оставляет тост до ручного закрытия |
| `closable` | `true` | Кнопка «Закрыть» |

Методы композабла: `show`, `info`, `success`, `warning`, `error`, `close`, `closeAll`. `show` и методы статуса возвращают `id`.

## Слоты контейнера

| Слот | Аргумент |
|---|---|
| `item` | `{ toast, close }`. Своя вёрстка карточки |

## Поведение

На экране не больше пяти тостов. Следующие ждут в очереди в порядке появления. Когда видимый тост закрывается, на экран выходит следующий ожидающий. Таймер чтения идёт только у видимого тоста.

Таймер ставится на паузу, пока указатель над карточкой или фокус внутри неё. После ухода указателя и фокуса отсчёт продолжается с оставшегося времени.

`status="error"` получает `role="alert"`. Остальные статусы — `role="status"`. Контейнер — `role="region"` с именем «Уведомления» и без своего `aria-live`: живые роли стоят на карточках, второго объявления нет.

Статус не кодируется одним цветом: рядом с текстом стоят иконка `CommonIcon` и скрытая подпись «Справка», «Успех», «Предупреждение» или «Ошибка».

Иконка по умолчанию:

| Статус | Имя `CommonIcon` |
|---|---|
| `info` | `info-circle` |
| `success` | `check-circle` |
| `warning` | `exclamation-triangle` |
| `error` | `x-circle` |

Пока рядом есть заголовок или текст, иконка декоративная: `aria-hidden="true"`.

Появление тоста фокус не забирает. Кнопка закрытия — `CommonButton` темы `icon`, размер `sm`, `aria-label="Закрыть"`. Цель нажатия не меньше `2.5rem`. Кольцо фокуса — `:focus-visible` цветом `--common-toast-focus-color`.

Фон карточки белый, граница цвета статуса, тень на альфе чёрного. Токены статуса те же цвета, что у `CommonAlert`. Радиус — `--common-border-radius`. Кегль `md` — `.875rem`. Шрифт — `var(--common-font-family), Arial, Helvetica, sans-serif`.

| Токен | Значение |
|---|---|
| `--common-toast-background` | `var(--common-color-white)` |
| `--common-toast-border-width` | `.125rem` |
| `--common-toast-shadow` | `0 .25rem 1rem var(--common-color-black-20)` |
| `--common-toast-info-border` | `var(--common-color-info)` |
| `--common-toast-info-color` | `var(--common-color-main)` |
| `--common-toast-success-border` | `var(--common-color-success)` |
| `--common-toast-success-color` | `var(--common-color-main)` |
| `--common-toast-warning-border` | `var(--common-color-warning)` |
| `--common-toast-warning-color` | `var(--common-color-main)` |
| `--common-toast-error-border` | `var(--common-color-error)` |
| `--common-toast-error-color` | `var(--common-color-main)` |
| `--common-toast-focus-color` | `var(--common-color-ui-primary)` |
| `--common-toast-z-index` | `1000` |

Классы: `common-toast--size-*`, `common-toast--placement-*`, у карточки `common-toast__item--status-*`.

Контейнер учитывает `safe-area`. На узкой ширине карточка не шире экрана с отступом `1rem`.

`z-index` тоста `1000`, у модалки и `CommonDrawer` — `999`. Тост об ошибке сохранения остаётся виден поверх диалога. Карточка занимает угол и не перекрывает диалог целиком.

В `forced-colors` фон становится `Canvas`, текст и граница — `CanvasText`. При `prefers-reduced-motion: reduce` переход цвета снимается.

Таймеры и `Teleport` к `body` на сервере не стартуют, пока нет `window`. Очередь — память текущего процесса: `show` вызывают после действия пользователя на клиенте.

## Ловушки

- На приложение монтируют один `CommonToast`. Второй контейнер рисует ту же очередь ещё раз.
- Без смонтированного контейнера `show` кладёт сообщение в очередь, на экране его нет.
- Композабл не кладут в `src/modules/index.ts`: иначе `install()` зарегистрирует функцию как компонент.
- `duration: 0` и `closable: false` оставляют тост без выхода. Хост тогда закрывает его через `close`.
- Слот `item` сам рисует кнопку закрытия и вызывает `close`. Встроенная карточка тогда не рисуется.
- Предупреждение тоста — `role="status"`. У `CommonAlert` предупреждение — `role="alert"`.
- Очередь общая на модуль. В тестах её сбрасывают между кейсами.

## Файлы

| Файл | Ответственность |
|---|---|
| `CommonToast.vue` | Teleport, карточки, пауза таймера, слот `item` |
| `queue.ts` | Очередь, лимит, таймеры |
| `src/composables/useCommonToast.ts` | Публичные методы показа и закрытия |
| `assets/styles/index.scss` | Токены модуля |

`index.ts` модуля импортирует SCSS первой строкой. Тот же SCSS подключает блок `<style>` в `CommonToast.vue`, поэтому токены попадают в `dist/common.css` вместе со стилем компонента.
