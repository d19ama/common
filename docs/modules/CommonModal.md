# CommonModal

Диалог в `Teleport`. Несколько модалок одного приложения делят список: на экране верхняя, нижние остаются в DOM скрытыми.

## Публичный API

`CommonModal`, `CommonModalActions`.

Типы: `CommonModalProps`, `CommonModalSlots`, `CommonModalSize`, `CommonModalActionsProps`, `CommonModalActionsSlots`.

## Модель

`visible`, по умолчанию `false`.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `title` | `''` | Заголовок, если слот `header` пуст |
| `appendTo` | `'body'` | Цель `Teleport` |
| `rounded` | `true` | Скругление. Для `full-page` и `full-container` класс не ставится |
| `size` | `md` | `xs \| sm \| md \| lg \| xl \| full-width \| full-container \| full-page` |
| `close` | — | Своя функция закрытия. Если передана, компонент сам `visible` не сбрасывает |
| `important` | `false` | Escape и клик по оверлею не закрывают. Роль `alertdialog`, кнопки закрытия нет |

`CommonModalActions`:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `layout` | `'row'` | `row \| row-reverse \| column \| column-reverse` |

Атрибуты, которых нет в пропсах, попадают на корень диалога: `aria-label`, `id` и остальные.

## Слоты

| Слот | Аргумент |
|---|---|
| `control` | нет |
| `close` | `{ close }` |
| `header` | нет |
| `default` | нет |
| `footer` | `{ close }` |
| `close-icon` | нет |
| `container` | нет |

Если передан слот `container`, встроенный `close()` сразу выходит. Закрытие делает содержимое слота.

`CommonModalActions` отдаёт слот `default` под кнопки.

## Поведение

`useDialogStack` хранит общий стек диалогов приложения. В тот же стек входит `CommonDrawer`. `visible === true` добавляет запись с `Symbol`, `false` и размонтирование удаляют. Активна последняя запись. Нижняя модалка или панель остаётся в DOM с `display: none` и снова показывается, когда верхний диалог закрывают: состояние полей внутри неё сохраняется.

Оверлей есть, когда размер не `full-page` и не `full-container`. Клик по оверлею закрывает диалог, только если нажатие началось на самом оверлее. Escape вызывает `close()`. При `important` оба пути ничего не меняют.

Диалог и оверлей появляются и скрываются через `CommonTransition` с `appear`. Оба слоя получают классы `common-transition-fade-*` и меняют `opacity` за `--common-transition`. Пока идёт leave, диалог остаётся в стеке: нижняя модалка, `inert` фона и блокировка прокрутки снимаются после конца анимации. При `prefers-reduced-motion: reduce` слой появляется и пропадает сразу, как у `CommonTransition`.

Корень диалога: `role="dialog"` или `role="alertdialog"` при `important`, `aria-modal="true"`, `tabindex="-1"`. Если есть заголовок или слот `header`, имя берётся через `aria-labelledby`. Без заголовка ставится `aria-label="Диалог"`, его можно заменить атрибутом на компоненте. Идентификатор заголовка строит `useComponentId('modal-title')`.

При открытии фокус переходит на первый доступный элемент внутри диалога, иначе на сам диалог. Tab и Shift+Tab ходят по кругу внутри диалога. После закрытия фокус возвращается на элемент, который был активен до открытия. Пока диалог активен, соседние узлы до `body` получают `inert`.

Пока в списке есть открытая модалка или панель, `document.body.style.overflow` равен `hidden`, ширина полосы прокрутки компенсируется `padding-right`. На сервере, где `document` нет, запись стиля пропускается. Список диалогов свой у каждого экземпляра приложения Vue.

Кнопка закрытия — `CommonButton` с `aria-label="Закрыть"`. Заголовок по умолчанию — `CommonTitle` с `tag="h4"`.

## Ловушки

- `important` прячет кнопку закрытия. Хост должен дать другой способ закрыть диалог, иначе клавиатура останется внутри.
- Слот `container` отключает встроенное закрытие по Escape, оверлею и крестику.
- Слот `close` заменяет кнопку. Доступное имя тогда задаёт содержимое слота.
- Нижняя модалка скрыта, но не размонтирована. Обработчики и локальное состояние внутри неё продолжают жить.
- `appendTo` должен указывать на существующий узел. Иначе `Teleport` некуда вставить диалог.
- Пока диалог закрывается, он ещё в DOM. Повторное открытие в этот момент перебивает leave и снова запускает enter.

## Файлы

| Файл | Ответственность |
|---|---|
| `CommonModal.vue` | Teleport, стек, фокус, Escape, fade диалога и оверлея |
| `components/CommonModalActions/CommonModalActions.vue` | Ряд кнопок |
| `assets/styles/index.scss` | Токены модуля |

Общий стек — `src/common/composables/useDialogStack.ts`. Ловушка фокуса и `inert` фона — `src/common/utils/dialogFocus.ts` и `src/common/utils/dialogBackground.ts`.

`index.ts` модуля этот SCSS не импортирует. Его подключает блок `<style>` в `CommonModal.vue` (`@import './assets/styles/index.scss'`), поэтому токены попадают в `dist/common.css` вместе со стилем компонента.
