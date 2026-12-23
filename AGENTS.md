# AGENTS.md — @d19ama/common

Первый файл для агента в этом репозитории. В хост-проекте тот же текст лежит в `node_modules/@d19ama/common/AGENTS.md`. Поведение компонентов читай из `docs/`, не обходи `src/modules` с нуля.

---

## 1. Что это за проект

**@d19ama/common** — UI-кит Vue 3: компоненты, форматтеры, валидаторы, хелперы и стили. Пакет рассчитан на Vue 3 SPA и на Nuxt 4 (SSR).

**Стек:** Vue 3.5 (`<script setup lang="ts">`), TypeScript, Vite (library mode), SCSS, Storybook 10, Vitest, ESLint (`@antfu/eslint-config`).

Это библиотека, не приложение. Страниц продукта, Pinia и API здесь нет.

---

## 2. Карта репозитория

```
common/
├── src/index.ts          # публичный вход пакета
├── src/modules/          # компоненты Common*
├── src/common/           # внутренние базы, пакет их не экспортирует
├── src/assets/styles/    # токены и утилитарные классы
├── src/format/ src/validators/ src/utils/ src/helpers/ src/plugins/
├── src/constants/ src/composables/ src/types/
├── docs/                 # документация, уходит в npm
├── .agents/              # источник правды: правила и скилы
├── .cursor/ .claude/ .cline/ .codex/   # относительные симлинки на .agents/
└── AGENTS.md
```

| Директория | Что есть |
|---|---|
| `src/modules/Common*` | Один компонент. Поведение — `docs/modules/<Name>.md` |
| `src/common/components` | `InputBase`, `SelectBase`, `Dropdown`. См. `docs/internal.md` |
| `src/assets/styles` | Токены `--common-*`, сетка, отступы, иконки. См. `docs/styles.md` |
| `docs/` | Карта, страницы модулей, рантайм, стили, кодстайл, ADR |

### Факты, которые легко перепутать

- Импорт из пакета — только из корня `@d19ama/common`. Глубокий путь `src/modules/...` публичным API не является.
- Компоненты, `useCommonBreakpoints` и `useCommonToast` — именованный импорт. `format`, `utils`, `helpers`, `plugins`, `constants`, `validators` — пространства имён (`import { format } from '@d19ama/common'`).
- CSS собранного пакета — `@d19ama/common/common.css` (экспорт `./common.css` → `dist/common.css`).
- В `dist/common.css` есть переменные `--common-*` и стили компонентов. Сеток, отступов, иконочного шрифта и `@font-face` там нет. Они лежат в исходных SCSS.
- `src/assets/fonts` в `files` пакета нет. `--common-font-family` равен `jb`, файлов шрифта в npm нет.
- Брейкпоинты `COMMON_BREAKPOINTS` (320 / 768 / 1024 / 1440 / 1920) и пороги сетки в `grid.scss` (1240 / 1024 / 768 / 480) — разные шкалы.
- `install()` регистрирует каждое рантайм-значение из `src/modules/index.ts`, включая `imagePreloader`.
- `vue` и `vue-router` — peer. `@vuelidate/core` и `@vuelidate/validators` сборка считает внешними, в `dependencies` и `peerDependencies` их нет: хост ставит их сам, если пользуется `validators` или пропом `validation`.
- В `src/main.ts` локального дев-сервера `RouterLink` — это `RouterLinkStub` из `@vue/test-utils`.
- Алиас `@` в этом репозитории указывает на `src/`. В хосте его нет, исходные SCSS с `@/assets/fonts` сами не резолвятся.
- У `CommonTabs` модель `tabs` и событие `change:tab`. Панели рисуются по слотам `panel-${id}`.
- Состояние аккордеона своё у каждого экземпляра `CommonAccordion`. Имена пунктов уникальны внутри одного аккордеона.

---

## 3. Что читать

| Задача | Читать | Не читать |
|---|---|---|
| Подключить пакет в хосте | `README.md`, `docs/ai-context.md`, `docs/styles.md` | `src/` целиком |
| Как устроена сборка | `docs/ai-context.md`, при нехватке — `docs/architecture.md` | чужие репозитории |
| Компонент | `docs/modules/<Name>.md` | внутренние файлы, пока страница не назвала файл |
| Поле ввода, селект, комбобокс | `docs/form-fields.md`, затем страница модуля | `InputBase.vue`, пока страница не отсылает |
| Формат, валидатор, утилита | `docs/runtime/<name>.md` | обход каталога |
| Новый компонент | `docs/create-module.md` | архитектуру целиком |
| Публичные имена | `docs/module-map.md` | обход `index.ts` |
| Термин | `docs/glossary.md` | — |

---

## 4. Проверки перед завершением

Из корня репозитория:

```bash
npm run lint
npm run type-check
npm test
```

Падение проверки — задача не закрыта.

Storybook: `npm run dev:storybook` (порт 6006). Сборка библиотеки: `npm run build`.

---

