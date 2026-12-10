# CommonSpinner

Индикатор загрузки. Оверлей ставит тот же спиннер поверх родителя с `position: absolute`.

## Публичный API

`CommonSpinner`, `CommonSpinnerOverlay`.

Типы: `CommonSpinnerProps`, `CommonSpinnerTheme` (шкала `CommonGlobalPropTheme`). Отдельного типа пропсов у оверлея нет: он принимает `CommonSpinnerProps`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию у спиннера | Смысл |
|---|---|---|
| `size` | `md` | Шкала размера |
| `theme` | `primary` | Шкала темы |

Оверлей задаёт по умолчанию только `size: md` и передаёт в спиннер размер. Тему спиннер тогда берёт свою, `primary`. Класс оверлея: `common-spinner-overlay`, фон `var(--common-color-white-60)`, `z-index: 100`. Родитель оверлея нужен с `position`, отличным от `static`, иначе оверлей привяжется выше по дереву.

## Файлы

`CommonSpinner.vue`, `components/CommonSpinnerOverlay/CommonSpinnerOverlay.vue`, `assets/styles/index.scss` (импорт из `index.ts`).

`CommonButton` в состоянии `loading` ставит `CommonSpinner` размера `xs`.
