// Файл собирает scripts/generate-icon-sprite.mjs. Руками не править.

export const COMMON_ICON_FILE_NAMES = [
  'android',
  'apple',
  'arrow-90deg-right',
  'arrow-clockwise',
  'arrow-counterclockwise',
  'arrow-down',
  'arrow-left',
  'arrow-right',
  'arrow-through-heart',
  'arrow-up',
  'arrows-angle-contract',
  'asterisk',
  'audio-jack',
  'bell',
  'book',
  'bookmark',
  'bookmark-check',
  'bookmarks',
  'box-arrow-in-right',
  'box-arrow-left',
  'box-arrow-right',
  'box-arrow-up',
  'box-arrow-up-right',
  'bricks',
  'cable',
  'calendar',
  'camera',
  'cart',
  'chat-left',
  'check',
  'check-circle',
  'chevron-double-left',
  'chevron-double-right',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'chevron-up',
  'clipboard',
  'clock',
  'coin',
  'columns-gap',
  'copy',
  'credit-card',
  'cross',
  'cross-large',
  'cup-hot',
  'database',
  'download',
  'emoji-smile-upside-down',
  'exclamation-circle',
  'exclamation-triangle',
  'eye',
  'eye-slash',
  'file-earmark',
  'file-plus',
  'floppy',
  'folder',
  'fullscreen',
  'fullscreen-exit',
  'funnel',
  'gear',
  'geo',
  'geo-alt',
  'globe',
  'grid',
  'grid-3x2',
  'hand-index',
  'heart',
  'house',
  'image',
  'info-circle',
  'instagram',
  'journal-text',
  'letter',
  'link-45deg',
  'list',
  'lock',
  'minus',
  'minus-circle',
  'move',
  'paperclip',
  'pause-fill',
  'pen',
  'pencil-square',
  'person',
  'person-circle',
  'person-plus',
  'play-fill',
  'plus',
  'plus-circle',
  'plus-circle-fill',
  'question-circle',
  'rotate-ccw',
  'rotate-cw',
  'scissors',
  'search',
  'send',
  'share',
  'sliders',
  'sort-down',
  'sort-up',
  'star',
  'star-fill',
  'stop-fill',
  'telegram',
  'telephone',
  'three-dots',
  'three-dots-vertical',
  'trash',
  'unlock',
  'upload',
  'vk',
  'volume-mute-fill',
  'volume-up-fill',
  'windows',
  'x-circle',
  'zoom-in',
  'zoom-out',
] as const;

export const COMMON_ICON_ALIASES = {
  'x': 'cross',
  'x-lg': 'cross-large',
  'envelope': 'letter',
  'pencil': 'pen',
} as const;

export const COMMON_ICON_NAMES = [
  'android',
  'apple',
  'arrow-90deg-right',
  'arrow-clockwise',
  'arrow-counterclockwise',
  'arrow-down',
  'arrow-left',
  'arrow-right',
  'arrow-through-heart',
  'arrow-up',
  'arrows-angle-contract',
  'asterisk',
  'audio-jack',
  'bell',
  'book',
  'bookmark',
  'bookmark-check',
  'bookmarks',
  'box-arrow-in-right',
  'box-arrow-left',
  'box-arrow-right',
  'box-arrow-up',
  'box-arrow-up-right',
  'bricks',
  'cable',
  'calendar',
  'camera',
  'cart',
  'chat-left',
  'check',
  'check-circle',
  'chevron-double-left',
  'chevron-double-right',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'chevron-up',
  'clipboard',
  'clock',
  'coin',
  'columns-gap',
  'copy',
  'credit-card',
  'cross',
  'cross-large',
  'cup-hot',
  'database',
  'download',
  'emoji-smile-upside-down',
  'envelope',
  'exclamation-circle',
  'exclamation-triangle',
  'eye',
  'eye-slash',
  'file-earmark',
  'file-plus',
  'floppy',
  'folder',
  'fullscreen',
  'fullscreen-exit',
  'funnel',
  'gear',
  'geo',
  'geo-alt',
  'globe',
  'grid',
  'grid-3x2',
  'hand-index',
  'heart',
  'house',
  'image',
  'info-circle',
  'instagram',
  'journal-text',
  'letter',
  'link-45deg',
  'list',
  'lock',
  'minus',
  'minus-circle',
  'move',
  'paperclip',
  'pause-fill',
  'pen',
  'pencil',
  'pencil-square',
  'person',
  'person-circle',
  'person-plus',
  'play-fill',
  'plus',
  'plus-circle',
  'plus-circle-fill',
  'question-circle',
  'rotate-ccw',
  'rotate-cw',
  'scissors',
  'search',
  'send',
  'share',
  'sliders',
  'sort-down',
  'sort-up',
  'star',
  'star-fill',
  'stop-fill',
  'telegram',
  'telephone',
  'three-dots',
  'three-dots-vertical',
  'trash',
  'unlock',
  'upload',
  'vk',
  'volume-mute-fill',
  'volume-up-fill',
  'windows',
  'x',
  'x-circle',
  'x-lg',
  'zoom-in',
  'zoom-out',
] as const;

