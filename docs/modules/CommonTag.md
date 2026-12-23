# CommonTag

Категория, фильтр или выбранное значение из набора. Чип с обязательным `id`. Клик и снятие включаются пропами `clickable` и `removable`. Статичный чип набора тоже допустим: оба пропа по умолчанию выключены. Текст пропа `text` рисуется в нижнем регистре. Слот `default` подменяет этот текст как есть.

Статус, акцию и короткую пометку рядом с контентом рисует [`CommonBadge`](CommonBadge.md).

Корень — `<div>`. Форма — капсула, радиус `1.5rem`.

## Публичный API

`CommonTag`.

Типы: `CommonTagProps`, `CommonTagEmits`, `CommonTagSlots`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `id` | — | Обязательный идентификатор. Уходит в `click` и `remove:tag` |
| `text` | — | Подпись, если слот `default` пуст. Перед показом приводится к нижнему регистру |
| `size` | `md` | `xs \| sm \| md \| lg \| xl` |
| `theme` | `primary` | `primary \| secondary \| tertiary \| unaccented \| transparent` |
| `themeStyle` | `fill` | `fill \| outline` |
| `textStyle` | `theme` | `theme \| text \| inverted` |
| `backgroundColor` | — | Свой фон. Вместе с `textColor` отключает классы темы |
| `textColor` | — | Свой цвет текста. Вместе с `backgroundColor` отключает классы темы |
| `clickable` | `false` | Клик по чипу эмитит `click` |
| `removable` | `false` | Показывает кнопку снятия |

Если задан хотя бы один из `backgroundColor` и `textColor`, тема, заливка и стиль текста не применяются. Цвет пишется в `--common-tag-background` и `--common-tag-color`.

## События

`click` — `id`. Уходит только при `clickable`.

`remove:tag` — `id`. Клик по снятию до чипа не доходит.

## Слоты

`default` — содержимое вместо `text`.

`remove-icon` — иконка снятия. По умолчанию класс `icon icon-cross`. Классы `.icon-*` в `dist/common.css` нет: хост подключает иконочный шрифт сам, см. [styles.md](../styles.md).

## Поведение

Классы: `common-tag--size-*`, `--theme-*`, `--text-style-*`, `--theme-style-*`. При своём цвете остаётся `--custom`. При `clickable` добавляется `--clickable`.

## Файлы

`CommonTag.vue`, `types.ts`.
