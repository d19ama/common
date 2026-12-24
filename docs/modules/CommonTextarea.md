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
| `id` | `useComponentId('common-textarea')` | `id` поля и `for` подписи |
| `name` | значение `id` | Имя поля |
| `resize` | `false` | Разрешить ресайз |
| `enableCounter` | `true` | Счётчик `длина / maxLength` |
| `maxLength` | `999` | Лимит, одновременно нативный `maxlength` |
| `rows` | `10` | Нативный `rows` |
| `autocomplete` | — | Нативный `autocomplete`, если хост его задал |
| `hint`, `label`, `errorText`, `placeholder` | `''` | Тексты |
| `required`, `disabled` | `false` | Уходят на нативный `textarea` |
| `size` | `md` | Размер |

## События

`input` (`string`), `change` (`string`), `focus`, `blur`.

## Слоты

Слоты `InputBase`: `hint`, `label`, `error`, `default`.

## Поведение

Подпись связана с полем через `label for`. Пустые `id` и `name` заполняет `useComponentId`. `disabled` и `required` стоят на `textarea`. При ошибке появляется `aria-invalid="true"`. Подсказка, ошибка и счётчик связаны через `aria-describedby`: ошибка и подсказка попадают в атрибут, только пока показаны, счётчик — пока включён.

Кольцо фокуса рисует `:focus-visible`. Счётчик виден, пока `enableCounter` истинно, в том числе при пустом значении.

## Ловушки

- `v-model` без аргумента `value` модель не заполняет: имя модели — `value`, и она обязательная.
- Нативный `maxlength` молча обрезает ввод и вставку на 999. Правило `maxLength(n)` с `n` больше 999 не сработает, пока не поднят проп `maxLength`.
- `maxLength` по умолчанию 999, не 50 как внутренний запас `InputBase`.

## Файлы

`CommonTextarea.vue`, `types.ts`. Тест: `src/modules/CommonTextarea/__tests__/CommonTextarea.test.ts`.
