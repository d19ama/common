# CommonTooltip

Подсказка на `vue-tippy`. CSS tippy входит в `dist/common.css`: сборка не помечает внешними файлы `*.css`.

## Публичный API

`CommonTooltip`.

Типы: `CommonTooltipProps`, `CommonTooltipSlots`, `CommonTooltipTippyProps`, `CommonTooltipActions`, `CommonTooltipPlacement`.

`CommonTooltipPlacement` — `placement` из tippy. `CommonTooltipTippyProps` — набор `placement | offset | interactive | appendTo | trigger`. Компонент этот тип в пропсах целиком не принимает: наружу из перечисленного торчат `placement` и косвенно `trigger`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `title` | `''` | Текст, если слот `default` пуст |
| `visible` | `true` | `true` — триггер `mouseenter focus`. `false` — триггер `manual` |
| `placement` | `'top'` | Сторона tippy |

Смещение зашито: `[0, 8]`.

## Слоты

| Слот | Смысл |
|---|---|
| `activator` | Элемент, на который вешается подсказка |
| `default` | Содержимое. Scope `{ close }`. `close` прячет экземпляр tippy |

Тип `CommonTooltipActions` — `{ close?: () => void }`.

## Файлы

`CommonTooltip.vue`, `types.ts`. Пакет `vue-tippy` — dependency и external.
