# CommonTitle

Заголовок `h1`–`h6`.

## Публичный API

`CommonTitle`.

Типы: `CommonTitleProps`, `CommonTitleTags`, `CommonTitleWeight`, `CommonTitleSlots`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `text` | `''` | Текст, если слот пуст |
| `tag` | `'h1'` | `h1` … `h6` |
| `weight` | `'bold'` | `bold \| normal \| thin` |
| `comment` | `false` | Модификатор комментария |
| `inverted` | `false` | Инверсный цвет |
| `bordered` | `false` | Нижняя граница |
| `uppercase` | `false` | Верхний регистр |

## Слоты

`default`.

## Файлы

`CommonTitle.vue`, `types.ts`. `CommonModal` использует этот компонент для заголовка диалога.
