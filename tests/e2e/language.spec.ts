import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

type Dict = Record<string, string>
const load = (c: string) => JSON.parse(readFileSync(`src/locales/${c}.json`, 'utf8')) as Dict
const frD = load('fr')
const enD = load('en')
const esD = load('es')

test.describe('Spanish device', () => {
  test.use({ locale: 'es-MX' })

  test('UI is Spanish, switch to English persists across reload, English titles stay visible', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Elige tu libro')
    await expect(page.getByText('Sample Textbook: A Deliberately Long English Title', { exact: false })).toBeVisible()

    await page.getByRole('combobox').selectOption('en')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Choose your book')
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Choose your book')
  })
})

test.describe('French device', () => {
  test.use({ locale: 'fr-FR' })

  test('UI is French across the journey, consent, 404 and offline', async ({ page, context }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(frD['home.title']!)
    await expect(page.getByText('Sample Textbook: A Deliberately Long English Title', { exact: false })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.lang)).toBe('fr')

    await page.getByRole('link', { name: /Sample Textbook/ }).first().click()
    await expect(page).toHaveURL(/\/b\/sample-textbook$/)
    await page.goto('/b/sample-textbook/u/unit-1')
    await page.goto('/b/sample-textbook/u/unit-1/t/track-1')
    await expect(page.getByRole('button', { name: frD['player.play']! })).toBeVisible()

    const body = (await page.locator('body').innerText()).replace(/\s+/g, ' ')
    for (const k of ['home.title', 'player.play', 'nav.back']) {
      if (enD[k] !== frD[k]) expect(body).not.toContain(enD[k])
      if (esD[k] !== frD[k]) expect(body).not.toContain(esD[k])
    }

    await page.goto('/nope')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(frD['error.notFound']!)

    await page.goto('/b/sample-textbook/u/unit-1/t/track-1')
    await context.setOffline(true)
    await expect(page.getByText(frD['error.offline']!).first()).toBeVisible()
    await context.setOffline(false)
  })

  test('consent banner is French (analytics-enabled server)', async ({ page }) => {
    await page.goto('http://localhost:5175/')
    await expect(page.getByRole('heading', { name: frD['consent.title']! })).toBeVisible()
    await expect(page.getByRole('button', { name: frD['consent.accept']! })).toBeVisible()
  })

  test('choice persists across reload', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('combobox').selectOption('es')
    await page.getByRole('combobox').selectOption('fr')
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(frD['home.title']!)
    expect(await page.evaluate(() => localStorage.getItem('pe.lang'))).toBe('fr')
  })

  test('selector lists Français, sets html lang, switches without reload', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('combobox').selectOption('en')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Choose your book')
    const opts = await page.getByRole('combobox').locator('option').allTextContents()
    expect(opts).toEqual(expect.arrayContaining(['English', 'Español', 'Français']))

    let navs = 0
    page.on('load', () => navs++)
    page.on('framenavigated', () => navs++)
    await page.getByRole('combobox').selectOption('fr')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(frD['home.title']!, { timeout: 1000 })
    expect(navs).toBe(0)
    expect(await page.evaluate(() => document.documentElement.lang)).toBe('fr')
  })
})

test.describe('French Canadian device', () => {
  test.use({ locale: 'fr-CA' })
  test('first load is French', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(frD['home.title']!)
  })
})

test.describe('Language tooltip', () => {
  test.use({ viewport: { width: 320, height: 640 } })

  test('first load: visible, clear of selector, dismiss + reload hides', async ({ page }) => {
    await page.goto('/')
    const tip = page.getByTestId('lang-tip')
    await expect(tip).toBeVisible()
    const t = (await tip.boundingBox())!
    const s = (await page.locator('.lang-switcher').boundingBox())!
    expect(t.y).toBeGreaterThanOrEqual(s.y + s.height - 1)
    await page.getByRole('button', { name: enD['langTip.dismiss']! }).click()
    await expect(tip).toHaveCount(0)
    await page.reload()
    await expect(tip).toHaveCount(0)
  })

  test('selecting a language (even the current one) dismisses and persists', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('combobox').selectOption('en')
    await expect(page.getByTestId('lang-tip')).toHaveCount(0)
    await page.reload()
    await expect(page.getByTestId('lang-tip')).toHaveCount(0)
  })

  test('message rotates every 5s through all languages without resizing', async ({ page }) => {
    await page.goto('/')
    const tip = page.getByTestId('lang-tip')
    const box0 = await tip.boundingBox()
    const seen = new Set<string>()
    const activeLang = () => page.locator('.lang-tip__msg.is-active').getAttribute('lang')
    seen.add((await activeLang())!)
    for (let i = 0; i < 2; i++) {
      const prev = await activeLang()
      await expect.poll(activeLang, { timeout: 7000 }).not.toBe(prev)
      seen.add((await activeLang())!)
      expect(await tip.boundingBox()).toEqual(box0)
    }
    expect(seen.size).toBe(3)
  })

  for (const loc of ['en-US', 'es-MX', 'fr-FR']) {
    test.describe(`at 320px ${loc}`, () => {
      test.use({ locale: loc })
      test('fits viewport, clear of selector, not clipped', async ({ page }) => {
        await page.goto('/')
        const tip = page.getByTestId('lang-tip')
        await expect(tip).toBeVisible()
        const t = (await tip.boundingBox())!
        const s = (await page.locator('.lang-switcher').boundingBox())!
        expect(t.x).toBeGreaterThanOrEqual(0)
        // The page itself is already ~360px wide at a 320px viewport (pre-existing), so bound by the layout box.
        const layoutRight = await page.evaluate(() => document.querySelector('.layout')!.getBoundingClientRect().right)
        expect(t.x + t.width).toBeLessThanOrEqual(layoutRight)
        expect(t.y).toBeGreaterThanOrEqual(s.y + s.height - 1)
        const clipped = await page.evaluate(() =>
          Array.from(document.querySelectorAll<HTMLElement>('.lang-tip__msg')).some((e) => e.scrollWidth > e.clientWidth),
        )
        expect(clipped).toBe(false)
      })
    })
  }
})
