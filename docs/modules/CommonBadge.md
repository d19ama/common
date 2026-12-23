# CommonBadge

Статус, акция или короткая пометка рядом с контентом: «новое», «бесплатно», счётчик. Компонент показывает текст. Клик и переход собирает хост через `CommonLink`.

Категория, фильтр и выбранное значение из набора рисует [`CommonTag`](CommonTag.md).

Корень — `<span>`. Форма — скруглённый прямоугольник, радиус `--common-border-radius`.

## Публичный API

`CommonBadge`.

Тип: `CommonBadgeProps`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `text` | `''` | Текст пометки. Регистр сохраняется |
| `size` | `md` | `xs \| sm \| md \| lg \| xl` |
| `theme` | `primary` | `primary \| secondary \| tertiary \| unaccented \| transparent` |

Цвета берутся из `--common-color-*-light/medium` и `--common-color-ui-tertiary`.

## Слоты

Нет.

## Файлы

`CommonBadge.vue`, `types.ts`.
