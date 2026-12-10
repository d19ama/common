# CommonModal

Диалог в `Teleport`. Несколько модалок делят один список: в DOM попадает та, что сейчас последняя.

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
| `important` | `false` | Escape и клик по оверлею не закрывают |

`CommonModalActions`:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `layout` | `'row'` | `row \| row-reverse \| column \| column-reverse` |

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

`useCommonModalStore` — модульный список. `visible === true` добавляет запись с `Symbol`, `false` удаляет. Шаблон обёрнут в `v-if="isActive"`: активна последняя запись. Нижняя модалка в этот момент из DOM убрана и возвращается, когда верхнюю закрывают.

Оверлей есть, когда размер не `full-page` и не `full-container`. Клик по оверлею и клавиша Escape вызывают `close()`. При `important` оба пути ничего не меняют.

Пока в списке есть активная модалка, `document.body.style.overflow` равен `hidden`. На сервере, где `document` нет, запись стиля пропускается. Идентификатор заголовка строит `useComponentId('modal-title')`.

Внутри диалога заголовок — `CommonTitle`, кнопки закрытия опираются на `CommonButton`.

## Файлы

| Файл | Ответственность |
|---|---|
| `CommonModal.vue` | Teleport, стек, Escape |
| `composables/useCommonModalStore.ts` | Общий список |
| `components/CommonModalActions/CommonModalActions.vue` | Ряд кнопок |
| `assets/styles/index.scss` | Токены модуля |

`index.ts` модуля этот SCSS не импортирует. Его подключает блок `<style>` в `CommonModal.vue` (`@import './assets/styles/index.scss'`), поэтому токены попадают в `dist/common.css` вместе со стилем компонента.
