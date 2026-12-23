# CommonList

Маркированный или нумерованный список. Пункт можно заменить слотом `list-item-<id>`.

## Публичный API

`CommonList`, `CommonListItem`.

Типы: `CommonListProps`, `CommonListSlots`, `CommonListTags`, `CommonListOrderedType`, `CommonListItemType`, `CommonListItemProps`, `CommonListItemSlots`.

`CommonListItemType` = `{ id: string, label: string, value?: number }`.

`CommonListOrderedType` = `'1' | 'a' | 'A' | 'i' | 'I'`.

## Модель

Нет.

## Пропсы

`CommonList`:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `tag` | `'ul'` | `ul \| ol` |
| `marker` | — | Для `ul` уходит в пункт как есть. Если не задан, пункт показывает `'//'`. Для `ol` компонент сам ставит маркер по номеру, проп `marker` не используется |
| `noMarkers` | `false` | Без маркеров |
| `items` | `[]` | Пункты. Подпись пункта — слот `list-item-${id}` или `item.label` |
| `start` | — | Для `ol`: начальный номер, как атрибут `start`. Нечисло, `NaN` и бесконечность дают обычное начало: `1` или длину списка при `reversed` |
| `reversed` | `false` | Для `ol`: нумерация вниз, как атрибут `reversed` |
| `type` | `'1'` | Для `ol`: вид номера `1`, `a`, `A`, `i`, `I` |

`CommonListItem`: `tag`, `marker`, `noMarkers` и `value`. `marker` по умолчанию `'//'`, `tag` по умолчанию `'ul'`. `value` — порядковый номер пункта `ol`, как атрибут `value` у `<li>`.

## Слоты

Список: имя `` `list-item-${id}` ``, аргумент — пункт в поле `data`.

Пункт: `default`.

## Поведение

Корень — `<ul>` или `<ol>` с классом `common-list`. На нём стоит `role="list"`: при `list-style: none` Safari иначе убирает список из дерева доступности. Пункт — `<li role="listitem">`.

Маркер декоративный: `aria-hidden="true"`. Скринридер читает подпись пункта и позицию в списке, без `//` и без повторного номера.

У `ol` на корне стоят `start`, `reversed` и `type`, на каждом `li` — `value`. Номер пункта считается как в HTML: `value` пункта задаёт номер и дальше счёт идёт от него, `reversed` уменьшает номер.

Длинная подпись переносится внутри пункта. Цвет маркера — `--common-color-ui-primary`.

Атрибуты с хоста, включая `id`, `class` и `aria-label`, остаются на корневом `ul` или `ol`.

Вложенный список кладут в слот пункта: внутри `list-item-<id>` можно снова вызвать `CommonList`.

`CommonListItem` рисует `<li>`. Его ставят внутрь `ul` или `ol`.

## Файлы

| Файл | Ответственность |
|---|---|
| `CommonList.vue` | Корень списка, нумерация `ol` |
| `components/CommonListItem/CommonListItem.vue` | Пункт и маркер |
| `formatOrderedMarker.ts` | Номера `ol` для маркера |
| `types.ts` | Пропсы и слоты списка |

## Ловушки

- `id` пункта должен быть уникален: он же ключ `v-for` и имя слота.
- Слот читают как `#list-item-1="{ data }"`. Поле аргумента называется `data`.
- `CommonList` не принимает пункты через слот по умолчанию: состав задаёт `items` и слоты `list-item-<id>`.
- `start`, `reversed` и `type` действуют только при `tag="ol"`.
