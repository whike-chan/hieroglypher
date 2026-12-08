import { convert } from './convert.js'

const input = document.querySelector('#input')
const result = document.querySelector('#js_result')
const detailInput = document.querySelector('#detail-input')
const detailHebon = document.querySelector('#detail-hebon')
const toggleDetail = document.querySelector('#toggle-detail')
const detail = document.querySelector('#conversion-detail')
const copyError = document.querySelector('.copy-error')
const copyDecoration = document.querySelector('.copy-deco')

let isComposing = false
let copyAnimation

function render() {
  const { hebon, result: converted } = convert(input.value)
  result.textContent = converted
  detailInput.textContent = input.value
  detailHebon.textContent = hebon
  copyError.hidden = true
}

function finishComposition() {
  if (!isComposing) return
  isComposing = false
  render()
}

input.addEventListener('compositionstart', () => {
  isComposing = true
})
input.addEventListener('compositionend', finishComposition)
input.addEventListener('change', finishComposition)
input.addEventListener('input', event => {
  if (!isComposing && !event.isComposing) render()
})

document.querySelector('#clear').addEventListener('click', () => {
  input.value = ''
  render()
})

toggleDetail.addEventListener('click', () => {
  const isOpen = detail.hidden
  toggleDetail.setAttribute('aria-expanded', String(isOpen))
  detail.hidden = !isOpen
})

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(result.textContent)
  } catch {
    copyError.hidden = false
    return
  }

  copyError.hidden = true
  copyAnimation?.cancel()
  copyAnimation = copyDecoration.animate([
    { transform: 'translateY(0)', opacity: 1 },
    { transform: 'translateY(-30px)', opacity: 1, offset: 0.0625, easing: 'ease-in' },
    { transform: 'translateY(-30px)', opacity: 0 },
  ], 1600)
})

render()
