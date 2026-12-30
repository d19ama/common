# Тесты

Команда: `npm test` (`vitest`). Конфиг — `vitest.config.ts`.

Среда `jsdom`, `globals: true`, `watch: false`. Каталог `e2e/*` исключён. Скрипта e2e в `package.json` нет.

Сейчас тесты лежат рядом с модулями и базой поля:

| Файл | Что проверяет |
|---|---|
| `src/modules/CommonSelect/__tests__/CommonSelect.test.ts` | Выбор пункта, `v-model:value`, клавиатура, пустой список, загрузка |
| `src/modules/CommonCombobox/__tests__/CommonCombobox.test.ts` | Фильтр, выбор, клавиатура, `search`, пустой результат |
| `src/common/components/Dropdown/__tests__/resolveDropdownPlacement.test.ts` | Сторона списка, высота, ширина, сдвиг и пересечение областей |
| `src/modules/CommonAccordion/__tests__/CommonAccordion.test.ts` | ARIA, клик, `multiple`, `disabled`, независимость экземпляров, стрелка вниз |
| `src/modules/CommonButton/__tests__/CommonButton.test.ts` | Тег, `click`, `disabled`, `loading`, ссылка, `download`, `RouterLink`, `aria-label` |
| `src/modules/CommonCard/__tests__/CommonCard.test.ts` | Слоты, тег, классы размера, темы и `themeStyle`, атрибуты хоста, `alt` картинки в `media` |
| `src/modules/CommonEmpty/__tests__/CommonEmpty.test.ts` | Тексты, слоты, декоративная иконка, заголовок в дереве, нет `role="alert"`, класс `inverted` |
| `src/modules/CommonScrollTo/__tests__/CommonScrollTo.test.ts` | Порог видимости, направления `top/bottom/left/right`, клик и прокрутка, размер и тема, кастомные цвета, контейнер `target`, `disabled`, слоты |
| `src/modules/CommonSkeleton/__tests__/CommonSkeleton.test.ts` | Вариант и размер в классах, `aria-hidden`, полосы абзаца, прозрачный корень абзаца, обёртка со статусом «Загрузка» |
| `src/modules/CommonBreadcrumbs/__tests__/CommonBreadcrumbs.test.ts` | `nav` и список, имя цепочки, `aria-current` на последнем, `CommonLink`/`RouterLink` у пунктов с `to`, скрытый разделитель, слоты пункта и разделителя |
| `src/modules/CommonDropdown/__tests__/CommonDropdown.test.ts` | Открытие кликом, `aria-expanded`, выбор пункта, Escape, стрелки, `disabled`, contextmenu и `preventDefault`, клик снаружи, слоты, тема `light`/`dark` |
| `src/modules/CommonDrawer/__tests__/CommonDrawer.test.ts` | ARIA, Escape, оверлей, фокус, placement, прокрутка, размонтирование, общий стек с модалкой, сдвиг панели, размер крестика закрытия |
| `src/modules/CommonToast/__tests__/CommonToast.test.ts` | `show`, автозакрытие, пауза по hover и focus, ручное закрытие, роль по статусу, лимит очереди, слот `item` |
| `src/modules/CommonTag/__tests__/CommonTag.test.ts` | Текст, `click`, `remove:tag` |
| `src/modules/CommonAvatar/__tests__/CommonAvatar.test.ts` | Инициалы и картинка |
| `src/modules/CommonAlert/__tests__/CommonAlert.test.ts` | Роль по статусу, закрытие, слоты, декоративная иконка, фокус после закрытия, `fill`, кастомные цвета |
| `src/modules/CommonIcon/__tests__/CommonIcon.test.ts` | Символ, размер, `aria-hidden`, `label`, неизвестное имя, один спрайт на две иконки, алиас |
| `src/modules/CommonImage/__tests__/CommonImage.test.ts` | `src`/`alt`, пустой адрес, нативные атрибуты, `load`/`error`, слот `no-image`, кеш `imagePreloader` |
| `src/modules/CommonPagination/__tests__/CommonPagination.test.ts` | Страницы, `v-model:page`, `disabled` |
| `src/common/components/InputBase/__tests__/InputBase.test.ts` | База поля, связь `label for` и `id` ошибки, `describedBy` из слота, `labelable`, `role="alert"` |
| `src/common/__tests__/form-validation.test.ts` | Все поля форм с настоящим Vuelidate: `$touch` на `blur`, сообщение, `aria-invalid`, `aria-describedby`, подпись, приём файла при `required`, `error=false`. Хост — `mountWithValidation.ts` рядом |
| `src/modules/CommonInput/__tests__/CommonInput.test.ts` | Подпись, `autocomplete`, `disabled`, `aria-invalid`, `v-model:value`, границы `number`, `position` |
| `src/modules/CommonTextarea/__tests__/CommonTextarea.test.ts` | Подпись, счётчик, `v-model:value`, `disabled`, `aria-invalid` |
| `src/modules/CommonInputFile/__tests__/CommonInputFile.test.ts` | Подпись, `disabled`, `update:file`, `multiple`, лимит `acceptSize`, `compact` |
| `src/modules/CommonCheckbox/__tests__/CommonCheckbox.test.ts` | Подпись, `v-model:checked`, `required`, `disabled`, `indeterminate`, раздельные `id` при общем `name` |
| `src/modules/CommonSwitch/__tests__/CommonSwitch.test.ts` | `role="switch"`, подпись, `v-model:checked`, `required`, `disabled`, раздельные `id` при общем `name`, пробел, слот, размер и тема |
| `src/modules/CommonRadio/__tests__/CommonRadio.test.ts` | `fieldset`, общее `name`, `v-model:value`, числовой `id`, `required`, ошибка, `disabled` группы и пункта |
| `src/validators/__tests__/validators.test.ts` | Все правила `validators` через `useVuelidate`: пустое значение, границы, запятая в числах, тексты и склонение, реквизиты с контрольной суммой, даты по дням, `File` и data URL |
| `src/modules/CommonDatePicker/__tests__/CommonDatePicker.test.ts` | Подпись, `disabled`, `aria-invalid`, русская локаль, ввод даты с клавиатуры |
| `src/modules/CommonLineClamp/__tests__/CommonLineClamp.test.ts` | Слот, нормализация `lines`, `expandable`, `aria-expanded` |
| `src/modules/CommonLink/__tests__/CommonLink.test.ts` | `RouterLink`, внешний адрес, `mailto`, опасная схема, `rel`, `prevent`, атрибуты |
| `src/modules/CommonList/__tests__/CommonList.test.ts` | `ul`/`ol`, маркеры, `noMarkers`, слот, `start`/`reversed`/`type`, ARIA |
| `src/modules/CommonModal/__tests__/CommonModal.test.ts` | ARIA, Escape, оверлей, фокус, стек, прокрутка, размонтирование, fade диалога и оверлея |
| `src/modules/CommonSpinner/__tests__/CommonSpinner.test.ts` | Статус, имя, размер, тема, скрытие с хоста, оверлей, `inert` соседей |
| `src/modules/CommonTable/__tests__/CommonTable.test.ts` | Нативная таблица, `caption`, `scope`, скрытая шапка, атрибуты хоста, слоты, пустое состояние, прокрутка |
| `src/modules/CommonTabs/__tests__/CommonTabs.test.ts` | ARIA вкладок, `v-model:tabs`, `change:tab`, `disabled`, панели, стрелки, Home, End и проп `size` |
| `src/modules/CommonDivider/__tests__/CommonDivider.test.ts` | `hr`, ориентация, `aria-orientation`, `decorative`, неизвестная `orientation`, атрибуты хоста |
| `src/modules/CommonTitle/__tests__/CommonTitle.test.ts` | Уровень `h1`–`h6`, слот, `size`, неизвестные `tag`/`weight`, маркер `comment`, классы, атрибуты хоста |
| `src/modules/CommonTooltip/__tests__/CommonTooltip.test.ts` | Кнопка-активатор, `title` и слот, `aria-describedby`, Escape, `disabled`, ручной `show`, пустое содержимое, `close` |
| `src/modules/CommonTransition/__tests__/CommonTransition.test.ts` | Слот, `appear`, leave-классы, `out-in`, `css`, хук `after-enter`, атрибуты хоста |

`tsconfig.app.json` исключает `src/**/__tests__/*` из сборки типов приложения. Рядом есть `tsconfig.vitest.json`.

Покрытие настроено репортерами `html-spa` и `lcovonly` (`src` как `projectRoot`). Отдельного порога coverage в конфиге нет.

Storybook — ручная витрина, не тест: `npm run dev:storybook`, порт 6006. Сборка витрины: `npm run build:storybook` в `dist-storybook`. Конфиг — `.storybook/`.

Проверка типов: `npm run type-check` (`vue-tsc --build --force`). Нужен TypeScript `~5.9.3`: типы `@vitejs/plugin-vue` содержат `export { … as "module.exports" }`, этот синтаксис разбирает TypeScript 5.6 и новее.
