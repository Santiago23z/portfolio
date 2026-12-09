import { expect, test } from '@playwright/test'

for (const lang of ['en', 'es'] as const) {
  test(`${lang} home and case study load in the right language`, async ({ page }) => {
    await page.goto(`/${lang}/`)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.goto(`/${lang}/work/ronda/`)
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
  })
}

test('language switch keeps the page', async ({ page }) => {
  await page.goto('/en/work/ronda/')
  await page.getByRole('link', { name: 'Español' }).click()
  await expect(page).toHaveURL(/\/es\/work\/ronda\/$/)
})

test('language switch from the home page ends in English', async ({ page }) => {
  await page.goto('/es/')
  await page.getByRole('link', { name: 'English' }).click()
  await expect(page).toHaveURL(/\/en\/$/)
})

test('filtering projects updates the live count and the grid', async ({ page }) => {
  await page.goto('/en/')
  const count = page.getByTestId('projects-count')

  await expect(async () => {
    await page.getByRole('button', { name: 'Blockchain', exact: true }).click()
    await expect(count).toHaveText('2 projects', { timeout: 500 })
  }).toPass({ timeout: 10_000 })
  await expect(page.getByRole('button', { name: /Deal Custody/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /Colombia Invierte/ })).toBeVisible()

  await page.getByRole('button', { name: 'All', exact: true }).click()
  await expect(count).toHaveText('7 projects')
})

test('opens and closes the project dialog with the keyboard', async ({ page }) => {
  await page.goto('/en/')
  const card = page.getByRole('button', { name: /TouchUp/ })
  const dialog = page.getByRole('dialog')

  await expect(async () => {
    await card.focus()
    await page.keyboard.press('Enter')
    await expect(dialog.getByRole('heading', { name: 'TouchUp' })).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 10_000 })

  await expect(dialog.getByRole('link', { name: 'Visit site' })).toHaveAttribute('href', 'https://landing.touchup.vip')

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(card).toBeFocused()
})

test('mobile menu opens from the header and navigates to a section', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile menu is only shown under 1024px')
  await page.goto('/en/')

  await expect(async () => {
    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(page.getByRole('dialog')).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 10_000 })

  await expect(page.getByRole('dialog').getByRole('link', { name: 'Experience' })).toBeVisible()
  await page.getByRole('dialog').getByRole('link', { name: 'Projects' }).click()
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(page).toHaveURL(/#projects$/)
})

test('clicking a header link scrolls the matching section into view', async ({ page, isMobile }) => {
  test.skip(isMobile === true, 'desktop header links only')
  await page.goto('/en/')
  await page.getByRole('link', { name: 'How I work' }).click()
  await expect(page.locator('#process')).toBeInViewport()
  await expect(page.getByRole('heading', { name: 'How I work' })).toBeVisible()
})

test('the sidebar is visible on desktop with the section links', async ({ page, isMobile }) => {
  test.skip(isMobile === true, 'sidebar is desktop only (>= 1024px)')
  await page.goto('/en/')
  const sidebar = page.getByRole('navigation', { name: 'Primary' })

  await expect(sidebar).toBeVisible()
  await expect(sidebar.getByRole('link', { name: 'Projects' })).toBeVisible()
  await expect(sidebar.getByRole('link', { name: 'Experience' })).toBeVisible()
  await expect(sidebar.getByRole('link', { name: 'How I work' })).toBeVisible()
  await expect(sidebar.getByRole('link', { name: 'Contact' })).toBeVisible()
})

test('clicking the sidebar Experience link scrolls that section into view', async ({ page, isMobile }) => {
  test.skip(isMobile === true, 'desktop sidebar only')
  await page.goto('/en/')
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Experience' }).click()
  await expect(page.locator('#experience')).toBeInViewport()
  await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible()
})

test('the sidebar is hidden on mobile and the hamburger menu is shown instead', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile layout only')
  await page.goto('/en/')

  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden()
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible()
})

test('never ships the forbidden project name or Guorks', async ({ page }) => {
  for (const lang of ['en', 'es'] as const) {
    await page.goto(`/${lang}/`)
    const html = await page.content()
    expect(html.toLowerCase()).not.toContain('feelfree')
    expect(html).not.toContain('Guorks')
  }
})