export type CommonIconFileName =
  | 'android'
  | 'apple'
  | 'arrow-90deg-right'
  | 'arrow-clockwise'
  | 'arrow-counterclockwise'
  | 'arrow-down'
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-through-heart'
  | 'arrow-up'
  | 'arrows-angle-contract'
  | 'asterisk'
  | 'audio-jack'
  | 'bell'
  | 'book'
  | 'bookmark'
  | 'bookmark-check'
  | 'bookmarks'
  | 'box-arrow-in-right'
  | 'box-arrow-left'
  | 'box-arrow-right'
  | 'box-arrow-up'
  | 'box-arrow-up-right'
  | 'bricks'
  | 'cable'
  | 'calendar'
  | 'camera'
  | 'cart'
  | 'chat-left'
  | 'check'
  | 'check-circle'
  | 'chevron-double-left'
  | 'chevron-double-right'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevron-up'
  | 'clipboard'
  | 'clock'
  | 'coin'
  | 'columns-gap'
  | 'copy'
  | 'credit-card'
  | 'cross'
  | 'cross-large'
  | 'cup-hot'
  | 'database'
  | 'download'
  | 'emoji-smile-upside-down'
  | 'exclamation-circle'
  | 'exclamation-triangle'
  | 'eye'
  | 'eye-slash'
  | 'file-earmark'
  | 'file-plus'
  | 'floppy'
  | 'folder'
  | 'fullscreen'
  | 'fullscreen-exit'
  | 'funnel'
  | 'gear'
  | 'geo'
  | 'geo-alt'
  | 'globe'
  | 'grid'
  | 'grid-3x2'
  | 'hand-index'
  | 'heart'
  | 'house'
  | 'image'
  | 'info-circle'
  | 'instagram'
  | 'journal-text'
  | 'letter'
  | 'link-45deg'
  | 'list'
  | 'lock'
  | 'minus'
  | 'minus-circle'
  | 'move'
  | 'paperclip'
  | 'pause-fill'
  | 'pen'
  | 'pencil-square'
  | 'person'
  | 'person-circle'
  | 'person-plus'
  | 'play-fill'
  | 'plus'
  | 'plus-circle'
  | 'plus-circle-fill'
  | 'question-circle'
  | 'rotate-ccw'
  | 'rotate-cw'
  | 'scissors'
  | 'search'
  | 'send'
  | 'share'
  | 'sliders'
  | 'sort-down'
  | 'sort-up'
  | 'star'
  | 'star-fill'
  | 'stop-fill'
  | 'telegram'
  | 'telephone'
  | 'three-dots'
  | 'three-dots-vertical'
  | 'trash'
  | 'unlock'
  | 'upload'
  | 'vk'
  | 'volume-mute-fill'
  | 'volume-up-fill'
  | 'windows'
  | 'x-circle'
  | 'zoom-in'
  | 'zoom-out';

export type CommonIconAliasName = keyof typeof COMMON_ICON_ALIASES;

export type CommonIconName =
  | 'android'
  | 'apple'
  | 'arrow-90deg-right'
  | 'arrow-clockwise'
  | 'arrow-counterclockwise'
  | 'arrow-down'
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-through-heart'
  | 'arrow-up'
  | 'arrows-angle-contract'
  | 'asterisk'
  | 'audio-jack'
  | 'bell'
  | 'book'
  | 'bookmark'
  | 'bookmark-check'
  | 'bookmarks'
  | 'box-arrow-in-right'
  | 'box-arrow-left'
  | 'box-arrow-right'
  | 'box-arrow-up'
  | 'box-arrow-up-right'
  | 'bricks'
  | 'cable'
  | 'calendar'
  | 'camera'
  | 'cart'
  | 'chat-left'
  | 'check'
  | 'check-circle'
  | 'chevron-double-left'
  | 'chevron-double-right'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevron-up'
  | 'clipboard'
  | 'clock'
  | 'coin'
  | 'columns-gap'
  | 'copy'
  | 'credit-card'
  | 'cross'
  | 'cross-large'
  | 'cup-hot'
  | 'database'
  | 'download'
  | 'emoji-smile-upside-down'
  | 'envelope'
  | 'exclamation-circle'
  | 'exclamation-triangle'
  | 'eye'
  | 'eye-slash'
  | 'file-earmark'
  | 'file-plus'
  | 'floppy'
  | 'folder'
  | 'fullscreen'
  | 'fullscreen-exit'
  | 'funnel'
  | 'gear'
  | 'geo'
  | 'geo-alt'
  | 'globe'
  | 'grid'
  | 'grid-3x2'
  | 'hand-index'
  | 'heart'
  | 'house'
  | 'image'
  | 'info-circle'
  | 'instagram'
  | 'journal-text'
  | 'letter'
  | 'link-45deg'
  | 'list'
  | 'lock'
  | 'minus'
  | 'minus-circle'
  | 'move'
  | 'paperclip'
  | 'pause-fill'
  | 'pen'
  | 'pencil'
  | 'pencil-square'
  | 'person'
  | 'person-circle'
  | 'person-plus'
  | 'play-fill'
  | 'plus'
  | 'plus-circle'
  | 'plus-circle-fill'
  | 'question-circle'
  | 'rotate-ccw'
  | 'rotate-cw'
  | 'scissors'
  | 'search'
  | 'send'
  | 'share'
  | 'sliders'
  | 'sort-down'
  | 'sort-up'
  | 'star'
  | 'star-fill'
  | 'stop-fill'
  | 'telegram'
  | 'telephone'
  | 'three-dots'
  | 'three-dots-vertical'
  | 'trash'
  | 'unlock'
  | 'upload'
  | 'vk'
  | 'volume-mute-fill'
  | 'volume-up-fill'
  | 'windows'
  | 'x'
  | 'x-circle'
  | 'x-lg'
  | 'zoom-in'
  | 'zoom-out';
