# CommonIcon

Иконка из спрайта Bootstrap Icons. Корень — `<svg class="common-icon">`, глиф рисует `<use href="#common-icon-<name>">`.

Хосту не нужен `vite-plugin-svg-sprite`: спрайт собирает библиотека и один раз вставляет в документ. Импорт — `CommonIcon` из `@d19ama/common`, стили — `@d19ama/common/common.css`.

Глифы Bootstrap Icons распространяются по лицензии MIT, авторы The Bootstrap Authors. Текст лицензии лежит в `src/modules/CommonIcon/LICENSE`. Иконки `cable` и `audio-jack` в набор Bootstrap Icons не входят: это исключения. `cable` — файл свой. `audio-jack` взят из набора IconOven (MIT, автор Appic Marketing, <https://iconoven.com/icons>), при добавлении повёрнут на 90° против часовой стрелки: штекер смотрит остриём влево.

## Публичный API

`CommonIcon`.

Типы: `CommonIconProps`, `CommonIconName`, `CommonIconSize` (шкала `CommonGlobalPropSize`), `CommonIconTheme` (шкала `CommonGlobalPropTheme`).

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `name` | — | Имя символа, тип `CommonIconName`. Обязательный |
| `size` | `md` | Размер глифа: `xs` `.75rem`, `sm` `1rem`, `md` `1.5rem`, `lg` `2rem`, `xl` `4rem`. Это не высота кнопки. Неизвестное значение даёт `md` |
| `theme` | нет | Цвет из шкалы темы. Без пропа иконка наследует `currentColor` текста родителя |
| `label` | нет | Доступное имя. Без него иконка декоративная |

Слотов нет. Свой SVG хост в компонент не передаёт.

## Поведение

Корень: `xmlns="http://www.w3.org/2000/svg"`, `viewBox="0 0 16 16"`, `focusable="false"`. Класс размера — `common-icon--size-*`. Класс темы — `common-icon--theme-*`, только если `theme` передан.

Без `label` на корне `aria-hidden="true"`. С `label` корень получает `role="img"` и `aria-label`, `aria-hidden` не ставится.

Идентификатор символа стабильный: `#common-icon-<name>`. Алиасы указывают на тот же глиф, но у каждого имени свой символ в спрайте:

| Имя | Тот же глиф |
|---|---|
| `x` | `cross` |
| `x-lg` | `cross-large` |
| `envelope` | `letter` |
| `pencil` | `pen` |

Неизвестное имя в TypeScript не проходит. Если его всё же передать в рантайме, `<use>` ссылается на пустой символ и страница не падает: иконка просто не рисуется.

Спрайт в документе один, узел `#common-icon-sprite`. На клиенте библиотека вставляет его в `document.body` при первом монтировании и не дублирует при следующих иконках. Размонтирование иконки спрайт не снимает. На сервере первая иконка приложения рисует тот же `<svg><use>`, а спрайт попадает в HTML. После гидратации канонический спрайт остаётся в `body`. К `window` и `document` код обращается только в браузере, не при импорте модуля.

Цвет глифа — `currentColor`. Тема красит корень в существующий `--common-color-*`: `primary` — `--common-color-primary-light`, `secondary` — `--common-color-secondary-light`, `tertiary` — `--common-color-tertiary-light`, `unaccented` — `--common-color-unaccented-medium`, `transparent` — `--common-color-main`.

Размеры задают токены модуля:

| Токен | Значение |
|---|---|
| `--common-icon-size-xs` | `.75rem` |
| `--common-icon-size-sm` | `1rem` |
| `--common-icon-size-md` | `1.5rem` |
| `--common-icon-size-lg` | `2rem` |
| `--common-icon-size-xl` | `4rem` |

Фокус, если хост сделал иконку фокусируемой, рисуется через `:focus-visible` цветом `--common-color-ui-primary`. В `forced-colors` глиф остаётся `CanvasText`. Движения у иконки нет.

Полный набор Bootstrap Icons (~2084 файла) в пакет не входит. Новую иконку после этапа 1 берут из того же набора: `viewBox="0 0 16 16"`, `fill="currentColor"`. Файл кладут в `src/modules/CommonIcon/icons/<name>.svg`, затем запускают `node scripts/generate-icon-sprite.mjs`. Тот же скрипт вызывается плагином Vite на старте сборки, dev-сервера и тестов. Имя попадает в `CommonIconName`, каталог Storybook читает список сам. Свой произвольный SVG, кроме уже лежащих `cable` и `audio-jack`, не подключают. У `audio-jack` `viewBox="2.75 2 20 20"` (обрезан по глифу, чтобы он был по размеру соседних иконок) и контур линией (`stroke="currentColor"`, `fill="none"`, толщина 1.5): генератор берёт `viewBox` из файла, поэтому глиф рисуется в своей сетке, а не 16×16. Тело штекера — `path`, а не `rect`: генератор вырезает у всех SVG атрибуты `width` и `height`, и `rect` без них не рисуется.

Классы `icon-font` у аккордеона, тега и тултипа на `CommonIcon` не переведены.

## Ловушки

- Без спрайта в документе `<use>` ничего не рисует. Спрайт ставит сам `CommonIcon`, отдельный плагин хоста не нужен.
- `size` — сторона глифа. Высота соседней кнопки `md` около `3rem`, иконка `md` — `1.5rem`.
- `theme` без значения не красит иконку в `primary`: цвет наследуется. Явный `theme="primary"` уже задаёт цвет темы.
- Пустой `label` считается отсутствующим: иконка остаётся декоративной.
- `cable` и `audio-jack` нет в Bootstrap Icons.
- `audio-jack` — штекер 6,3 мм, уже повёрнутый в файле. Поворачивать его CSS поверх не нужно: он развернётся дважды.

## Файлы

`CommonIcon.vue`, `types.ts`, `names.ts`, `sprite.ts`, `sprite.generated.ts`, `icons/*.svg`, `LICENSE`, `assets/styles/index.scss`.
