# CommonLink

Ссылка. Строка `to`, которая начинается с `http`, становится `<a target="_blank">`. Любое другое `to` уходит в `RouterLink`.

## Публичный API

`CommonLink`.

Типы: `CommonLinkProps`, `CommonLinkSlots`, `CommonLinkTheme` (шкала `CommonGlobalPropTheme`).

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `to` | `''` | `RouteLocationRaw`. Пустая строка тоже идёт в `RouterLink` |
| `text` | `''` | Текст, если слот пуст |
| `prevent` | `false` | Объявлен в пропсах. Шаблон его не читает |
| `underline` | `true` | Подчёркивание, если `lineThrough` выключен |
| `lineThrough` | `false` | Зачёркивание, если `underline` выключен |
| `theme` | `primary` | Класс `common-link--theme-*` |

Оба флага `underline` и `lineThrough` одновременно: ни класс подчёркивания, ни класс зачёркивания не ставятся. Условие в коде требует ровно один из них.

`inheritAttrs: false`. Атрибуты снаружи вешаются на `<a>` через `$attrs`. На ветке `RouterLink` `$attrs` в шаблоне не привязаны.

## Слоты

`default`.

## Файлы

`CommonLink.vue`, `types.ts`. Компонент `RouterLink` должен быть в приложении. Peer-зависимость — `vue-router`.
