import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

const cases: { input: string; result: string; hebon: string }[] = JSON.parse(
  readFileSync(new URL('./conversion-cases.json', import.meta.url), 'utf8'),
)

test('更新前と同じ変換結果・詳細を表示する', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/')
  await expect(page.locator('input')).toBeFocused()
  await expect(page.locator('#js_result')).toHaveJSProperty('textContent', cases[0].result)
  await page.getByRole('button', { name: '変換の詳細を見る' }).click()
  for (const { input, result, hebon } of cases) {
    await page.locator('input').fill(input)
    await expect(page.locator('#js_result')).toHaveJSProperty('textContent', result)
    await expect(page.locator('dd').nth(0)).toHaveJSProperty('textContent', input)
    await expect(page.locator('dd').nth(1)).toHaveJSProperty('textContent', hebon)
  }
  await page.getByRole('button', { name: '変換の詳細を見る' }).click()
  await expect(page.locator('dd').nth(1)).toBeHidden()
  expect(errors).toEqual([])
})

test('変換結果をコピー・クリアできる', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await expect(page.locator('input')).toBeFocused()
  await page.locator('input').fill(cases[2].input)
  await expect(page.locator('#js_result')).toHaveText(cases[2].result)
  await page.getByRole('button', { name: 'コピー' }).click()
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(cases[2].result)
  await page.getByRole('button', { name: 'クリア' }).click()
  await expect(page.locator('input')).toHaveValue('')
  await expect(page.locator('#js_result')).toBeEmpty()
})

test('スマートフォン幅で入力・変換できる', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('input')).toBeFocused()
  await page.locator('input').fill(cases[4].input)
  await expect(page.locator('#js_result')).toHaveText(cases[4].result)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('全ページへ移動・直接アクセスでき、対応表の26文字が変換結果と一致する', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/')
  for (const [path, name] of [['/table/', '対応表'], ['/notes/', '注意事項'], ['/story/', 'あらすじ'], ['/', 'ヒエログリファー']]) {
    await page.locator('footer').getByRole('link', { name, exact: true }).click()
    await expect(page).toHaveURL(url => url.pathname === path)
    await expect(page.getByRole('heading', { name, exact: true })).toBeVisible()
    expect((await page.reload())?.status()).toBe(200)
  }
  expect(errors).toEqual([])

  await page.goto('/table/')
  const rows = await page.locator('tbody tr').evaluateAll(rows =>
    rows.map(row => Array.from(row.children, cell => cell.textContent)),
  )
  expect(rows).toHaveLength(26)
  expect(rows.map(([letter]) => letter).join('')).toBe(cases[1].hebon)
  expect(rows.map(([, glyph]) => glyph).join('')).toBe(cases[1].result)
  const modulePath = '/js/convert.js'
  const mismatches = await page.evaluate(async ({ rows, modulePath }) => {
    const { convert } = await import(modulePath)
    return rows.filter(([letter, glyph]) => convert(letter).result !== glyph)
  }, { rows, modulePath })
  expect(mismatches).toEqual([])
})

test.describe('JavaScript 無効時', () => {
  test.use({ javaScriptEnabled: false })

  test('補助ページを閲覧でき、404 からトップに戻れる', async ({ page }) => {
    expect((await page.goto('/table'))?.status()).toBe(200)
    await expect(page.locator('tbody tr')).toHaveCount(26)
    await page.locator('footer').getByRole('link', { name: '注意事項' }).click()
    await expect(page.locator('.notes li')).toHaveCount(5)
    await page.locator('footer').getByRole('link', { name: 'あらすじ' }).click()
    await expect(page.getByText('めでたしめでたし', { exact: true })).toBeVisible()

    expect((await page.goto('/not-found/nested'))?.status()).toBe(404)
    await expect(page.getByRole('heading', { name: 'ERROR' })).toBeVisible()
    await page.getByRole('link', { name: '戻りなはれ' }).click()
    await expect(page.getByRole('heading', { name: 'ヒエログリファー' })).toBeVisible()
  })
})
