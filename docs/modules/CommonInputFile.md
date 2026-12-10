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
| `name` | имя экземпляра | Имя поля |
| `type` | `'base64'` | `base64` шлёт `update:base64`, `file` шлёт `update:file` |
| `multiple` | `false` | Атрибут `multiple`. В обработчике берётся первый файл из списка |
| `acceptType` | `'image'` | `image` → `.jpg, .jpeg, .png, .gif, .svg`. `json` → `application/json` |
| `acceptSize` | `1048576` | Лимит размера в байтах, 1 МиБ. Это не `COMMON_MAX_FILE_SIZE` (50 МиБ у валидатора `fileSize`) |
| `buttonText` | `'Загрузить'` | Подпись кнопки |
| `placeholder` | `'...'` | Текст, пока файл не выбран |
| `hint`, `label`, `errorText` | `''` | Тексты поля |
| `required` | `false` | Обязательность |
| `size` | `md` | Размер |

## События

| Событие | Когда |
|---|---|
| `update:base64` | `type === 'base64'`, payload — data URL строкой |
| `update:file` | `type === 'file'`, payload — `File` |

Если `validation.$invalid`, событие не эмитится. Для `base64` имя файла в состояние `currentFile` не записывается: в подписи остаётся плейсхолдер. Для `type === 'file'` имя берётся из файла.

## Слоты

`InputBase`, плюс `button` и `file` со scope `{ file?: File }`.

## Файлы

`CommonInputFile.vue`, `types.ts`.
