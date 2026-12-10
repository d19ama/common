---
name: create-module
description: >
  Новый публичный компонент в src/modules по образцу соседнего модуля.
  Использовать, когда просят добавить Common* в @d19ama/common.
---

# Skill: новый модуль

Полный текст — `docs/create-module.md`. Рецепт — `docs/recipes/add-component.md`.

1. Каталог `src/modules/CommonName/` с `CommonName.vue`, `types.ts`, `index.ts`, `CommonName.stories.ts`.
2. Пропсы размера и темы бери из `src/types/global-props.ts`. Новый член шкалы — только если страница модуля это уже делает у соседа и задача прямо просит то же значение.
3. Реэкспорт из `src/modules/index.ts`. Корневой `src/index.ts` уже делает `export * from './modules'`.
4. Страница `docs/modules/CommonName.md`, строка в `docs/modules/README.md` и в `docs/module-map.md`.
5. Проверки из `AGENTS.md`, раздел 4.

`install()` регистрирует каждое рантайм-значение из `src/modules/index.ts` как глобальный компонент. Туда не клади функцию и синглтон, если это не задумано так же, как `imagePreloader`.
