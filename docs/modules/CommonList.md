# CommonList

Маркированный или нумерованный список. Пункт можно заменить слотом `list-item-<id>`.

## Публичный API

`CommonList`, `CommonListItem`.

Типы: `CommonListProps`, `CommonListSlots`, `CommonListTags`, `CommonListItemType`, `CommonListItemProps`, `CommonListItemSlots`.

`CommonListItemType` = `{ id: string, label: string }`.

## Модель

Нет.

## Пропсы

`CommonList`:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `tag` | `'ul'` | `ul \| ol` |
| `marker` | — | Для `ul` уходит в пункт как есть. Для `ol` компонент сам ставит `1.`, `2.` и дальше, проп `marker` не используется |
| `noMarkers` | `false` | Без маркеров |
| `items` | `[]` | Пункты. Подпись пункта — слот `list-item-${id}` или `item.label` |

`CommonListItem`: те же поля без `items`, `marker` по умолчанию `'//'`, `tag` по умолчанию `'ul'`.

## Слоты

Список: имя `` `list-item-${id}` ``, аргумент — пункт.

Пункт: `default`.

## Файлы

`CommonList.vue`, `components/CommonListItem/CommonListItem.vue`, `types.ts`.
