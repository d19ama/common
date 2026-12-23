# CommonButton

Кнопка, внешняя ссылка или `RouterLink`. В состоянии `loading` вместо содержимого показывает `CommonSpinner` размера `xs`. Подпись при этом остаётся в дереве доступности.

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
| `rel` | — | Атрибут `rel` ссылки. Если проп не задан и `target` равен `'_blank'`, ставится `'noopener noreferrer'` |
| `download` | `false` | Включает загрузку файла у `<a>` |
| `downloadName` | `'file'` | Имя файла. Попадает в атрибут `download`, когда `download` включён |
| `flat` | `false` | Модификатор `--flat` |
| `loading` | `false` | Спиннер, `aria-busy`, клик не эмитится |
| `disabled` | `false` | Клик не эмитится. На кнопку ещё передаётся атрибут `disabled` |
| `autoWidth` | `false` | Ширина по содержимому. Без него кнопка и ссылка тянутся на всю ширину родителя |
| `size` | `md` | Шкала размера |
| `theme` | `primary` | Шкала темы или `'icon'` |
| `textStyle` | `theme` | `theme \| text \| inverted` |
| `themeStyle` | `fill` | `fill \| outline` |

Атрибуты, которых нет в пропсах, проходят на корневой элемент: `aria-label`, `name`, `id` и остальные. Кнопке только с иконкой нужен `aria-label` или текст в слоте.

## События

`click` — `Event`. Не эмитится, пока `loading` или `disabled`. На ссылке в этих состояниях клик ещё и отменяет переход.

## Слоты

`default`, `prepend`, `append`, `custom`. Слот `custom` заменяет и спиннер, и внутреннюю подпись.

## Поведение

Тег выбирается так:

1. Есть `to` или `tag === 'RouterLink'` — компонент `RouterLink`. В приложении он должен быть зарегистрирован. В локальном `src/main.ts` это заглушка.
2. Есть `href` или `tag === 'a'` — `<a>`.
3. Иначе `<button>`.

Классы: `common-button--size-*`, `--theme-*`, `--text-style-*`, `--theme-style-*`.

Нативная кнопка по умолчанию имеет `type="button"`, чтобы не отправлять форму. `disabled` на `<button>` снимает её с клавиатурного обхода. У `<a>` и `RouterLink` атрибута `disabled` нет: компонент ставит `aria-disabled="true"` и `tabindex="-1"`.

Пока `loading`, кнопка остаётся в фокусе, получает `aria-busy="true"` и `aria-disabled="true"`. Спиннер скрыт от чтения с экрана и лежит поверх подписи. Подпись остаётся в потоке, поэтому ширина и высота кнопки не меняются. Фокус клавиатуры рисует `:focus-visible`.

## Ловушки

- `target` по умолчанию `'_blank'`: ссылка открывается в новой вкладке. Для перехода в той же вкладке передай `target="_self"`.
- `downloadName` без `download` на разметку не влияет.
- `tag="a"` без `href` даёт `<a>` без адреса: такой элемент не получает фокус как ссылка.
- Слот `custom` прячет и спиннер `loading`. Состояние загрузки тогда рисует хост.
- Тема `icon` без текста и без `aria-label` оставляет кнопку без доступного имени.

## Файлы

`CommonButton.vue`, `types.ts`, `assets/styles/index.scss` (импорт из `index.ts`).
