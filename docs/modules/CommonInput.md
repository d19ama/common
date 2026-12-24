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
| `id` | `useComponentId('common-input')` | `id` инпута и `for` подписи |
| `name` | значение `id` | Имя поля формы |
| `type` | `'text'` | `text \| number \| tel \| email \| password` |
| `mask` | — | Параметры imask. У паттерна нельзя передать `lazy` и `eager`: тип их выкидывает |
| `position` | `'left'` | Выравнивание текста: `left \| center \| right` |
| `maskVisibility` | `'onFocus'` | `always \| onFocus` |
| `autocomplete` | по `type` | Нативный `autocomplete`. Для `email` — `email`, для `tel` — `tel`, для `password` — `current-password`, иначе `off` |
| `min`, `max` | — | Границы для `type="number"` |
| `step` | `'any'` | Шаг для `number` |
| `hint`, `label`, `errorText`, `placeholder` | `''` | Тексты |
| `error` | `null` | `true` включает ошибку, `false` гасит `errorText` и валидацию, `null` оставляет прежний показ |
| `disabled`, `required` | `false` | Уходят на нативный инпут |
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

`change` уходит и по нативному `change`, и по Enter в поле.

## Слоты

`InputBase` (`hint`, `label`, `error`, `default`) плюс `prepend` и `append`.

## Поведение

Подпись `InputBase` становится `<label for>`, когда у поля есть `id`. Пустые `id` и `name` заполняет `useComponentId`: идентификатор совпадает на сервере и после гидратации. Функция с корня пакета не экспортируется.

`disabled` и `required` стоят на самом инпуте: одного `pointer-events: none` у `InputBase` мало, поле иначе остаётся в обходе с клавиатуры и участвует в отправке формы.

При ошибке (`error`, `errorText` или `$error` у `validation`) на инпуте появляется `aria-invalid="true"`. Подсказка и текст ошибки связаны через `aria-describedby`: в атрибут попадает только тот блок, который сейчас показан. Блок ошибки — `role="alert"`.

Кольцо фокуса рисует `:focus-visible`.

Для `type="number"` поле хранит строку, пока пользователь набирает `12.`, `-` или `1e`. На `blur` и при смене `min`/`max` значение подрезается к границам. `inputmode` для `number` — `decimal`, для `email` и `tel` совпадает с типом.

Если браузер у `type="number"` отдаёт `''` на ввод вроде `1e` (`validity.badInput`), поле показывает ошибку «Введите число» (или `errorText`) и `aria-invalid`. Модель при этом остаётся пустой, правила Vuelidate её пропускают, поэтому без этого сообщения такой ввод выглядел бы пустым полем.

Маска не ставится на `type="number"`. Пока маска активна, `lazy` и `eager` задаёт `maskVisibility`.

## Ловушки

- `v-model` без аргумента `value` модель не заполняет: имя модели — `value`.
- Для нового пароля передай `autocomplete="new-password"`: по умолчанию у `type="password"` стоит `current-password`.
- Слоты `prepend` и `append` сами по себе не кнопки: интерактивный контрол клади внутрь слота.

## Файлы

`CommonInput.vue`, `types.ts`. Тест: `src/modules/CommonInput/__tests__/CommonInput.test.ts`. Пакет `imask` — dependency и external: его резолвит хост.
