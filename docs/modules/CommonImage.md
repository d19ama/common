# CommonImage

Картинка. Перед показом адрес гоняется через общий предзагрузчик. На сервере, где нет `window`, загрузка считается завершённой и события `load` / `error` не эмитятся.

## Публичный API

`CommonImage`, `imagePreloader`.

Типы: `CommonImageProps`, `CommonImageSlots`, `CommonImageEmits`, `CommonImageObjectFit`.

`imagePreloader` — синглтон с методами `preload(src)`, `isLoading(src)`, `clear()`. Повторный `preload` того же адреса возвращает тот же промис. `install()` регистрирует это значение ещё и как глобальный компонент с именем `imagePreloader`.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `src` | `''` | Адрес. Пустая строка сразу снимает состояние загрузки |
| `alt` | `''` | Альтернативный текст |
| `flat` | не задан | Класс `common-image--flat`, когда значение истинно |
| `objectFit` | `'cover'` | `fill \| contain \| cover \| none \| scale-down`. Пишется в `object-fit` |

## События

`load` и `error`, оба без payload. Только в браузере, после промиса предзагрузчика.

## Слоты

`no-image` заменяет `<img>`, когда предзагрузка завершилась ошибкой. Внутри слота по умолчанию — `alt`. Пока `loading`, поверх рисуется `CommonSpinner`, а `<img>` остаётся в разметке. Пустой `src` снимает `loading` и слот `no-image` не показывает.

## Файлы

| Файл | Ответственность |
|---|---|
| `CommonImage.vue` | Состояния loading / error |
| `utils/image-preloader.ts` | `Map` промисов |

Предзагрузчик создаёт `Image`. На SSR метод `preload` из компонента не вызывается.
