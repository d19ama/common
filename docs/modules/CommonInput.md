# CommonInput

Однострочное поле на `InputBase` и `imask`. Общие поля — [form-fields.md](../form-fields.md). Готовые маски — [plugins.md](../runtime/plugins.md).

## Публичный API

`CommonInput`.

Типы: `CommonInputProps`, `CommonInputEmits`, `CommonInputSlots`, `CommonInputType`, `CommonInputPosition`, `CommonInputMaskVisibility`, `CommonInputMaskValues`, `CommonInputMaskParams`.

## Модели

| Имя | Тип | Смысл |
|---|---|---|
| `value` | `string \| number` | То, что видит родитель как значение поля |
| `unmasked` | `string` | Значение маски без символов шаблона |
| `typed` | `string` | Типизированное значение маски |

## Пропсы

Поля `InputBase`, плюс:

| Проп | По умолчанию | Смысл |
|---|---|---|
| `name` | — | Имя поля |
| `type` | `'text'` | `text \| number \| tel \| email \| password` |
| `mask` | — | Параметры imask. У паттерна нельзя передать `lazy` и `eager`: тип их выкидывает |
| `position` | `'left'` | `left \| center \| right` |
| `maskVisibility` | `'onFocus'` | `always \| onFocus` |
| `min`, `max` | — | Границы для `type="number"` |
| `step` | `'any'` | Шаг для `number` |
| `hint`, `label`, `errorText`, `placeholder` | `''` | Тексты |
| `error` | `null` | `true` включает ошибку, `false` гасит `errorText` и валидацию, `null` оставляет прежний показ |
| `disabled`, `required` | `false` | Состояние |
| `size` | `md` | Размер |

## События

| Событие | Payload |
|---|---|
| `input` | `string \| number` |
| `change` | `string \| number` |
| `focus` | нет |
| `blur` | нет |
| `click:prepend` | нет |
| `click:append` | нет |

## Слоты

`InputBase` (`hint`, `label`, `error`, `default`) плюс `prepend` и `append`.

## Файлы

`CommonInput.vue`, `types.ts`. Пакет `imask` — dependency и external: его резолвит хост.
