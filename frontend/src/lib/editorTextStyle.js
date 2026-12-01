import { Extension, Mark, mergeAttributes } from '@tiptap/core'
import { normalizeEditorColor } from './editorColors.js'

/**
 * Minimal inline text style mark, mirroring `@tiptap/extension-text-style`.
 * It is kept local so the editor does not depend on another package.
 */
export const TextStyle = Mark.create({
  name: 'textStyle',
  priority: 101,
  parseHTML() {
    return [
      {
        tag: 'span',
        getAttrs: (element) => (element.hasAttribute('style') ? {} : false),
      },
    ]
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes), 0]
  },
})

/**
 * Adds a `color` attribute to the text style mark and the `setColor` /
 * `unsetColor` commands used by the toolbar, following the TipTap color
 * extension API.
 */
export const TextColor = Extension.create({
  name: 'textColor',
  addOptions() {
    return { types: ['textStyle'] }
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          color: {
            default: null,
            parseHTML: (element) => normalizeEditorColor(element.style.color),
            renderHTML: (attributes) => {
              const color = normalizeEditorColor(attributes.color)
              return color ? { style: `color: ${color}` } : {}
            },
          },
        },
      },
    ]
  },
  addCommands() {
    return {
      setColor: (color) => ({ chain }) => {
        const value = normalizeEditorColor(color)
        if (!value) return false
        return chain().setMark('textStyle', { color: value }).run()
      },
      unsetColor: () => ({ chain }) => chain().unsetMark('textStyle').run(),
    }
  },
})
