# ADR-001: Один пакет, сборка Vite library

**Статус:** Принято
**Дата:** 2026-12-10
**Контекст:** зафиксировано по коду, который уже так устроен

## Контекст

Репозиторий публикует UI-кит `@d19ama/common` в GitHub Packages. Хост — Vue 3 или Nuxt 4. Второй экземпляр Vue ломает provide, Teleport и гидратацию.

## Решение

Один `package.json`, без workspaces. Вход библиотеки — `src/index.ts`. Vite собирает ES и UMD, типы дописывает `vite-plugin-dts`.

`vue` и `vue-router` — `peerDependencies` и external. Тяжёлые библиотеки компонентов (`dayjs`, `imask`, `vue-tippy`, `@vuepic/vue-datepicker`, `@vueuse/core`, `@sniptt/guards`) тоже external и перечислены в `dependencies`, чтобы npm поставил их хосту. `@vuelidate/core` и `@vuelidate/validators` external, но в `dependencies` и `peerDependencies` не входят: они только в `devDependencies`.

CSS сторонних пакетов остаётся внутри бандла.

## Рассмотренные альтернативы

### Отдельная сборка каждого компонента

Публичный вход один, `exports` не содержит путей `./CommonButton`. Пока карта пакета — корневой импорт, отдельные entry не заводим.

### Nuxt-модуль

Подключение идёт плагином Vue. Отдельный модуль Nuxt в репозитории не заводим.

## Последствия

- Хост импортирует символы из `@d19ama/common`.
- Хост, который пользуется `validators` или пропом `validation`, ставит Vuelidate сам.
- Новый entry в `exports` — новый ADR.
