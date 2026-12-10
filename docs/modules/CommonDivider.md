# CommonDivider

Линия на CSS-переменных модуля.

## Публичный API

`CommonDivider`.

Типы: `CommonDividerProps`, `CommonDividerOrientation` (`horizontal | vertical`).

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `orientation` | `'horizontal'` | Класс `common-divider--horizontal` или `--vertical` |

## Поведение

Фон читает `var(--common-divider-background)`. Толщина горизонтальной линии — `var(--common-divider-width)`, вертикальной — ширина из той же переменной. Токены задаёт `assets/styles` модуля, они приезжают в бандл через импорт SCSS в `index.ts`.

Слотов нет.

## Файлы

`CommonDivider.vue`, `types.ts`, `assets/styles/index.scss`.
