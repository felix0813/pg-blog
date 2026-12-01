const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i
const FUNCTIONAL_COLOR = /^(?:rgb|rgba|hsl|hsla)\(\s*[0-9.,%\s/+-]+\)$/i
const NAMED_COLOR = /^[a-z]{3,20}$/i

export const EDITOR_TEXT_COLORS = [
  { name: '红色', value: '#e03131' },
  { name: '橙色', value: '#f76707' },
  { name: '黄色', value: '#f08c00' },
  { name: '绿色', value: '#2f9e44' },
  { name: '青色', value: '#0c8599' },
  { name: '蓝色', value: '#1971c2' },
  { name: '紫色', value: '#6741d9' },
  { name: '粉色', value: '#c2255c' },
]

export const DEFAULT_CUSTOM_COLOR = '#e03131'

/**
 * TipTap keeps the color mark value as a plain string. Only pass values that
 * can be a CSS color and cannot break out of the `style` attribute.
 */
export function normalizeEditorColor(value) {
  if (typeof value !== 'string') return ''
  const color = value.trim()
  if (!color) return ''
  if (!HEX_COLOR.test(color) && !FUNCTIONAL_COLOR.test(color) && !NAMED_COLOR.test(color)) {
    return ''
  }
  return color
}

function clampChannel(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return 0
  return Math.max(0, Math.min(255, Math.round(number)))
}

/** `<input type="color">` only accepts `#rrggbb`. */
export function colorToInputValue(value) {
  const color = normalizeEditorColor(value)
  if (!color) return DEFAULT_CUSTOM_COLOR
  if (HEX_COLOR.test(color)) {
    const hex = color.slice(1).toLowerCase()
    if (hex.length === 3 || hex.length === 4) {
      return '#' + hex.slice(0, 3).split('').map((char) => char + char).join('')
    }
    return '#' + hex.slice(0, 6)
  }
  const match = color.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/)
  if (match) {
    return '#' + match.slice(1).map((channel) => clampChannel(channel).toString(16).padStart(2, '0')).join('')
  }
  return DEFAULT_CUSTOM_COLOR
}