test('project dialog returns focus to the card on close and closes on backdrop click', async ({ page }) => {
  await page.goto('/en/')
  const card = page.getByRole('button', { name: /TouchUp/ })
  const dialog = page.getByRole('dialog')

  await expect(async () => {
    await card.click()
    await expect(dialog.getByRole('heading', { name: 'TouchUp' })).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 10_000 })

  await dialog.getByRole('button', { name: 'Close' }).click()
  await expect(dialog).toBeHidden()
  await expect(card).toBeFocused()

  await expect(async () => {
    await card.click()
    await expect(dialog.getByRole('heading', { name: 'TouchUp' })).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 10_000 })

  // Top-left corner is always outside the side panel (desktop) and the bottom
  // sheet (mobile), so it is a click on the dialog backdrop itself.
  await dialog.click({ position: { x: 5, y: 5 } })
  await expect(dialog).toBeHidden()
})

test('mobile menu traps focus and restores state on close', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile menu is only shown under 1024px')
  await page.goto('/en/')
  const openButton = page.getByRole('button', { name: 'Open menu' })
  const panel = page.getByRole('dialog')

  await expect(async () => {
    await openButton.click()
    await expect(panel).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 10_000 })

  for (let i = 0; i < 20; i++) {
    await page.keyboard.press('Tab')
    const insidePanel = await page.evaluate(() => {
      const active = document.activeElement
      const dialog = document.querySelector('[role="dialog"]')
      return !!dialog && !!active && dialog.contains(active)
    })
    expect(insidePanel).toBe(true)
  }

  await page.keyboard.press('Escape')
  await expect(panel).toBeHidden()
  await expect(openButton).toBeFocused()
  await expect(page.evaluate(() => document.body.style.overflow)).resolves.toBe('')
})

test('clicking a project row opens the detail panel', async ({ page }) => {
  await page.goto('/en/')
  const row = page.getByRole('button', { name: /Deal Custody/ })
  const dialog = page.getByRole('dialog')

  await expect(async () => {
    await row.click()
    await expect(dialog.getByRole('heading', { name: 'Deal Custody' })).toBeVisible({ timeout: 500 })
  }).toPass({ timeout: 10_000 })
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('content below the fold is visible immediately, with no animation to wait for', async ({ page }) => {
    await page.goto('/en/')
    const heading = page.getByRole('heading', { name: 'Projects', exact: true })
    await expect(heading).toHaveCSS('opacity', '1')
    const row = page.getByRole('button', { name: /Deal Custody/ })
    // The row itself always reports opacity 1; the Reveal wrapper around it is
    // what actually fades in, so that is what reduced motion must keep visible.
    await expect(row.locator('xpath=..')).toHaveCSS('opacity', '1')
  })

  test('infinite decorative animations are turned off', async ({ page, isMobile }) => {
    test.skip(isMobile === true, 'the pulsing badge is desktop-sidebar only')
    await page.goto('/en/')
    const badgeDot = page.getByTestId('availability-dot')
    await expect(badgeDot).toHaveCSS('animation-name', 'none')
  })
})

test('the CV link downloads the PDF for the current language', async ({ page }) => {
  for (const lang of ['en', 'es'] as const) {
    await page.goto(`/${lang}/`)
    const label = lang === 'es' ? 'Descargar CV' : 'Download CV'
    const link = page.getByRole('link', { name: label }).first()
    await expect(link).toHaveAttribute('href', `/cv/santiago-zapata-cv-${lang}.pdf`)
    await expect(link).toHaveAttribute('download', '')
  }
})

