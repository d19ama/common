# CommonAccordion

Раскрывающийся список пунктов. Анимация высоты — CSS transition, без отдельной библиотеки.

## Публичный API

`CommonAccordion`, `CommonAccordionItem`.

Типы: `CommonAccordionProps`, `CommonAccordionSlots`, `CommonAccordionItemProps`, `CommonAccordionItemSlots`, `CommonAccordionItemType`.

## Модель

Нет. Открытость пункта лежит во внутренней `Map`.

## Пропсы

`CommonAccordion`:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `multiple` | `false` | Несколько пунктов открыты сразу |

`CommonAccordionItem`:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `name` | обязателен | Ключ в общей `Map` |
| `active` | `false` | Начальное состояние, пишется в `Map` в `onMounted` |
| `headerText` | `''` | Текст шапки, если слот `header` пуст |
| `bodyText` | `''` | Текст тела, если слот `body` пуст |

## Слоты

Аккордеон: `default` — пункты `CommonAccordionItem`.

Пункт: `header`, `header-text` (аргумент — строка), `icon` (аргумент — `active: boolean`), `body`, `body-text` (аргумент — строка).

## Поведение

`CommonAccordion` делает `provide('multiple', props.multiple)` один раз, булевым значением.

`useCommonAccordion` хранит `state` в модульной области видимости: одна `Map` на все аккордеоны страницы. `name` уникален среди всех пунктов страницы, иначе клик переключит чужой пункт.

При `multiple === false` клик вызывает `toggleAll`: открытым остаётся только текущий пункт. При `multiple === true` переключается один ключ.

Пункт регистрируется в `onMounted`. До монтирования на клиенте начальный `active` в `Map` ещё не записан.

Иконка открытого пункта получает класс `icon-folder-open`. Глиф зависит от шрифта `icon-font`, см. [styles.md](../styles.md).

## Файлы

| Файл | Ответственность |
|---|---|
| `CommonAccordion.vue` | Обёртка и `provide` |
| `components/CommonAccordionItem/CommonAccordionItem.vue` | Пункт, клик, анимация высоты |
| `composables/useCommonAccordion.ts` | Общая `Map` |

## Ловушки

- Два пункта с одним `name` на странице делят одну запись.
- `provide` не обёрнут в `computed`: смена пропа `multiple` после создания не обновляет уже переданный флаг.
