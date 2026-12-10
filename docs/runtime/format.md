# format

`import { format } from '@d19ama/common'`. Функции лежат в `src/format`. Локаль строк — `ru-RU`. Пустое или неподходящее значение возвращает `''`.

Тип аргумента `RawValue<T> = T | undefined | null` объявлен в `src/format/format.types.ts` и с корня пакета отдельно не экспортируется.

| Функция | Сигнатура | Результат |
|---|---|---|
| `unbreakable` | строка или массив строк | Пробелы заменены на `\xA0`. Массив склеивается тем же символом, `null` и `undefined` выкидываются |
| `plural` | число и `{ one, few, many }` | Число и слово по правилам ru. Третий аргумент `true` возвращает `{ count, word }` |
| `numeric` | число и `[min?, max?]` дроби, по умолчанию `[0]` | `Intl.NumberFormat`, группировка разрядов |
| `percentage` | как `numeric` | `numeric` и суффикс `%` без пробела |
| `currency` | число и `{ currency?: 'RUB' }` | Валюта ru-RU. Целое без копеек, дробное с двумя знаками. Код валюты в типе сейчас только `RUB` |
| `unit` | число, единица, вариант `Symbol \| Long \| Short` (по умолчанию `Symbol`) | Число с единицей измерения |
| `date` | дата `Date` или ISO-строка, вариант `Numeric \| Long \| Short` (по умолчанию `Numeric`), флаг разбора | `01.12.2077`, `1 декабря 2077 г.`, `1 дек. 2077 г.`. Месяцы март, май, июнь, июль в `Short` остаются полными. `true` последним аргументом возвращает `{ day, month, year }` |
| `time` | ISO-строка | `HH:mm` через `dayjs` |
| `timeRange` | пара ISO-строк | `HH:mm – HH:mm` с неразрывными пробелами |
| `duration` | миллисекунды или `{ years?, days?, hours?, minutes?, seconds?, milliseconds? }`, вариант `Long` (по умолчанию) или `Short` | Русская длительность. Миллисекунды в строку не попадают, они доливаются в секунды. Год в `Short` не сокращается. Сутки считаются как 366 дней при переносе в годы |
| `formatPrice` | строка | `@deprecated`. Внутри зовёт `numeric`. Замена — `currency` |

Единицы `unit`: `millimeters`, `centimeters`, `meters`, `kilometers`, `millimeters2`, `centimeters2`, `meters2`, `kilometers2`, `millimeters3`, `centimeters3`, `meters3`, `milligrams`, `grams`, `kilograms`, `tons`, `milliliters`, `liters`.

`date` всё ещё принимает старый объект `{ variant }` — в коде он помечен как временный. Новый вызов передаёт вариант строкой.

`time` импортирует пакет `dayjs` напрямую, не `plugins.dayjs`. `duration` dayjs не использует. Плагины и `locale('ru')` из `src/plugins/dayjs.ts` выполняются при импорте пространства `plugins`, потому что `src/plugins/index.ts` реэкспортирует `./dayjs`. На вызов `format.time` эти побочные эффекты сами не навешиваются.
