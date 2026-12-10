---
name: library-checks
description: >
  Проверки перед завершением задачи в @d19ama/common: lint, type-check, test.
---

# Skill: проверки библиотеки

Из корня репозитория:

```bash
npm run lint
npm run type-check
npm test
```

Падение проверки — задача не закрыта. Падение в чужом тесте опиши в ответе и не чини заодно, если задача его не касается.

Storybook для ручной проверки компонента: `npm run dev:storybook` (порт 6006).

Сборку `npm run build` запускай, если менялись `vite.config.ts`, вход `src/index.ts` или стили, которые должны попасть в `dist/common.css`.
