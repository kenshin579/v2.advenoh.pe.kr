import { test, expect } from '@playwright/test'

// 애드센스의 동의 창과 두 블로그가 이 두 주소를 가리킨다
const pages = [
  { path: '/privacy/', lang: 'en', title: 'Privacy', other: '/ko/privacy/', sections: 8 },
  { path: '/ko/privacy/', lang: 'ko', title: '개인정보 처리 안내', other: '/privacy/', sections: 8 },
]

for (const { path, lang, title, other, sections } of pages) {
  test.describe(path, () => {
    test('제목과 내용이 그 언어로 나온다', async ({ page }) => {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
      await expect(page.locator(`div[lang="${lang}"]`)).toBeVisible()
      await expect(page.getByRole('heading', { level: 2 })).toHaveCount(sections)
      await expect(page.locator('#ads')).toContainText('AdSense')
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://advenoh.pe.kr${path}`)
    })

    test('다른 언어로 넘어간다', async ({ page }) => {
      await page.goto(path)
      await page.locator(`a[href="${other}"]`).click()
      await expect(page).toHaveURL(new RegExp(`${other}$`))
    })

    test('폰에서 옆으로 넘치지 않는다', async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 800 })
      await page.goto(path)
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(over).toBeLessThanOrEqual(0)
    })
  })
}

test('한국어 브라우저로 영어 안내를 열어도 그대로 보인다', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'ko-KR' })
  const page = await context.newPage()
  await page.goto('http://localhost:3000/privacy/')
  await page.waitForLoadState('networkidle')
  await expect(page).toHaveURL(/\/privacy\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Privacy')
  await context.close()
})

for (const [home, href] of [['/?', '/privacy/'], ['/ko/', '/ko/privacy/']] as const) {
  test(`${home} 맨 아래에 안내로 가는 링크가 있다`, async ({ page }) => {
    await page.goto(home)
    const link = page.locator(`footer a[href="${href}"]`)
    await expect(link).toBeVisible()
    await link.click()
    await expect(page).toHaveURL(new RegExp(`${href}$`))
  })
}
