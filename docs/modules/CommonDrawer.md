# CommonDrawer

Боковая или нижняя панель поверх страницы. По поведению ближе к `CommonModal`, чем к аккордеону: фокус, Escape, оверлей, блокировка прокрутки, `inert` фона, возврат фокуса.

Корень диалога — `<div class="common-drawer">` в `Teleport`.

## Публичный API

`CommonDrawer`.

Типы: `CommonDrawerProps`, `CommonDrawerSlots`, `CommonDrawerSize` (шкала `CommonGlobalPropSize`), `CommonDrawerPlacement` (`left | right | bottom`).

Темы кнопки у панели нет. Фон и оверлей опираются на те же основы, что у модалки.

## Модель

`visible`, по умолчанию `false`. `v-model:visible`.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `title` | `''` | Заголовок, если слот `header` пуст |
| `placement` | `right` | `left \| right \| bottom`. Неизвестное значение даёт `right` |
| `size` | `md` | `xs \| sm \| md \| lg \| xl`. Неизвестное значение даёт `md`. У `left` и `right` задаёт ширину, у `bottom` — высоту |
| `appendTo` | `'body'` | Цель `Teleport` |
| `close` | — | Своя функция закрытия. Если передана, компонент сам `visible` не сбрасывает |
| `important` | `false` | Escape и клик по оверлею не закрывают. Роль `alertdialog`, кнопки закрытия нет |

Отдельных размеров `full-width` и `full-page` нет. На ширине до `768px` панели `left` и `right` занимают всю ширину экрана: этого хватает для фильтров на узком экране.

Атрибуты, которых нет в пропсах, попадают на корень диалога: `aria-label`, `id` и остальные.

## Слоты

| Слот | Аргумент |
|---|---|
| `header` | нет |
| `default` | нет |
| `footer` | `{ close }` |
| `close` | `{ close }` |
| `close-icon` | нет |

## Поведение

`CommonDrawer` и `CommonModal` делят один стек диалогов приложения: внутренний `useDialogStack`. `visible === true` добавляет запись с `Symbol`, `false` и размонтирование удаляют. Активна последняя запись. Нижняя панель или модалка остаётся в DOM с `display: none` и снова показывается, когда верхний диалог закрывают.

Два независимых `overflow: hidden` на `body` нет: блокировку прокрутки ставит тот же стек. Пока в списке есть открытый диалог, `document.body.style.overflow` равен `hidden`, ширина полосы прокрутки компенсируется `padding-right`. На сервере, где `document` нет, запись стиля пропускается. Список свой у каждого экземпляра приложения Vue.

Оверлей есть всегда. Клик по оверлею закрывает панель, только если нажатие началось на самом оверлее. Escape вызывает `close()`. При `important` оба пути ничего не меняют.

Оверлей появляется через `CommonTransition` с `appear`. Панель сдвигается с края: `left` слева, `right` справа, `bottom` снизу. Пока идёт leave, диалог остаётся в стеке: нижний диалог, `inert` фона и блокировка прокрутки снимаются после конца анимации. При `prefers-reduced-motion: reduce` сдвиг снимается, панель появляется и пропадает сразу.

Корень диалога: `role="dialog"` или `role="alertdialog"` при `important`, `aria-modal="true"`, `tabindex="-1"`. Если есть заголовок или слот `header`, имя берётся через `aria-labelledby`. Без заголовка ставится `aria-label="Панель"`, его можно заменить атрибутом на компоненте. Идентификатор заголовка строит `useComponentId('drawer-title')`.

При открытии фокус переходит на первый доступный элемент внутри панели, иначе на сам диалог. Tab и Shift+Tab ходят по кругу внутри панели. После закрытия фокус возвращается на элемент, который был активен до открытия. Пока панель активна, соседние узлы до `body` получают `inert`.

Кнопка закрытия — `CommonButton` темы `icon`, размер `sm`, `aria-label="Закрыть"`, внутри декоративная `CommonIcon` `cross` размера `lg`. Кнопка квадратная, сторона `2.5rem`. Заголовок по умолчанию — `CommonTitle` с `tag="h4"`.

Классы: `common-drawer--size-*`, `common-drawer--placement-*`.

Нижняя панель добавляет `padding-bottom: env(safe-area-inset-bottom)`. Боковые панели учитывают `safe-area-inset-left` и `safe-area-inset-right`.

| Токен | Значение |
|---|---|
| `--common-drawer-overlay-background` | `var(--common-color-black-50)` |
| `--common-drawer-overlay-backdrop-filter` | `blur(2px)` |
| `--common-drawer-container-background` | `var(--common-color-white)` |
| `--common-drawer-border` | `1px solid var(--common-color-black-10)` |
| `--common-drawer-shadow` | `0 0 1.5rem var(--common-color-black-20)` |
| `--common-drawer-focus-color` | `var(--common-color-ui-primary)` |
| `--common-drawer-z-index` | `999` |

Кольцо фокуса на корне рисует `:focus-visible` цветом `--common-drawer-focus-color`. В `forced-colors` фон панели — `Canvas`, текст и граница — `CanvasText`.

## Ловушки

- `important` прячет кнопку закрытия. Хост должен дать другой способ закрыть панель, иначе клавиатура останется внутри.
- Слот `close` заменяет кнопку. Доступное имя тогда задаёт содержимое слота.
- Нижняя панель или модалка скрыта, но не размонтирована. Обработчики и локальное состояние внутри неё продолжают жить.
- `appendTo` должен указывать на существующий узел. Иначе `Teleport` некуда вставить панель.
- Пока панель закрывается, она ещё в DOM. Повторное открытие в этот момент перебивает leave и снова запускает enter.
- Модалка поверх панели и панель поверх модалки кладутся в один стек. Верхний диалог активен, нижний скрыт до закрытия верхнего.

## Файлы

| Файл | Ответственность |
|---|---|
| `CommonDrawer.vue` | Teleport, стек, фокус, Escape, сдвиг панели |
| `assets/styles/index.scss` | Токены модуля |

Общий стек — `src/common/composables/useDialogStack.ts`. Ловушка фокуса и `inert` фона — `src/common/utils/dialogFocus.ts` и `src/common/utils/dialogBackground.ts`. `index.ts` модуля импортирует SCSS первой строкой. Тот же SCSS подключает блок `<style>` в `CommonDrawer.vue`, поэтому токены попадают в `dist/common.css` вместе со стилем компонента.
