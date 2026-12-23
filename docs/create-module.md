# Новый компонент

Ориентир — соседний каталог в `src/modules`, чаще всего `CommonButton` или `CommonDivider`.

## Каталог

```
src/modules/CommonName/
├── CommonName.vue
├── types.ts
├── index.ts
└── CommonName.stories.ts
```

Папки `components/`, `composables/`, `assets/styles/` создавай, когда в них есть файл. Если появился `assets/styles/index.scss`, подключи его первой строкой `index.ts`, как у `CommonButton`.

## index.ts

```ts
export { default as CommonName } from './CommonName.vue';

export type {
  CommonNameProps,
} from './types';
```

Затем одна строка в `src/modules/index.ts`:

```ts
export * from './CommonName';
```

`src/index.ts` уже реэкспортирует `./modules`. Второй раз компонент оттуда не экспортируй.

`install()` регистрирует каждое рантайм-значение этого барреля как глобальный компонент. Функцию и класс туда добавляй только если хост должен получить их и как `app.component`. Сейчас так опубликован `imagePreloader`.

## Типы и шкалы

Пропсы — `type`, не `interface`. Размер — `CommonGlobalPropSize`. Тема — `CommonGlobalPropTheme`, если компоненту не нужно уже существующее дополнительное значение (`form` у чекбокса, радио и переключателя, `icon` у кнопки). По умолчанию бери константы из `src/constants/global-props.ts`.

Слоты описывай типом и вызывай `defineSlots`. Модель называй по смыслу поля и фиксируй имя на странице модуля: у инпута это `value`, у чекбокса `checked`, у даты `date`, у модалки `visible`.

## Документация

- `docs/modules/CommonName.md` по образцу соседней страницы: публичный API, модели, пропсы, события, слоты, поведение, файлы.
- Строка в `docs/modules/README.md`.
- Строка в `docs/module-map.md`.
- Новый термин шкалы — строка в `docs/glossary.md`.

## Story

Файл `CommonName.stories.ts` рядом с компонентом. У аккордеона истории вынесены в `stories/`, новый модуль так не дробит, пока историй одна.

## Проверки

`npm run lint`, `npm run type-check`, `npm test`.

Новый компонент — минор, если старые импорты не ломаются. Номер пакета подними по [versioning.md](versioning.md).
