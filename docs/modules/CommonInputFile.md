# CommonInputFile

Выбор файла поверх `InputBase`. Общие поля — [form-fields.md](../form-fields.md).

## Публичный API

`CommonInputFile`.

Типы: `CommonInputFileProps`, `CommonInputFileEmits`, `CommonInputFileSlots`, `CommonInputFileType`, `CommonInputFileAcceptType`.

## Модель

Отдельного `v-model` нет. Результат уходит событиями.

## Пропсы

Поля `InputBase`, плюс:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `id` | `useComponentId('common-input-file')` | `id` инпута и `for` подписи |
| `name` | значение `id` | Имя поля |
| `type` | `'base64'` | `base64` шлёт `update:base64`, `file` шлёт `update:file` |
| `multiple` | `false` | Нативный `multiple`. Старые события по-прежнему отдают первый файл, полный список уходит в `update:files` и `update:base64s` |
| `accept` | — | Нативный `accept`. Если задан, перекрывает `acceptType` |
| `acceptType` | `'image'` | `image` → `image/jpeg,image/png,image/gif,image/svg+xml,.jpg,.jpeg,.png,.gif,.svg`. `json` → `application/json,.json` |
| `acceptSize` | `1048576` | Лимит размера в байтах, 1 МиБ. Если хотя бы один выбранный файл больше лимита, события не уходят. Это не `COMMON_MAX_FILE_SIZE` (50 МиБ у валидатора `fileSize`) |
| `buttonText` | `'Загрузить'` | Подпись кнопки |
| `compact` | `false` | Только кнопка: плейсхолдер скрыт, рамка поля снята. После выбора имя файла встаёт на кнопку вместо `buttonText` |
| `placeholder` | `'...'` | Текст, пока файл не выбран. В `compact` не рисуется |
| `hint`, `label`, `errorText` | `''` | Тексты поля |
| `disabled`, `required` | `false` | Уходят на нативный инпут |
| `size` | `md` | Размер |

## События

| Событие | Когда |
|---|---|
| `update:base64` | `type === 'base64'`, payload — data URL первого файла |
| `update:file` | `type === 'file'`, payload — первый `File` |
| `update:base64s` | `multiple` и `type === 'base64'`, payload — data URL всех выбранных файлов |
| `update:files` | `multiple` и `type === 'file'`, payload — все выбранные `File` |

Если хотя бы один файл больше `acceptSize`, события не эмитятся. Состояние `validation` выбор не блокирует: до 3.14.1 компонент молчал при `$invalid` и не принимал первый файл при правиле `required`, а неверный файл нельзя было заменить верным. Имена выбранных файлов показываются через запятую и для `base64`, и для `file`. Если `acceptSize` превышен и своего `errorText` нет, поле показывает «Размер файла превышает допустимый».

## Слоты

`InputBase`, плюс `button` и `file` со scope `{ file?: File, files?: File[] }`. `file` — первый выбранный файл, `files` — весь список.

## Поведение

Нативный `<input type="file">` лежит поверх поля с `opacity: 0`, остаётся в обходе с клавиатуры и открывает диалог по Enter и Space. Подпись связана через `label for`. Пустые `id` и `name` заполняет `useComponentId`.

`disabled` и `required` стоят на инпуте. При ошибке на инпуте появляется `aria-invalid="true"`. `aria-describedby` указывает только на блоки ошибки или подсказки, которые сейчас есть в DOM. Кольцо фокуса рисует `:focus-visible` у кнопки и плейсхолдера.

`accept` только подсказывает диалогу список типов. Проверку расширения компонент не делает: её задаёт хост или валидатор `fileFormat`. Валидаторы `fileSize` и `fileFormat` читают модель хоста: для `fileFormat` нужен `type="file"`, у base64 нет имени файла. Подробности — [runtime/validators.md](../runtime/validators.md).

`compact` оставляет подпись, ошибку и подсказку. Слот `file` в этом виде не рисуется: имя выбранного файла показывает кнопка, если слот `button` не задан.

## Ловушки

- `update:file` и `update:base64` всегда отдают первый файл, даже при `multiple`. Полный список слушай в `update:files` и `update:base64s`.
- `acceptSize` по умолчанию 1 МиБ и с `COMMON_MAX_FILE_SIZE` (50 МБ, лимит по умолчанию у `fileSize`) не связан. Файл крупнее `acceptSize` отсекается до модели, и `fileSize` его не увидит. Для лимита больше мегабайта задай `acceptSize` явно.
- Повторный выбор того же файла не вызывает `change`, пока значение инпута не сброшено.
- `acceptType` знает только `image` и `json`. Другой набор передай в `accept`.

## Файлы

`CommonInputFile.vue`, `types.ts`. Тест: `src/modules/CommonInputFile/__tests__/CommonInputFile.test.ts`.
