import jaconv from './vendor/jaconv.mjs'

// src/composables/useHieroglyphs.ts と同じ A–Z の対応表
const hieroglyphs = {
  A: '𓄿',
  B: '𓃀',
  C: '𓎡',
  D: '𓂧',
  E: '𓇋',
  F: '𓆑',
  G: '𓎼',
  H: '𓎛',
  I: '𓇋',
  J: '𓆓',
  K: '𓎡',
  L: '𓃭',
  M: '𓅓',
  N: '𓈖',
  O: '𓍯',
  P: '𓏤',
  Q: '𓏘',
  R: '𓂋',
  S: '𓋴',
  T: '𓏏',
  U: '𓅱',
  V: '𓆑',
  W: '𓅱',
  X: '𓎡𓋴',
  Y: '𓇋',
  Z: '𓊃',
}

export function convert(text) {
  const normalized = jaconv.normalize(text)
  const hiragana = jaconv.toHiragana(normalized)
  const hebon = jaconv.toHebon(hiragana).toUpperCase()
  const result = hebon.replace(/[A-Z]/g, letter => hieroglyphs[letter])
  return { hebon, result }
}
