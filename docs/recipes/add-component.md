# Рецепт: публичный компонент

**Когда открывать:** в пакет добавляется новый `Common*`.
**Ориентир в коде:** `src/modules/CommonDivider`.

Полный разбор структуры — [../create-module.md](../create-module.md).

## Шаги

1. Создай `src/modules/CommonName/` с `CommonName.vue`, `types.ts`, `index.ts`, `CommonName.stories.ts`.
2. Добавь `export * from './CommonName'` в `src/modules/index.ts`.
3. Если у компонента свой SCSS, импортируй `./assets/styles/index.scss` из `index.ts`.
4. Добавь `docs/modules/CommonName.md`, строку в `docs/modules/README.md` и строку в `docs/module-map.md`.
5. Запусти `npm run lint`, `npm run type-check`, `npm test`.
6. Подними версию пакета. Новый компонент при живых старых импортах — минор. Шаги — [../versioning.md](../versioning.md).

## Пример

Так подключён делитель: `src/modules/index.ts` реэкспортирует `./CommonDivider`, а `CommonDivider/index.ts` отдаёт компонент, типы и стили модуля.

## Частые ошибки

- Забыть реэкспорт в `src/modules/index.ts`. Корневой `src/index.ts` сам модуль не подхватит.
- Положить в баррель модуля функцию. `install()` зарегистрирует её через `app.component`.
- Завести четвёртую шкалу размера или тему вне `CommonGlobalPropTheme`, когда задаче хватает существующей.
