import React from 'react'
import { Eraser } from 'lucide-react'
import { EDITOR_TEXT_COLORS, colorToInputValue, normalizeEditorColor } from '../lib/editorColors.js'

export function EditorColorPalette({ editor }) {
  const activeColor = normalizeEditorColor(editor?.getAttributes('textStyle')?.color || '')

  function keepEditorSelection(event) {
    // Do not steal the ProseMirror selection when clicking the swatches. The
    // native color input (and its label) needs its default mousedown behaviour
    // to open the platform color picker.
    const target = event.target
    if (target instanceof Element && target.closest('label, input')) return
    event.preventDefault()
  }

  function applyColor(value) {
    if (!editor) return
    const color = normalizeEditorColor(value)
    if (color) editor.chain().focus().setColor(color).run()
    else editor.chain().focus().unsetColor().run()
  }

  return (
    <div className="colorPalette" role="group" aria-label="文字颜色" onMouseDown={keepEditorSelection}>
      {EDITOR_TEXT_COLORS.map(({ name, value }) => {
        const active = activeColor.toLowerCase() === value.toLowerCase()
        return (
          <button
            key={value}
            type="button"
            className={active ? 'colorSwatch active' : 'colorSwatch'}
            style={{ background: value }}
            title={name}
            aria-label={name}
            aria-pressed={active}
            onClick={() => applyColor(value)}
          />
        )
      })}
      <label className="colorCustom" title="自定义文字颜色">
        <span>自定义</span>
        <input
          type="color"
          value={colorToInputValue(activeColor)}
          onChange={(event) => applyColor(event.target.value)}
        />
      </label>
      <button
        type="button"
        className="colorClear"
        onClick={() => applyColor('')}
        disabled={!activeColor}
      >
        <Eraser size={14} /> 清除颜色
      </button>
    </div>
  )
}
