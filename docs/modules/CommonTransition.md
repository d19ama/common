# CommonTransition

Обёртка над встроенным `<Transition>`. В стилях описано одно имя: `fade`.

## Публичный API

`CommonTransition`.

Типы: `CommonTransitionProps`, `CommonTransitionSlots`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `name` | `'fade'` | Имя transition. Тип пропа — литерал `'fade'` |

Класс анимации: opacity 0.5s. `fade-enter-from` и `fade-leave-to` ставят `opacity: 0`.

## Слоты

`default` — один узел, как ждёт Vue `Transition`.

## Файлы

`CommonTransition.vue`, `types.ts`.
