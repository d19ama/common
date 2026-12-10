# plugins

`import { plugins } from '@d19ama/common'`. Каталог `src/plugins`.

Именованный `dayjs` с корня пакета не экспортируется. Он лежит в `plugins.dayjs`.

## dayjs

`src/plugins/dayjs.ts` при импорте расширяет dayjs и вызывает `dayjs.locale('ru')` и `dayjs.tz.setDefault(dayjs.tz.guess())`.

Подключённые плагины: `localizedFormat`, `localeData`, `relativeTime`, `customParseFormat`, `duration`, `weekday`, `utc`, `timezone`, `isToday`, `isTomorrow`, `isYesterday`, `isSameOrBefore`, `isSameOrAfter`, `isBetween`, `minMax`. Локали данных: `ru`, `en`.

Экспорт пространства: значение `dayjs` и тип `Dayjs`. Default-экспорт файла `dayjs.ts` через `export *` наружу пространства не выходит.

`guess()` часового пояса выполняется в момент импорта модуля. На сервере без таймзоны ICU это зависит от окружения Node.

## Маски imask

Готовые объекты для пропа `mask` у `CommonInput`.

| Имя | Шаблон |
|---|---|
| `maskDateSingle` | `Date`, блоки `d`, `m`, `Y` (год 1900–2999), `autofix: true` |
| `maskDatePeriod` | `d.m.Y - d.m.Y`, те же блоки |
| `maskPhone` | `+{7} 000 000-00-00` |
| `maskCarNumber` | `L 000 LL 00[0]`, буква — `АВЕКМНОРСТУХ` в обоих регистрах |
| `maskNumber` | `Number`, `min: 0`, `scale: 0`, разделитель тысяч — пробел |
| `maskPercentage` | Пустая маска или `num%`, число 0–100, разделитель `.`, запятая приводится к точке |

Пакет `imask` резолвит хост.