## 5. Жёсткие правила

- Кодстайл: `docs/codestyle.md`. `function` вместо стрелок (кроме колбэков), `type` вместо `interface`, ранний `return`, точка с запятой.
- Интерфейс и документация — русский. Идентификаторы — английский. Комментарии в коде — русский, зачем, не как. См. `.agents/rules/comments-ru.md`.
- Новый публичный символ проходит через `index.ts` модуля и, для компонента, через `src/modules/index.ts`.
- Размер и тема — существующие шкалы. См. `.agents/rules/library.md`.
- Секретов в репозитории нет. Не добавляй `.env` с ключами.
- Не меняй `exports` и `files` в `package.json`, не вынося это в `docs/styles.md` и ADR.
- Правка содержимого пакета поднимает `version` по [docs/versioning.md](docs/versioning.md). Уровень один на задачу: мажор, минор или патч. Номер один и тот же в `package.json` и в обоих полях `package-lock.json`. `npm version` не запускай.

---

## 6. Документация

| Файл | Назначение |
|---|---|
| `docs/README.md` | С чего начать потребителю пакета |
| `docs/glossary.md` | Термины |
| `docs/module-map.md` | Публичные имена |
| `docs/ai-context.md` | Выжимка |
| `docs/architecture.md` | Сборка и каталоги |
| `docs/codestyle.md` | Оформление кода |
| `docs/styles.md` | Токены, CSS пакета, утилитарные классы |
| `docs/form-fields.md` | Общие поля `InputBase` и `SelectBase` |
| `docs/internal.md` | Базы, которые наружу не экспортируются |
| `docs/modules/` | По одному файлу на `src/modules/Common*` |
| `docs/runtime/` | `format`, `validators`, `utils`, `helpers`, `plugins`, `constants`, `composables`, `types` |
| `docs/create-module.md` | Как добавить компонент |
| `docs/testing.md` | Как гонять тесты |
| `docs/recipes/` | Повторяемые приёмы |
| `docs/decisions/` | Принятые решения. Старый ADR не переписывать |
| `docs/versioning.md` | Патч, минор или мажор и куда писать номер |
| `docs/plans/upgrade-plan-v3.md` | Очередь новых компонентов: Icon, Alert, Switch, Card, Empty, Skeleton, Breadcrumbs, Dropdown, Drawer, Toast |

После правки кода обнови затронутые документы по skill `sync-docs`.

---

## 7. Типовые сценарии

### Компонент в хосте

1. `docs/modules/<Name>.md`.
2. Импорт из `@d19ama/common`.
3. Стили — `docs/styles.md`. Поля ввода — `docs/form-fields.md`.

### Новый компонент в этом репозитории

1. `docs/create-module.md`.
2. Модуль, реэкспорт, story.
3. Страница в `docs/modules/` и строка в `docs/module-map.md`.
4. Проверки из раздела 4.

### Баг

Читай `docs/modules/<Name>.md` или `docs/runtime/<name>.md`. Не сканируй весь `src`, пока страница не назвала файл.

---

## 8. Зависимости, которые резолвит хост

Сборка помечает их `external` (`vite.config.ts`).

| Пакет | Где объявлен |
|---|---|
| `vue`, `vue-router` | `peerDependencies` |
| `@vueuse/core`, `dayjs`, `imask`, `vue-tippy`, `@vuepic/vue-datepicker`, `@sniptt/guards` | `dependencies` |
| `@vuelidate/core`, `@vuelidate/validators` | только `devDependencies`. Хост ставит сам |

---

## 9. Инфраструктура

| Компонент | Факт |
|---|---|
| Реестр | `publishConfig` → `https://npm.pkg.github.com`, scope `@d19ama` |
| Публикация | Тег `vX.Y.Z` и GitHub Release. Workflow `.github/workflows/release-package.yml` на `release: created` собирает пакет и делает `npm publish`. Skill: `.agents/skills/publish.md` |
| Docker | Нет |
| Локальный дев | `npm run dev` поднимает `src/App.vue` |

---

## 10. Когда остановиться

- Задача меняет решение из `docs/decisions/` — спроси, не правь ADR задним числом.
- Файла в `docs/` не хватает, а из кода ответ не следует — спроси, не выдумывай компонент.
- Проверка падает в чужом коде — напиши это в ответе и не чини заодно.

**Версия:** 1.3 (в карту документов добавлен план `docs/plans/upgrade-plan-v3.md`)

Эту строку поднимай, если меняются структура, команды проверки, состав `files` или обязательные шаги агента. Номер пакета в `package.json` выбирается отдельно, по `docs/versioning.md`.

## 11. Синхронизация документации и версии

Перед финальным ответом по задаче с правками кода или документов пакета:

1. Сверься со skill `sync-docs` и обнови затронутые страницы.
2. Подними версию пакета по `docs/versioning.md`.
3. В ответе напиши старый номер, новый номер, уровень и список документов.

Без документов и без номера пакета задача не завершена.