test.describe('theme toggle', () => {
  test('switches data-theme and persists the choice after reload', async ({ page }) => {
    await page.goto('/en/')
    const html = page.locator('html')
    const initial = await html.getAttribute('data-theme')
    const toggled = initial === 'dark' ? 'light' : 'dark'

    // Two toggle buttons exist (sidebar + mobile top bar); only one is ever
    // visible per viewport, CSS-hidden depending on the breakpoint.
    await page.locator('[data-testid="theme-toggle"]:visible').click()
    await expect(html).toHaveAttribute('data-theme', toggled)

    await page.reload()
    await expect(html).toHaveAttribute('data-theme', toggled)
  })

  test('starts in dark theme when the browser prefers dark and nothing is stored', async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: 'dark' })
    const page = await context.newPage()
    await page.goto('/en/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await context.close()
  })

  test('toggling the theme on the button visible at one viewport keeps the other in sync', async ({ page }) => {
    await page.goto('/en/')
    const html = page.locator('html')

    // Desktop width: the sidebar toggle is the one visible.
    await page.setViewportSize({ width: 1280, height: 900 })
    const initial = await html.getAttribute('data-theme')
    const toggled = initial === 'dark' ? 'light' : 'dark'
    await page.locator('[data-testid="theme-toggle"]:visible').click()
    await expect(html).toHaveAttribute('data-theme', toggled)

    // Narrow the viewport: the mobile top-bar toggle becomes the visible one.
    // It must already reflect the change made above, and clicking it must
    // flip the theme back (proving it is reading the real, current value).
    await page.setViewportSize({ width: 375, height: 800 })
    const mobileToggle = page.locator('[data-testid="theme-toggle"]:visible')
    const expectedLabel = toggled === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    await expect(mobileToggle).toHaveAccessibleName(expectedLabel)

    await mobileToggle.click()
    await expect(html).toHaveAttribute('data-theme', initial ?? 'light')
  })
})

test('direct navigation to a section anchor is not hidden behind the sidebar', async ({ page, isMobile }) => {
  test.skip(isMobile === true, 'desktop sidebar check')
  await page.goto('/en/#process')
  const sidebar = page.getByRole('navigation', { name: 'Primary' })
  const heading = page.getByRole('heading', { name: 'How I work' })

  await expect(heading).toBeInViewport()
  const sidebarBox = await sidebar.boundingBox()
  const headingBox = await heading.boundingBox()
  expect(sidebarBox).not.toBeNull()
  expect(headingBox).not.toBeNull()
  // The heading starts clear of the sidebar's right edge and is not flush
  // against the top of the viewport (scroll-padding-top leaves breathing room).
  expect(headingBox!.x).toBeGreaterThanOrEqual(sidebarBox!.x + sidebarBox!.width)
  expect(headingBox!.y).toBeGreaterThan(0)
})

test('background shapes are decorative and never block clicks', async ({ page }) => {
  await page.goto('/en/')
  const backdrop = page.getByTestId('backdrop')
  await expect(backdrop).toHaveAttribute('aria-hidden', 'true')
  await expect(backdrop).toHaveCSS('pointer-events', 'none')
  await expect(backdrop).toHaveCSS('z-index', '-1')
})

test('the floating preview appears next to the cursor on the first hover, not in the corner', async ({ page, isMobile }) => {
  test.skip(isMobile === true, 'the hover preview only runs on fine-pointer, hover-capable devices')
  await page.goto('/en/')
  const row = page.getByRole('button', { name: /TouchUp/ })
  // The row starts below the fold; boundingBox() reports viewport-relative
  // coordinates, so it must be scrolled into view first or the computed
  // center point would sit outside the visible page and never hover anything.
  await row.scrollIntoViewIfNeeded()
  const box = await row.boundingBox()
  if (!box) throw new Error('project row has no bounding box')
  const x = Math.round(box.x + box.width / 2)
  const y = Math.round(box.y + box.height / 2)

  await page.mouse.move(x, y)
  const preview = page.getByTestId('project-preview')

  await expect(async () => {
    const previewBox = await preview.boundingBox()
    expect(previewBox).not.toBeNull()
    // Positioned a small, fixed offset from the cursor (+24px) -- nowhere
    // near the top-left corner, and never dragging in from (0,0).
    expect(previewBox!.x).toBeGreaterThan(x)
    expect(previewBox!.x).toBeLessThan(x + 80)
    expect(previewBox!.y).toBeGreaterThan(y)
    expect(previewBox!.y).toBeLessThan(y + 80)
  }).toPass({ timeout: 2000 })
})

test.describe('no javascript', () => {
  test.use({ javaScriptEnabled: false })

  for (const lang of ['en', 'es'] as const) {
    test(`${lang}: headline, project rows and the experience counter's final value are all visible`, async ({ page }) => {
      await page.goto(`/${lang}/`)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await expect(page.getByRole('button', { name: /Deal Custody/ })).toBeVisible()
      await expect(page.getByRole('button', { name: /TouchUp/ })).toBeVisible()

      const finalCount = lang === 'es' ? '63.000' : '63,000'
      await expect(page.locator('body')).toContainText(finalCount)
    })
  }
})
