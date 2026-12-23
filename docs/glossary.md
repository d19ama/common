# Глоссарий

| Термин | Значение |
|---|---|
| Пакет | `@d19ama/common`. Единственная точка импорта — корень пакета. |
| Модуль | Каталог `src/modules/Common*`. Публичная поверхность — его `index.ts`. |
| Шкала размера | `xs`, `sm`, `md`, `lg`, `xl`. Тип `CommonGlobalPropSize`. По умолчанию `md`. |
| Шкала темы | `primary`, `secondary`, `tertiary`, `unaccented`, `transparent`. Тип `CommonGlobalPropTheme`. По умолчанию `primary`. |
| Заливка | `fill` или `outline`. Тип `CommonGlobalPropThemeStyle`. По умолчанию `fill`. |
| Стиль карточки | `shadow` или `outline`. Тип `CommonCardThemeStyle`. По умолчанию `shadow`. В общую шкалу заливки не входит: `shadow` рисует тень, фон цветом темы не заливается. |
| Стиль текста | `theme`, `text`, `inverted`. Тип `CommonGlobalPropTextStyle`. По умолчанию `theme`. |
| Тема `form` | Дополнительное значение темы у `CommonCheckbox`, `CommonRadio` и `CommonSwitch`. В общую шкалу темы не входит. Значение по умолчанию у этих трёх компонентов. |
| Тема `icon` | Дополнительное значение темы у `CommonButton`. |
| Тема меню | `light` или `dark`. Тип `CommonDropdownTheme`. По умолчанию `light`. В общую шкалу темы кнопки не входит. |
| Статус | `info`, `success`, `warning`, `error`. Проп `status` у `CommonAlert` и поле `status` у сообщения `CommonToast`. Это не тема кнопки. Цвета — `--common-color-info`, `--common-color-success`, `--common-color-warning`, `--common-color-error`. |
| Токен | CSS-переменная `--common-*` на `:root`. |
| Брейкпоинт JS | Числа `COMMON_BREAKPOINTS`: 320, 768, 1024, 1440, 1920. Их читает `useCommonBreakpoints`. |
| Сетка | Классы `col-*` в `src/assets/styles/utils/grid.scss`. Пороги 1240, 1024, 768, 480. С брейкпоинтами JS не совпадают. |
| Поле ввода | Общие пропсы `InputBase`. В публичные экспорты тип `InputBaseProps` не входит, поля перечислены в [form-fields.md](form-fields.md). |
| Пространство имён | `format`, `utils`, `helpers`, `plugins`, `constants`, `validators`. Импорт объекта, не отдельных функций с корня. |
| Плагин | `install` / default export. Глобально регистрирует рантайм-экспорты `src/modules/index.ts`. |
