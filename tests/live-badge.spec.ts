import { test, expect, type Page } from '@playwright/test'

/** 운영 중 표시가 붙은 카드의 slug 목록 */
async function liveSlugs(page: Page, path: string, label: string) {
  await page.goto(path)
  const cards = page.locator('[data-project-card]')
  await expect(cards.first()).toBeVisible()
  return cards
    .filter({ has: page.getByTitle(label, { exact: true }) })
    .evaluateAll(els => els.map(el => el.getAttribute('data-project-card')))
}

test('운영 중 표시는 두 언어에서 같은 카드에 붙는다', async ({ page }) => {
  const en = await liveSlugs(page, '/', 'live')
  const ko = await liveSlugs(page, '/ko/', '운영 중')
  expect(en).toContain('inspire-me') // 대표 카드
  expect(en).toContain('moneyflow') // 일반 카드
  expect(ko).toEqual(en)
})

test('운영 중이 아닌 프로젝트에는 상태 표시가 붙지 않는다', async ({ page }) => {
  await page.goto('/ko/')
  const card = page.locator('[data-project-card="goviz"]')
  await expect(card).toBeVisible()
  await expect(card.getByTitle('오픈소스', { exact: true })).toHaveCount(0)
})
