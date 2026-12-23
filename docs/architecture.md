# Архитектура

Выжимка: [ai-context.md](ai-context.md).

## Сборка

`vite.config.ts` собирает библиотеку из `src/index.ts`.

| Выход | Файл |
|---|---|
| ES | `dist/common.es.js` |
| UMD | `dist/common.umd.js`, глобальное имя `Common` |
| Типы | `dist/src/index.d.ts` (`vite-plugin-dts`, `copyDtsFiles`) |
| CSS | `dist/common.css` |

`package.json` `exports`:

| Ключ | Куда |
|---|---|
| `.` | типы, `import` → `dist/common.es.js`, `require` → `dist/common.umd.js` |
| `./common.css` | `dist/common.css` |
| `./assets/styles/*` | `src/assets/styles/*` |

`files`: `AGENTS.md`, `README.md`, `dist`, `docs`, `package.json`, `src/assets/styles`.

Внешние пакеты перечислены в `AGENTS.md`, раздел 8. CSS сторонних пакетов (datepicker, tippy) в бандл входит: `external` возвращает `false` для id, который кончается на `.css`.

Каждый SCSS компонента получает преамбулу `@use '@/assets/styles/globals.scss' as *`. Из-за этого переменные `:root` из `globals.scss` попадают в `dist/common.css`.

Цель сборки: Chrome 98, Edge 98, Firefox 97, Safari 15. `browserslist` в `package.json` для Safari указан как `>= 14`.

`sideEffects`: `*.css`, `*.scss`.

Иконки `CommonIcon` хост получает из того же JS-бандла. Плагин `common-icon-sprite` в `vite.config.ts` на `buildStart` запускает `scripts/generate-icon-sprite.mjs`: читает `src/modules/CommonIcon/icons/*.svg`, собирает `names.ts` и строку спрайта в `sprite.generated.ts`. Строка попадает в `dist/common.es.js` и `dist/common.umd.js`. Отдельного экспорта спрайта нет. Классы `common-icon` и токены `--common-icon-size-*` уезжают в `dist/common.css`. Хосту не нужен `vite-plugin-svg-sprite`.

## Каталоги `src`

```
src/
├── index.ts                 # плагин и реэкспорты
├── main.ts                  # только локальный dev, в публичный вход не входит
├── App.vue
├── modules/                 # публичные компоненты
├── common/
│   ├── components/          # InputBase, SelectBase, Dropdown
│   ├── composables/         # useComponentId, useDialogStack
│   ├── utils/               # фокус и inert диалога
│   └── types/               # ItemId
├── assets/styles/
├── assets/fonts/            # в npm не входит
├── format/ validators/ utils/ helpers/ plugins/
├── constants/ composables/ types/
```

`useComponentId` и `useDialogStack` живут во внутреннем `src/common/composables` и с корня пакета не экспортируются. Функции фокуса и `inert` диалога лежат в `src/common/utils`. С корня экспортируются `useCommonBreakpoints` и `useCommonToast`.

## Модуль компонента

```
src/modules/CommonName/
├── CommonName.vue
├── types.ts
├── index.ts
├── CommonName.stories.ts    # у аккордеона stories/ рядом
├── components/              # если есть вложенный публичный компонент
├── composables/
├── utils/
└── assets/styles/           # если модуль тянет свой SCSS из index.ts
```

`index.ts` модуля экспортирует компонент как `default as CommonName` и типы. Модули со своим SCSS начинают файл с `import './assets/styles/index.scss'`: Accordion, Button, Divider, Icon, Spinner, Tabs.

## Локальный dev

`npm run dev` монтирует `src/App.vue`. `src/main.ts` импортирует `@/assets/styles/index.scss` и регистрирует `RouterLink` заглушкой. Это не образец подключения в хосте. Образец — `README.md`.
