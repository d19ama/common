---
description: Куда класть решения и карты в этом репозитории
alwaysApply: true
---

# Артефакты агента

Источник уже в `docs/` и `AGENTS.md`. Второе дерево документов не создавать.

| Что | Куда |
|---|---|
| Термин | `docs/glossary.md` |
| Публичное имя пакета | `docs/module-map.md` |
| Поведение компонента | `docs/modules/<Name>.md`. Один модуль — один файл |
| Пространство `format`, `validators`, `utils`, `helpers`, `plugins`, `constants`, `composables`, `types` | `docs/runtime/<name>.md` |
| Общие поля ввода и селекта | `docs/form-fields.md` |
| Стили, токены, классы | `docs/styles.md` |
| Внутренние базы, которые пакет не экспортирует | `docs/internal.md` |
| Почему так решили | новый `docs/decisions/adr-XXX-<slug>.md`. Старые ADR не переписывать |
| Повторяемый приём, который уже есть в коде | `docs/recipes/<slug>.md` по `docs/recipes/_template.md` |
| Карта для агента в этом репозитории | `AGENTS.md` |
| Патч, минор или мажор пакета | `docs/versioning.md`. Номер в `package.json` и в обоих полях `package-lock.json` |

Каталог `docs/` и `AGENTS.md` входят в npm-пакет (`files` в `package.json`). Потребитель читает их из `node_modules/@d19ama/common/`.

## Запрещено

- `.agent/`, `docs/superpowers/`, `docs/features/`.
- Пустые `docs/troubleshooting.md`, `docs/ci-cd.md`, `docs/security.md`, `docs/plan.md`, пока соответствующего файла в коде нет.

В документацию добавляй строку или секцию, которую следующий агент не восстановит из одного файла. Итог задачи — в ответе пользователю.
