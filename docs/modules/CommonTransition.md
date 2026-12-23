# CommonTransition

Обёртка над встроенным Vue `<Transition>`. Появление и скрытие идут через `opacity`. Компонент не рисует свой DOM-узел: анимируется единственный элемент или компонент в слоте.

## Публичный API

`CommonTransition`.

Типы: `CommonTransitionProps`, `CommonTransitionSlots`, `CommonTransitionName`, `CommonTransitionMode`, `CommonTransitionDuration`.

`CommonTransitionName` = `'fade'`.

`CommonTransitionMode` = `'in-out' | 'out-in' | 'default'`.

`CommonTransitionDuration` = `number | { enter: number, leave: number }`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `name` | `'fade'` | Имя анимации кита. Неизвестное значение даёт `'fade'` |
| `appear` | `false` | Анимация при первом монтировании, как у Vue `Transition` |
| `mode` | — | Порядок смены двух узлов: `out-in`, `in-out` или `default`. Неизвестное значение Vue не получает |
| `duration` | — | Явная длительность в миллисекундах. Если не задана, Vue читает CSS |
| `css` | `true` | `false` отключает CSS-классы Vue и сразу завершает переход |

Публичное имя `fade` внутри становится CSS-префиксом `common-transition-fade`. Классы: `common-transition-fade-enter-active`, `common-transition-fade-leave-active`, `common-transition-fade-enter-from`, `common-transition-fade-leave-to`. Длительность и кривая берутся из `--common-transition` (`opacity` + значение токена).

Остальные пропсы Vue `Transition` (`type`, `persisted`, свои классы) и хуки `@before-enter`, `@enter`, `@after-enter`, `@enter-cancelled`, `@before-leave`, `@leave`, `@after-leave`, `@leave-cancelled` и appear-хуки проходят на внутренний `<Transition>`.

## Слоты

`default` — один элемент или компонент с одним корнем, как ждёт Vue `Transition`.

## Поведение

Анимируется только `opacity`: свойство не трогает раскладку и обычно уходит на композитор. Узел слота остаётся в DOM на время leave, затем Vue его снимает. Пока идёт анимация, содержимое остаётся в дереве доступности и может получить фокус и клик.

`appear` по умолчанию выключен: на сервере и при гидратации первый кадр совпадает с итоговой разметкой, без стартового `opacity: 0`.

При `prefers-reduced-motion: reduce` transition снимается, `enter-from` и `leave-to` оставляют `opacity: 1`. Узел появляется и пропадает сразу. Это соответствует пользовательской настройке уменьшения движения и WCAG 2.3.3.

Атрибуты с хоста, включая `class`, `id` и `aria-*`, Vue переносит на узел слота: у `<Transition>` нет своего элемента.

Список узлов этот компонент не анимирует. Для списка нужен Vue `TransitionGroup`, пакет его не экспортирует.

## Ловушки

- В слот кладут один элемент. Текст без обёртки и несколько корней Vue не анимирует как один переход.
- Смена двух веток `v-if` / `v-else` без `mode="out-in"` идёт одновременно: оба узла на короткое время видны вместе.
- Классы `fade-enter-*` и `fade-leave-*` больше не ставятся. Хост, который опирался на них, переходит на `common-transition-fade-*`.
- Если внутри уходящего узла был фокус, после снятия узла фокус пропадает. Его возвращает хост: кнопка, которая переключила видимость, или следующий логичный элемент.
- `duration` в миллисекундах должен совпасть с CSS. Иначе Vue снимет классы раньше или позже конца transition.
- `css="false"` оставляет только JS-хуки. Классы `common-transition-fade-*` не появляются.

## Файлы

`CommonTransition.vue`, `types.ts`. `CommonModal` ставит этот компонент на диалог и оверлей.
