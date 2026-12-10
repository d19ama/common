# Кодстайл

Источник правды для уже записанных правил — `eslint.config.mjs` (`@antfu/eslint-config`, `stylistic.semi: true`). Ниже то, что агент применяет в новом коде этого репозитория.

1. Именованная функция через `function`. Стрелка — колбэк.
2. `const`, где значение не переназначается.
3. `camelCase` / `PascalCase` / `UPPER_SNAKE_CASE`.
4. Ранний `return`.
5. `type`, не `interface` (`ts/consistent-type-definitions`).
6. Точка с запятой.
7. Импорт типа: `import { type X, y }` (`ts/consistent-type-imports`, inline).
8. Фигурные скобки у `if` обязательны (`curly: all`).
9. В шаблоне Vue больше одного атрибута — каждый на своей строке (`vue/max-attributes-per-line`).
10. Идентификатор короче двух букв нельзя. Исключения: `i`, `l`, `k`, `a`, `b`.
11. Импорт и объект из двух и более элементов — каждый элемент с новой строки.
12. Комментарий в коде — на русском и про назначение, см. `.agents/rules/comments-ru.md`.

Порядок в `<script setup>` у существующих компонентов: import → `defineProps` / `defineEmits` / `defineSlots` / `defineModel` → вычисления → функции. Новый файл повторяет соседний модуль, а не вводит другой порядок.
