# CommonSwitch

Переключатель вкл/выкл. Ориентир разметки — `CommonCheckbox`: нативный контрол, подпись, `useComponentId`, тема `form` по умолчанию.

Корень — `<label class="common-switch">`. Внутри `<input type="checkbox" role="switch">`. Вариант с `<button role="switch">` не используется: один нативный контрол закрывает форму, `required` и клавиатуру.

## Публичный API

`CommonSwitch`.

Типы: `CommonSwitchProps`, `CommonSwitchSlots`, `CommonSwitchTheme`.

## Модель

`checked`, обязательная (`defineModel` с `required: true`). Родитель передаёт `v-model:checked`. Значение — `boolean`.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `id` | — | `id` инпута и `for` подписи. Если пусто, берётся `name`, иначе `useComponentId('common-switch')` |
| `name` | `id` поля | Имя поля формы |
| `text` | — | Подпись, если слот `default` пуст |
| `required` | `false` | Нативный `required` и звёздочка у подписи |
| `disabled` | `false` | Нативный `disabled` |
| `size` | `md` | Шкала размера |
| `theme` | `'form'` | `primary \| secondary \| tertiary \| unaccented \| form` |

Темы `transparent` нет: прозрачный трек на светлом фоне не читается.

Атрибуты, которых нет в пропсах, проходят на инпут: `aria-label`, `form` и остальные. `class` и `style` остаются на корневой `<label>`.

## Слоты

`default` вместо `text`.

## Поведение

Инпут скрыт через `opacity: 0`, не через `display: none`. Он остаётся в дереве доступности, получает фокус с клавиатуры и переключается пробелом или кликом. Состояние объявляют нативный `checked` и `aria-checked` вместе с `role="switch"`. Кольцо фокуса рисует `:focus-visible` на видимом треке, цвет `--common-color-ui-primary`.

`disabled` снимает контрол с обхода так же, как чекбокс: нативный атрибут, без отдельного `tabindex`.

Пустой `id` и пустой `name` заполняет `useComponentId`: идентификатор совпадает на сервере и после гидратации. Функция с корня пакета не экспортируется.

Если несколько переключателей делят один `name`, каждому нужен свой `id`. Иначе у инпутов совпадёт `id`, и подпись будет указывать на первый.

`required` ставит атрибут на инпут. Звёздочка скрыта от чтения с экрана: обязательность уже объявляет сам инпут.

Тема `form` в общую шкалу `CommonGlobalPropTheme` не входит.

Высота трека совпадает с квадратом `CommonCheckbox` той же ступени: `md` — `1.5rem`. Кегль и зазор подписи те же, что у чекбокса: `md` текст `.875rem`, зазор `1rem`. Трек и бегунок красятся токенами темы. Радиус трека — капсула, переход — `--common-transition`. Шрифт — `var(--common-font-family), Arial, Helvetica, sans-serif`.

| Токен | Значение |
|---|---|
| `--common-switch-track-background` | `var(--common-color-ui-primary)` |
| `--common-switch-track-veil` | `var(--common-color-white-80)` |
| `--common-switch-track-border` | `var(--common-color-ui-primary)` |
| `--common-switch-track-checked-background` | `var(--common-color-ui-primary)` |
| `--common-switch-thumb-background` | `var(--common-color-white)` |
| `--common-switch-thumb-border` | `var(--common-color-ui-primary)` |

Выключенный трек красится цветом темы и осветляется вуалью `--common-switch-track-veil`. Тема переопределяет фон, границу и включённый трек: `form` — `--common-color-ui-primary`, `primary` — `--common-color-primary-light`, `secondary` — `--common-color-secondary-light`, `tertiary` — `--common-color-tertiary-light`, `unaccented` — `--common-color-unaccented-medium`.

Классы: `common-switch--size-*`, `common-switch--theme-*`, `common-switch--checked`, `common-switch--disabled`, `common-switch--required`.

В `forced-colors` трек и бегунок остаются видимыми: выключенный трек — `Canvas` с границей `CanvasText`, включённый — `Highlight`. При `prefers-reduced-motion: reduce` переход трека и бегунка снимается.

## Ловушки

- Без `text`, слота и `aria-label` у переключателя нет доступного имени.
- `v-model` без аргумента `checked` модель не заполняет: имя модели — `checked`.
- Тема `transparent` в тип не входит.

## Файлы

`CommonSwitch.vue`, `types.ts`, `assets/styles/index.scss`.
