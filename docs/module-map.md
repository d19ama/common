# Карта публичного API

Импорт из `@d19ama/common`. Что делает символ — страница в [modules](modules/README.md) или [runtime](runtime/README.md). Эта карта только перечисляет имена.

## Компоненты

Реэкспорт из `src/modules/index.ts`. Типы перечислены на странице модуля.

| Модуль | Рантайм |
|---|---|
| `CommonAccordion` | `CommonAccordion`, `CommonAccordionItem` |
| `CommonAlert` | `CommonAlert` |
| `CommonAvatar` | `CommonAvatar` |
| `CommonBadge` | `CommonBadge` |
| `CommonBreadcrumbs` | `CommonBreadcrumbs` |
| `CommonButton` | `CommonButton` |
| `CommonCard` | `CommonCard` |
| `CommonCheckbox` | `CommonCheckbox` |
| `CommonCombobox` | `CommonCombobox` |
| `CommonDatePicker` | `CommonDatePicker` |
| `CommonDivider` | `CommonDivider` |
| `CommonDropdown` | `CommonDropdown` |
| `CommonDrawer` | `CommonDrawer` |
| `CommonEmpty` | `CommonEmpty` |
| `CommonIcon` | `CommonIcon` |
| `CommonImage` | `CommonImage`, `imagePreloader` |
| `CommonInput` | `CommonInput` |
| `CommonInputFile` | `CommonInputFile` |
| `CommonLineClamp` | `CommonLineClamp` |
| `CommonLink` | `CommonLink` |
| `CommonList` | `CommonList`, `CommonListItem` |
| `CommonModal` | `CommonModal`, `CommonModalActions` |
| `CommonPagination` | `CommonPagination` |
| `CommonRadio` | `CommonRadio` |
| `CommonScrollTo` | `CommonScrollTo` |
| `CommonSelect` | `CommonSelect` |
| `CommonSkeleton` | `CommonSkeleton`, `CommonSkeletonGroup` |
| `CommonSpinner` | `CommonSpinner`, `CommonSpinnerOverlay` |
| `CommonSwitch` | `CommonSwitch` |
| `CommonTable` | `CommonTable` |
| `CommonTabs` | `CommonTabs` |
| `CommonTag` | `CommonTag` |
| `CommonTextarea` | `CommonTextarea` |
| `CommonTitle` | `CommonTitle` |
| `CommonToast` | `CommonToast` |
| `CommonTooltip` | `CommonTooltip` |
| `CommonTransition` | `CommonTransition` |

`CommonTabs` экспортирует типы `CommonTabsItem`, `CommonTabsProps`, `CommonTabsSlots`, `CommonTabsEmits`, `CommonTabsSize`.

## Плагин

`install`, default export `{ install }`. Опции `CommonPluginOptions` — `Record<string, unknown>`. Плагин кладёт их в `provide('d19amaCommon', { options })` и вызывает `app.component` для каждого рантайм-значения модулей, включая `imagePreloader`.

## Композабл

`useCommonBreakpoints` и `useCommonToast` — прямой именованный экспорт. См. [runtime/composables.md](runtime/composables.md).

## Пространства имён

| Имя | Содержимое | Страница |
|---|---|---|
| `utils` | `delay`, `roundNumber` | [runtime/utils.md](runtime/utils.md) |
| `format` | `unbreakable`, `plural`, `numeric`, `percentage`, `currency`, `unit`, `date`, `time`, `timeRange`, `duration`, `formatPrice` | [runtime/format.md](runtime/format.md) |
| `helpers` | `slotName`, `componentName` | [runtime/helpers.md](runtime/helpers.md) |
| `plugins` | `dayjs`, `maskDateSingle`, `maskDatePeriod`, `maskPhone`, `maskCarNumber`, `maskNumber`, `maskPercentage` | [runtime/plugins.md](runtime/plugins.md) |
| `constants` | `COMMON_BREAKPOINTS`, `COMMON_GLOBAL_PROP_SIZE_DEFAULT`, `COMMON_GLOBAL_PROP_THEME_DEFAULT`, `COMMON_GLOBAL_PROP_TEXT_STYLE_DEFAULT`, `COMMON_GLOBAL_PROP_THEME_STYLE_DEFAULT`, `COMMON_MAX_FILE_SIZE`, `COMMON_DEFAULT_DELAY`, `COMMON_DEFAULT_SEARCH_LENGTH` | [runtime/constants.md](runtime/constants.md) |
| `validators` | `required`, `requiredIf`, `requiredUnless`, `requiredTrue`, `minValue`, `maxValue`, `digits`, `decimalNumber`, `integerNumber`, `positiveNumber`, `fractionalNumber`, `minLength`, `maxLength`, `pattern`, `sameAs`, `password`, `email`, `phone`, `url`, `inn`, `kpp`, `ogrn`, `bik`, `snils`, `minDate`, `maxDate`, `fileSize`, `fileFormat`, типы `PasswordOptions`, `DateLimit` | [runtime/validators.md](runtime/validators.md) |

`componentNameByInstance` и `COMMON_BREAKPOINT_KEYS` из корня пакета не экспортируются.

## Типы с корня

`export type *` из `src/types`: `ValueOf`, `GenericItem`, `DeepPartial`, `SizeDimensions`, `HTMLElementClass`, `CommonGlobalPropTheme`, `CommonGlobalPropSize`, `CommonGlobalPropTextStyle`, `CommonGlobalPropThemeStyle`, `CommonGlobalThemeForm`, `CommonGlobalThemePrimary`, `CommonGlobalThemeSecondary`, `CommonGlobalThemeTertiary`, `CommonGlobalThemeUnaccented`, `CommonGlobalThemeTransparent`.

См. [runtime/types.md](runtime/types.md).
