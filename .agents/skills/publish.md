---
name: publish
description: >
  Публикация @d19ama/common, когда просят «Опубликуй новую версию».
  Создаёт git-тег и запись GitHub Release. Пакет в GitHub Packages
  выкладывает workflow на событие release.
---

# Skill: опубликовать версию

Запускай на формулировки «Опубликуй новую версию», «опубликуй пакет», «сделай релиз».

Номер бери из `version` в `package.json`. Коммит с этим номером уже должен быть на `origin` (`main`). Незакоммиченные правки в релиз не входят.

## Шаги

1. Убедись, что `HEAD` совпадает с коммитом, который нужно выпустить, и что этот коммит запушен. Если в рабочем дереве есть чужие правки, не подмешивай их в сборку и не коммить их заодно.
2. Создай аннотированный тег `vX.Y.Z` на этом коммите. Префикс `v` обязателен: страница Releases и workflow смотрят на него.

```bash
git tag -a vX.Y.Z -m "vX.Y.Z"
git push origin vX.Y.Z
```

3. Создай запись Release в репозитории `d19ama/common`. `origin` может ещё указывать на старый URL, страница релизов — `https://github.com/d19ama/common/releases`.

```bash
gh release create vX.Y.Z --repo d19ama/common --title "vX.Y.Z" --notes "vX.Y.Z"
```

4. Локальный `npm publish` не запускай. Workflow `.github/workflows/release-package.yml` подписан на `release: created`: он прогоняет тесты, собирает `dist` и публикует пакет в `https://npm.pkg.github.com`.

## Если уже опубликовано в registry без Release

Тег и Release всё равно создай. Повторный `npm publish` той же версии workflow уронит. В ответе напиши, что пакет этой версии в GitHub Packages уже был, а на Releases записи не было.

## Остановка

- Нет `gh` или `gh auth status` не авторизован. Попроси выполнить `gh auth login`. Токены и `~/.npmrc` не читай.
- Тег `vX.Y.Z` или Release с этим именем уже есть. Второй не создавай.
- `npm version` не используй: номер уже лежит в `package.json`, команда сделает лишний коммит.
