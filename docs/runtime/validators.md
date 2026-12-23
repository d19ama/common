# validators

`import { validators } from '@d19ama/common'`. Обёртки `@vuelidate/validators` с русским сообщением. Хост ставит `@vuelidate/core` и `@vuelidate/validators` сам: в `dependencies` пакета их нет, сборка считает их внешними.

| Имя | Как вызывать | Сообщение |
|---|---|---|
| `required` | готовое правило | `Обязательное поле` |
| `requiredIf` | те же аргументы, что у vuelidate `requiredIf` | `Обязательное поле` |
| `email` | готовое правило | `Некорректный email` |
| `integerNumber` | готовое правило | `Число должно быть целым`. Проверка — `Number.isInteger(Number(value))` |
| `positiveNumber` | готовое правило | `Число не может быть меньше или равно нулю`. Проверка — `Number(value) > 0` |
| `maxValue(max)` | фабрика | `Значение не должно превышать ${max}` |
| `minLength(min)` | фабрика | `Минимальное количество символов: ${numeric(min)}` |
| `maxLength(max)` | фабрика | `Длина строки не должна превышать ${max} символов` |
| `fractionalNumber(max)` | фабрика | `Не более ${max} знаков после запятой`. Дробь ищется по точке, не по запятой |
| `fileSize(maxFileSize?)` | фабрика, по умолчанию `COMMON_MAX_FILE_SIZE` (50 МиБ) | Шаблон сообщения читает `$params.max`, а в параметрах лежит ключ `maxFileSize` |
| `fileFormat(extensions)` | фабрика, список расширений без точки | Шаблон сообщения тот же, про размер, и читает `$params.max`. В параметрах лежит `extensions`. Проверка берёт расширение из конца строки имени |

`fileSize` сравнивает `Number(value) < maxFileSize`. Лимит поля `CommonInputFile` (`acceptSize`, по умолчанию 1 МиБ) с этой константой не связан. Поле само отсекает файл больше `acceptSize` и не шлёт событие.
