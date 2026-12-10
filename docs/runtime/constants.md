# constants

`import { constants } from '@d19ama/common'`. Каталог `src/constants`.

| Имя | Значение |
|---|---|
| `COMMON_BREAKPOINTS` | `{ xs: 320, sm: 768, md: 1024, lg: 1440, xl: 1920 }` |
| `COMMON_GLOBAL_PROP_SIZE_DEFAULT` | `'md'` |
| `COMMON_GLOBAL_PROP_THEME_DEFAULT` | `'primary'` |
| `COMMON_GLOBAL_PROP_TEXT_STYLE_DEFAULT` | `'theme'` |
| `COMMON_GLOBAL_PROP_THEME_STYLE_DEFAULT` | `'fill'` |
| `COMMON_DEFAULT_DELAY` | `500` |
| `COMMON_DEFAULT_SEARCH_LENGTH` | `2` |
| `COMMON_MAX_FILE_SIZE` | `1024 * 1024 * 50` |

`COMMON_BREAKPOINT_KEYS` из `breakpoints.ts` повторяет ключи шкалы и в баррель `constants/index.ts` не входит. Его использует `useCommonBreakpoints`.

Пороги сетки в SCSS другие: [styles.md](../styles.md).
