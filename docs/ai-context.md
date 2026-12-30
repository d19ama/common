# AI Context — @d19ama/common

Выжимка для агента. Архитектура: [architecture.md](architecture.md). Стили: [styles.md](styles.md). Карта: [module-map.md](module-map.md). Кодстайл: [codestyle.md](codestyle.md).

## Стек

Vue 3.5, TypeScript, Vite library mode, SCSS. Алиас `@` в этом репозитории → `src/`. Peer: `vue`, `vue-router`.

Публичный вход — `src/index.ts`.

```ts
import {
  CommonButton,
  constants,
  format,
  useCommonBreakpoints,
  useCommonToast,
  validators,
} from '@d19ama/common';

import '@d19ama/common/common.css';
```

Именованный импорт: компоненты, их типы, `useCommonBreakpoints`, `useCommonToast`, `install`. Пространства имён: `utils`, `format`, `helpers`, `plugins`, `constants`, `validators`. Отдельную функцию `format.currency` с корня пакета не импортируют.

## Где лежит код

- Компонент: `src/modules/<Name>/`. Страница — `docs/modules/<Name>.md`.
- Общие поля ввода: [form-fields.md](form-fields.md). Сами `InputBase`, `SelectBase`, `Dropdown` наружу не экспортируются: [internal.md](internal.md).
- Форматтеры и валидаторы: `docs/runtime/`.
- Стили компонентов, у которых есть `assets/styles/index.scss`, подключаются из `index.ts` модуля побочным импортом. Корневой `src/index.ts` файл стилей не импортирует: CSS собирает Vite в `dist/common.css`.

## Шкалы

Размер `xs | sm | md | lg | xl`, по умолчанию `md`. Тема `primary | secondary | tertiary | unaccented | transparent`, по умолчанию `primary`. Заливка `fill | outline`, по умолчанию `fill`. Стиль текста `theme | text | inverted`, по умолчанию `theme`.

`CommonCheckbox`, `CommonRadio` и `CommonSwitch` по умолчанию берут тему `form`. `CommonButton` дополнительно принимает тему `icon`.

## SSR

Компоненты, которым нужен `window` или `document`, делают это после монтирования или после проверки `typeof window` / `typeof document`. Идентификаторы — `useComponentId` → Vue `useId()`. Аккордеон анимирует высоту на CSS transition, без библиотеки, которая трогает `window` при импорте.

`useCommonBreakpoints` опирается на `useWindowSize` из `@vueuse/core`.

## Проверки

`npm run lint`, `npm run type-check`, `npm test`. Подробности — [testing.md](testing.md).

## Факты

