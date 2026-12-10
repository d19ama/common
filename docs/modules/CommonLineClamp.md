# CommonLineClamp

Обрезает текст слота по числу строк через `-webkit-line-clamp`.

## Публичный API

`CommonLineClamp`. Тип `CommonLineClampProps`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `lines` | `1` | Число строк. В стиле читается как `v-bind(lines)` |

Слот — содержимое по умолчанию, тип слота в `types.ts` не объявлен. Корневой элемент — `<span class="common-line-clamp">`.

## Файлы

`CommonLineClamp.vue`, `types.ts`.
