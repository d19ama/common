# CommonImage

Картинка на нативном `<img>`. Пока файл грузится, поверх лежит спиннер. Ошибка загрузки показывает слот `no-image` или текст `alt`. На сервере в разметке сразу есть `<img>`: спиннер и события `load` / `error` появляются только в браузере.

## Публичный API

`CommonImage`, `imagePreloader`.

Типы: `CommonImageProps`, `CommonImageSlots`, `CommonImageEmits`, `CommonImageObjectFit`, `CommonImageLoading`, `CommonImageDecoding`, `CommonImageFetchPriority`, `CommonImageCrossOrigin`, `CommonImageReferrerPolicy`.

`imagePreloader` — синглтон с методами `preload(src)`, `isLoading(src)`, `clear()`. Повторный `preload` того же адреса возвращает тот же промис. После отказа адрес из кеша снимается, повторный вызов снова запрашивает файл. `isLoading(src)` возвращает `true`, если адрес уже есть в кеше промисов, в том числе после успешной загрузки. `install()` регистрирует это значение ещё и как глобальный компонент с именем `imagePreloader`. Компонент `CommonImage` предзагрузчик сам не вызывает: загрузку, кеш и `loading="lazy"` ведёт браузер.

## Модель

Нет.

## Пропсы

| Проп | По умолчанию | Смысл |
|---|---|---|
| `src` | `''` | Адрес. Пустые `src` и `srcset` не рисуют `<img>` и снимают загрузку |
| `alt` | `''` | Альтернативный текст. Пустая строка помечает декоративную картинку |
| `flat` | не задан | Класс `common-image--flat`, когда значение истинно |
| `objectFit` | `'cover'` | `fill \| contain \| cover \| none \| scale-down`. Пишется в `object-fit` |
| `srcset` | не задан | Набор источников для `<img srcset>` |
| `sizes` | не задан | Подсказка ширины слота для `srcset` |
| `loading` | не задан | `eager \| lazy`. Без пропа браузер ставит своё значение, обычно `eager` |
| `decoding` | не задан | `sync \| async \| auto` |
| `width` | не задан | Ширина `<img>` в пикселях разметки, снижает сдвиг вёрстки |
| `height` | не задан | Высота `<img>` в пикселях разметки |
| `fetchPriority` | не задан | `high \| low \| auto`, атрибут `fetchpriority` |
| `crossorigin` | не задан | `anonymous \| use-credentials` |
| `referrerPolicy` | не задан | Политика `referrerpolicy` у `<img>` |

Класс и стиль с хоста остаются на обёртке `.common-image`. Размер кадра задаёт родитель: обёртка и картинка тянутся на `100%` ширины и высоты.

## События

`load` и `error`, оба без payload. Только в браузере, по событиям самого `<img>`. Смена `src` или `srcset` начинает новую загрузку: запоздалый ответ предыдущего адреса состояние не меняет.

## Слоты

`no-image` заменяет `<img>`, когда загрузка завершилась ошибкой. Внутри слота по умолчанию — `alt`. Пока идёт загрузка, поверх рисуется `CommonSpinner`, у обёртки стоит `aria-busy="true"`, а `<img>` остаётся в разметке. Пустой источник слот `no-image` не показывает.

## Файлы

| Файл | Ответственность |
|---|---|
| `CommonImage.vue` | Состояния loading / error, нативные атрибуты `<img>` |
| `utils/image-preloader.ts` | `Map` промисов для ручной предзагрузки |
