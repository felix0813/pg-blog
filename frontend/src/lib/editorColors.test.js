import test from 'node:test'
import assert from 'node:assert/strict'
import { colorToInputValue, normalizeEditorColor } from './editorColors.js'

test('normalizeEditorColor keeps safe CSS colors', () => {
  for (const value of [
    '#e03131',
    '#fff',
    '#e03131ff',
    'rgb(224, 49, 49)',
    'rgba(224, 49, 49, 0.8)',
    'hsl(0 100% 50%)',
    'red',
  ]) {
    assert.equal(normalizeEditorColor(value), value)
  }
})

test('normalizeEditorColor rejects values that could escape the style attribute', () => {
  for (const value of [
    'red; background: url(x)',
    'expression(alert(1))',
    'url(javascript:alert(1))',
    'var(--x)',
    '',
    null,
    undefined,
  ]) {
    assert.equal(normalizeEditorColor(value), '')
  }
})

test('colorToInputValue converts editor colors to #rrggbb', () => {
  assert.equal(colorToInputValue('#e03131'), '#e03131')
  assert.equal(colorToInputValue('#F0C'), '#ff00cc')
  assert.equal(colorToInputValue('rgb(224, 49, 49)'), '#e03131')
  assert.equal(colorToInputValue('red'), '#e03131')
  assert.equal(colorToInputValue(''), '#e03131')
})
