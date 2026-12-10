# CommonTabs

Ряд подписей вкладок. Панели контента компонент не рисует: хост сам показывает блок по событию.

## Публичный API

`CommonTabs`.

Типы, которые экспортирует `index.ts`: `CommonTabsItem`, `CommonTabsSlots`, `CommonTabsEmits`.

`CommonTabsProps` объявлен в `types.ts` и из модуля не экспортируется.

## Модель

Нет. Story `CommonTabs.stories.ts` передаёт `v-model:tabs`, а компонент объявляет проп `tabs` и событие `change:tab`. Модели `tabs` в `CommonTabs.vue` нет. Родитель обновляет `active` у пунктов сам, когда получает `change:tab`.

## Пропсы

| Проп | Смысл |
|---|---|
| `tabs` | Пункты `{ id, label?, active, disabled?, align? }` |
| `activeTab` | Есть в типе `CommonTabsProps`. Шаблон его не читает |

`id` generic, по умолчанию `string`. `align` (`left | right`) в типе есть, шаблон поле не читает.

## События

`change:tab` — id пункта.

Клик пересобирает локальную копию: `active` становится `true` только у выбранного id. В проп родителя эта копия не пишется. Пока родитель не передаст новый `tabs`, локальная копия живёт своим `watch` на проп: следующее изменение пропа затирает локальный массив.

Пункт с `disabled` получает класс `common-tabs__label--disabled` и `pointer-events: none`.

## Слоты

`` `tab-${id}` ``, scope `{ text?: string }`. Слот заменяет подпись вкладки, не панель.

## Файлы

`CommonTabs.vue`, `types.ts`, `assets/styles/index.scss` (импорт из `index.ts`). Токены шапки: `--common-tabs-header-bg`, `--common-tabs-label-*`.
