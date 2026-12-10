# CommonButton

Кнопка, внешняя ссылка или `RouterLink`. В состоянии `loading` вместо содержимого показывает `CommonSpinner` размера `xs`.

## Публичный API

`CommonButton`.

Типы: `CommonButtonProps`, `CommonButtonEmits`, `CommonButtonSlots`, `CommonButtonTheme`, `CommonButtonTag`, `CommonButtonBlank`, `CommonButtonSize`, `CommonButtonTextStyle`. `CommonButtonThemeStyle` объявлен в `types.ts` и из `index.ts` модуля не экспортируется. Значения заливки те же: `fill | outline`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `text` | — | Подпись, если слот `default` пуст |
| `tag` | `'button'` | `'button' \| 'RouterLink' \| 'a'`. Фактический тег ещё зависит от `to` и `href` |
| `type` | `'button'` | Тип нативной кнопки |
| `to` | — | Цель `RouterLink` |
| `href` | — | Адрес `<a>` |
| `target` | `'_blank'` | `'\_blank' \| '\_self'`. Ставится и на ссылку, и на `RouterLink` |
| `download` | `false` | Атрибут загрузки у `<a>` |
| `downloadName` | `'file'` | Имя файла |
| `flat` | `false` | Модификатор `--flat` |
| `loading` | `false` | Спиннер, клик не эмитится |
| `disabled` | `false` | Клик не эмитится. На кнопку ещё передаётся атрибут `disabled` |
| `autoWidth` | `false` | Модификатор `--auto-width` |
| `size` | `md` | Шкала размера |
| `theme` | `primary` | Шкала темы или `'icon'` |
| `textStyle` | `theme` | `theme \| text \| inverted` |
| `themeStyle` | `fill` | `fill \| outline` |

## События

`click` — `Event`. Не эмитится, пока `loading` или `disabled`.

## Слоты

`default`, `prepend`, `append`, `custom`. Слот `custom` заменяет и спиннер, и внутреннюю подпись.

## Поведение

Тег выбирается так:

1. Есть `to` или `tag === 'RouterLink'` — компонент `RouterLink`. В приложении он должен быть зарегистрирован. В локальном `src/main.ts` это заглушка.
2. Есть `href` или `tag === 'a'` — `<a>`.
3. Иначе `<button>`.

Классы: `common-button--size-*`, `--theme-*`, `--text-style-*`, `--theme-style-*`.

## Файлы

`CommonButton.vue`, `types.ts`, `assets/styles/index.scss` (импорт из `index.ts`).
