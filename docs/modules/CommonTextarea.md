# CommonTextarea

Многострочное поле на `InputBase`. Общие поля — [form-fields.md](../form-fields.md).

## Публичный API

`CommonTextarea`.

Типы: `CommonTextareaProps`, `CommonTextareaEmits`, `CommonTextareaSlots`.

## Модель

`value: string`.

## Пропсы

Поля `InputBase`, плюс:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `name` | — | Имя поля |
| `resize` | `false` | Разрешить ресайз |
| `enableCounter` | `true` | Счётчик длины |
| `maxLength` | `999` | Лимит, одновременно поле `InputBase` |
| `hint`, `label`, `errorText`, `placeholder` | `''` | Тексты |
| `required`, `disabled` | `false` | Состояние |
| `size` | `md` | Размер |

## События

`input` (`string`), `change` (`string`), `focus`, `blur`.

## Слоты

Слоты `InputBase`: `hint`, `label`, `error`, `default`.

## Файлы

`CommonTextarea.vue`, `types.ts`.
