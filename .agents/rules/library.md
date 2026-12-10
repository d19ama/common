---
description: Границы UI-кита @d19ama/common
alwaysApply: true
---

# Библиотека

- Публичный вход — `src/index.ts`. Новый символ наружу появляется только отсюда.
- Компонент живёт в `src/modules/CommonName/` и реэкспортируется из `src/modules/index.ts`.
- Снаружи модуля импортируй то, что реэкспортирует его `index.ts`. В хост-проекте импорт идёт из `@d19ama/common`, без глубокого пути в `src/modules`.
- `src/common/components` (`InputBase`, `SelectBase`, `Dropdown`) пакет не экспортирует. См. `docs/internal.md`.
- Размер: `xs | sm | md | lg | xl`. Тема: `primary | secondary | tertiary | unaccented | transparent`. Заливка: `fill | outline`. Новый проп не заводит четвёртую шкалу. Отдельные компоненты добавляют значение к этой шкале — это записано на странице модуля.
- Цвета и радиусы — CSS-переменные `--common-*`. Компонент не зашивает hex, если переменная уже есть. См. `docs/styles.md`.
- Брейкпоинты JS: `xs` 320, `sm` 768, `md` 1024, `lg` 1440, `xl` 1920. Сетка в SCSS использует другие пороги. Вторые брейкпоинты в `COMMON_BREAKPOINTS` не добавлять.
- Рядом с компонентом — story Storybook и `types.ts`.
- `vue` и `vue-router` — `peerDependencies`. Второй экземпляр Vue в бандл не класть.
- Правка публичного контракта, стилей пакета или `docs/` поднимает версию по `docs/versioning.md`: патч, минор или мажор. Номер пиши в `package.json` и в `package-lock.json`.
- Просьба «Опубликуй новую версию» — skill `.agents/skills/publish.md`: аннотированный тег `vX.Y.Z`, push тега и `gh release create` в `d19ama/common`. Локальный `npm publish` не запускай, пакет выкладывает workflow на `release: created`.
