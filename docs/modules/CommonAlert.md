# CommonAlert

Сообщение в потоке страницы: ошибка, предупреждение, успех или справка. Это не тост и не модалка: алерт стоит в разметке хоста и не перекрывает экран.

Корень — `<div class="common-alert">`.

## Публичный API

`CommonAlert`.

Типы: `CommonAlertProps`, `CommonAlertSlots`, `CommonAlertEmits`, `CommonAlertStatus` (`info | success | warning | error`), `CommonAlertSize` (шкала `CommonGlobalPropSize`).

Темы кнопки у алерта нет: цвет задаёт проп `status`.

## Модель

`visible`, по умолчанию `true`. `v-model:visible`.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `title` | `''` | Заголовок, если слот `title` пуст |
| `text` | `''` | Текст тела, если слот `default` пуст |
| `status` | `info` | `info \| success \| warning \| error`. Неизвестное значение даёт `info` |
| `size` | `md` | `xs \| sm \| md \| lg \| xl`. Неизвестное значение даёт `md` |
| `closable` | `false` | Показывает кнопку закрытия |
| `fill` | `false` | Заливка фона цветом статуса. Без пропа фон белый, граница цвета статуса |
| `backgroundColor` | нет | Свой фон. Сильнее `status` и `fill` |
| `borderColor` | нет | Своя граница. Сильнее `status` |
| `textColor` | нет | Свой цвет текста и иконки. Сильнее `status` |

## События

`close` — без аргументов. Эмитится при закрытии кнопкой, Escape или вызове `close` из слота `close`. Смена `visible` с хоста событие не шлёт.

## Слоты

| Слот | Аргумент |
|---|---|
| `default` | нет. Тело сообщения |
| `title` | нет |
| `icon` | нет. Подменяет иконку статуса |
| `actions` | нет |
| `close` | `{ close }`. Подменяет кнопку закрытия |

## Поведение

`status="error"` и `status="warning"` получают `role="alert"`. Предупреждение считается важным сообщением: отдельного пропа важности нет. `info` и `success` получают `role="status"`.

Статус не кодируется одним цветом: рядом с текстом стоят иконка `CommonIcon` и скрытая подпись «Справка», «Успех», «Предупреждение» или «Ошибка».

Иконка по умолчанию:

| Статус | Имя `CommonIcon` |
|---|---|
| `info` | `info-circle` |
| `success` | `check-circle` |
| `warning` | `exclamation-triangle` |
| `error` | `x-circle` |

Пока рядом есть заголовок или текст, иконка декоративная: `aria-hidden="true"`. Слот `icon` хост оформляет сам.

По умолчанию фон `--common-color-white`, граница цвета статуса. `fill` заливает фон токеном статуса. `backgroundColor`, `borderColor` и `textColor` пишутся в CSS-переменные корня и перекрывают статус. Текст статуса — `--common-color-main`. У залитой ошибки без своего фона поверх `--common-color-error` лежит вуаль `--common-color-white-70`: белый текст на чистом токене ошибки не добирает контраст WCAG AA. Радиус — `--common-border-radius`. Кегль `md` — `.875rem`. Шрифт — `var(--common-font-family), Arial, Helvetica, sans-serif`, как у `body`. Заголовок — вес `700`: у `jb` нет начертания `600`. Иконка статуса меньше глифа `xl`: `xs` и `sm` берут `sm`, `xl` берёт `lg`, остальные — `md`.

| Токен | Значение |
|---|---|
| `--common-alert-border-width` | `.125rem` |
| `--common-alert-background` | `var(--common-color-white)` |
| `--common-alert-info-background` | `var(--common-color-info)` |
| `--common-alert-info-border` | `var(--common-color-info)` |
| `--common-alert-info-color` | `var(--common-color-main)` |
| `--common-alert-success-background` | `var(--common-color-success)` |
| `--common-alert-success-border` | `var(--common-color-success)` |
| `--common-alert-success-color` | `var(--common-color-main)` |
| `--common-alert-warning-background` | `var(--common-color-warning)` |
| `--common-alert-warning-border` | `var(--common-color-warning)` |
| `--common-alert-warning-color` | `var(--common-color-main)` |
| `--common-alert-error-background` | `var(--common-color-error)` |
| `--common-alert-error-border` | `var(--common-color-error)` |
| `--common-alert-error-color` | `var(--common-color-main)` |
| `--common-alert-error-veil` | `var(--common-color-white-70)` |

Классы: `common-alert--size-*`, `common-alert--status-*`, `common-alert--fill` при заливке.

Иконка статуса, первая строка текста и крестик закрытия стоят на одной линии высотой с иконку статуса. Если заголовка нет, на этой линии стоит тело сообщения. Верхний и нижний паддинг совпадают: для `md` оба `1rem`.

Кнопка закрытия — `CommonButton` темы `icon`, размер `sm`, `aria-label="Закрыть"`, внутри `CommonIcon` `cross` того же размера, что иконка статуса. Цель нажатия не меньше `2.5rem`. Escape закрывает алерт, только если фокус внутри него и `closable` включён.

После закрытия, если фокус был внутри алерта, он переходит на следующий доступный контрол в документе. Если следующего нет — на предыдущий. Если контролов нет, фокус остаётся у хоста.

`visible === false` снимает корень с разметки.

В `forced-colors` фон становится `Canvas`, текст и граница — `CanvasText`. При `prefers-reduced-motion: reduce` переход цвета снимается.

Атрибуты хоста остаются на корне.

## Ловушки

- Алерт не всплывает сам и не ставится в очередь. Краткое уведомление после действия — [CommonToast](CommonToast.md).
- `closable` по умолчанию выключен: статичное сообщение на странице без крестика.
- Слот `close` сам должен вызвать `close` или иначе спрятать алерт. Встроенная кнопка тогда не рисуется.
- Слот `icon` снимает декоративную иконку статуса. Имя статуса всё равно остаётся в скрытой подписи.
- Модель называется `visible`, не `closed`.
- Кастомный цвет не отключает иконку и скрытую подпись статуса.
- `fill` без кастомного фона возвращает заливку статуса. Свой `backgroundColor` рисуется и при `fill`, и без него.

## Файлы

`CommonAlert.vue`, `types.ts`, `assets/styles/index.scss`.