- Глобальная регистрация необязательна. `install` регистрирует и компоненты, и `imagePreloader`.
- `CommonIcon` сам вставляет SVG-спрайт в документ. Хосту не нужен `vite-plugin-svg-sprite` и не нужен отдельный путь в `exports`. Спрайт лежит в JS-бандле, классы иконки — в `common.css`. Подробности — [modules/CommonIcon.md](modules/CommonIcon.md).
- `CommonAlert` — сообщение в потоке страницы. Это не тост и не модалка. Цвет задаёт `status`, не тема кнопки. По умолчанию белый фон и граница статуса; заливка включается пропом `fill`. Подробности — [modules/CommonAlert.md](modules/CommonAlert.md).
- `CommonSwitch` — переключатель на `<input type="checkbox" role="switch">`. Модель `checked`, как у чекбокса. Темы `transparent` нет. Подробности — [modules/CommonSwitch.md](modules/CommonSwitch.md).
- `CommonCard` — контейнер сущности. Корень по умолчанию `article`, клик по карточке не обрабатывается. Ссылка или кнопка живут в слотах. `themeStyle` принимает `shadow | outline`, не общую заливку `fill | outline`. Подробности — [modules/CommonCard.md](modules/CommonCard.md).
- `CommonEmpty` — пустое состояние списка, таблицы или поиска. Это не алерт: `role="alert"` нет. Кнопку действия хост передаёт в слот `actions`. В слот `empty` у `CommonTable` можно положить `CommonEmpty`. На тёмном фоне нужен `inverted`. Подробности — [modules/CommonEmpty.md](modules/CommonEmpty.md).
- `CommonScrollTo` — кнопка прокрутки к краю. Направление задаёт `direction`: `top`, `bottom`, `left`, `right`. По умолчанию слушает окно, контейнер задаёт `target`. `z-index` `50`: ниже модалки, drawer и тоста. Подробности — [modules/CommonScrollTo.md](modules/CommonScrollTo.md).
- `CommonSkeleton` — каркас загрузки списка и карточки. Сама плашка `aria-hidden`. Статус «Загрузка» ставит `CommonSkeletonGroup` или хост. Спиннер остаётся для короткого ожидания и кнопки. Подробности — [modules/CommonSkeleton.md](modules/CommonSkeleton.md).
- `CommonBreadcrumbs` — цепочка разделов: `nav` > `ol` > `li`. Последний пункт без ссылки и с `aria-current="page"`, даже если у него есть `to`. Имя `nav` по умолчанию — «Навигационная цепочка». Подробности — [modules/CommonBreadcrumbs.md](modules/CommonBreadcrumbs.md).
- `CommonDropdown` — публичное меню действий. Внутренний `Dropdown` селекта наружу не экспортируется. Модель `opened`. Контекстное меню — тот же компонент, проп `trigger`. Тема меню — `light | dark`, не шкала кнопки. Подробности — [modules/CommonDropdown.md](modules/CommonDropdown.md).
- `CommonDrawer` — боковая или нижняя панель. Модель `visible`, как у модалки. `placement`: `left | right | bottom`. На ширине до `768px` боковая панель занимает всю ширину. Подробности — [modules/CommonDrawer.md](modules/CommonDrawer.md).
- `CommonToast` — контейнер очереди уведомлений. На приложение монтируют один экземпляр. Показ из кода — `useCommonToast`, его не регистрируют через `app.component`. `z-index` тоста `1000`, у модалки и drawer — `999`: ошибка сохранения видна поверх диалога, карточка занимает угол и не перекрывает диалог целиком. Подробности — [modules/CommonToast.md](modules/CommonToast.md).
- `CommonBadge` показывает статус, акцию или короткую пометку. `CommonTag` — чип категории или фильтра с обязательным `id`. Подробности — [modules/CommonBadge.md](modules/CommonBadge.md) и [modules/CommonTag.md](modules/CommonTag.md).
- `CommonTabs` рисует ряд вкладок. Панели появляются, если хост передал слоты `panel-${id}`. Проп `size` берёт высоту и кегль `CommonButton` той же ступени. Без `size` вкладка остаётся с прежним отступом и кеглем.
- Состояние аккордеона своё у каждого экземпляра. Имя пункта уникально внутри одного аккордеона.
- Модалки и панели `CommonDrawer` одного приложения складываются в общий список диалогов. На экране верхний диалог, нижние остаются в DOM скрытыми. Блокировка прокрутки `body` одна на этот список.
- `CommonLink` на строку `to` со схемой URL или с `//` рендерит `<a>`. Внешний `http(s)` по умолчанию открывается с `target="_blank"` и `rel="noopener noreferrer"`. Иначе рендерит `RouterLink`, компонент должен быть зарегистрирован в приложении.
- `CommonButton` с `to` или `tag="RouterLink"` тоже рендерит `RouterLink`. С `href` или `tag="a"` рендерит `<a>`.
- Локальный `src/main.ts` подставляет `RouterLinkStub`.
- `formatPrice` помечен `@deprecated`, замена — `format.currency`.
- Валидаторы — обёртки Vuelidate с русскими сообщениями. Пакеты `@vuelidate/*` хост ставит сам.
