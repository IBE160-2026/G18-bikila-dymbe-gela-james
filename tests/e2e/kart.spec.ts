import { expect, test } from '@playwright/test'
import { zoomStep } from './kartZoom'

// Story 1.7 smoke test: map -> place page -> back, on the committed demo data.

test.beforeEach(async ({ context }) => {
  // Never fetch map tiles (or anything else) from the network; only the local preview server answers.
  await context.route('**/*', (route) => {
    const { hostname } = new URL(route.request().url())
    return hostname === 'localhost' ? route.continue() : route.abort()
  })
})

const markers = 'path.kart-markor'
const hemsedal = 'path[data-sted-id="hemsedal-skisenter"]'

test('the map shows every demo place and a marker opens its place page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Demodata – ikke ekte prognoser')).toBeVisible()
  await expect(page.locator(markers)).toHaveCount(24)

  // Markers start small at country level and grow when the user zooms in (Story 1.7b).
  // The largest marker on screen: zooming moves single places (Hemsedal too) out of view.
  const width = () =>
    page.locator(markers).evaluateAll((paths) => Math.max(...paths.map((p) => p.getBoundingClientRect().width)))
  const before = await width()
  // The first fit can be below zoom 5, where markers are still at their minimum, so zoom in twice. Each step
  // waits for Leaflet's animation, which would otherwise swallow the second click (Story 3.1 made this visible).
  await zoomStep(page, 'Zoom in')
  await zoomStep(page, 'Zoom in')
  await expect.poll(width).toBeGreaterThan(before + 2)
  const zoomedIn = await width()
  await zoomStep(page, 'Zoom out')
  await zoomStep(page, 'Zoom out')
  await expect.poll(width).toBeLessThan(zoomedIn - 2)

  // The score is never colour alone: the tooltip has the number and the label (demo score 7).
  await page.locator(hemsedal).hover()
  await expect(page.locator('.leaflet-tooltip')).toHaveText('Hemsedal skisenter · 7 · Lite')

  // Trondheim has incomplete data: a hollow marker with a dashed border, never a score of 0.
  await expect(page.locator('path[data-sted-id="trondheim"]')).toHaveAttribute('stroke-dasharray', '4 3')

  await page.locator(hemsedal).click()
  await expect(page).toHaveURL(/\/sted\/hemsedal-skisenter$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hemsedal skisenter')

  // The browser's Back button returns to the map.
  await page.goBack()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator(markers)).toHaveCount(24)

  // So does the in-app link on the place page.
  await page.locator(hemsedal).click()
  await expect(page).toHaveURL(/\/sted\/hemsedal-skisenter$/)
  await page.getByRole('link', { name: 'Tilbake', exact: true }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator(markers)).toHaveCount(24)
})

test('a link to an unknown place says so and links to the map', async ({ page }) => {
  await page.goto('/sted/finnes-ikke')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fant ikke stedet')
  await expect(page.getByRole('link', { name: 'Gå til kartet' })).toBeVisible()
})

// Review 2026-11-18: the front page says how fresh the data is and explains the map colours.
test('the map has a legend above it and the front page says when the data was updated', async ({ page }) => {
  await page.goto('/')
  // The demo file is generated 2026-10-07T20:30:29Z, which is 22:30 in Norway, the same day as the demo clock.
  await expect(page.getByText('Oppdatert kl. 22:30', { exact: true })).toBeVisible()
  const legend = page.getByRole('list', { name: 'Fargeforklaring' })
  await expect(legend.getByRole('listitem')).toHaveText(['70–100 Svært godt', '45–69 Godt', '20–44 Middels', '0–19 Lite', 'Ufullstendige data'])
  // A strip above the map, never on top of it: its bottom edge is at or above the map's top edge.
  const legendBox = await legend.boundingBox()
  const mapBox = await page.locator('.kart').boundingBox()
  if (!legendBox || !mapBox) throw new Error('The legend and the map must both be rendered')
  expect(legendBox.y + legendBox.height).toBeLessThanOrEqual(mapBox.y)
  // The list view has no map, so it has no legend.
  await page.getByRole('link', { name: 'Liste', exact: true }).click()
  await expect(page.getByRole('list', { name: 'Fargeforklaring' })).toHaveCount(0)
})

// Review 2026-11-18: on a phone the legend is still shown, above the map and clear of the closed bottom sheet.
test('at 375 px the legend is visible above the map and not under the bottom sheet', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const legend = page.getByRole('list', { name: 'Fargeforklaring' })
  await expect(legend).toBeVisible()
  const legendBox = await legend.boundingBox()
  const mapBox = await page.locator('.kart').boundingBox()
  const sheetBox = await page.locator('.filter').boundingBox()
  if (!legendBox || !mapBox || !sheetBox) throw new Error('The legend, the map and the sheet must all be rendered')
  expect(legendBox.y + legendBox.height).toBeLessThanOrEqual(mapBox.y)
  expect(legendBox.y + legendBox.height).toBeLessThanOrEqual(sheetBox.y)
})

// Change proposal 2026-11-20 (solution 1): on a small phone the map comes straight after the legend, and
// «Best akkurat nå» under it, so the map is seen above the bottom sheet without scrolling. The map is lower
// there, so the row under it can still be reached by swiping the page.
test('at 375 × 667 the map starts right under the legend, before «Best akkurat nå»', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('/')
  const legend = page.getByRole('list', { name: 'Fargeforklaring' })
  const rad = page.getByRole('region', { name: 'Best akkurat nå' })
  await expect(legend).toBeVisible()
  await expect(rad).toBeAttached()
  const legendBox = await legend.boundingBox()
  const mapBox = await page.locator('.kart').boundingBox()
  const radBox = await rad.boundingBox()
  const sheetBox = await page.locator('.filter').boundingBox()
  if (!legendBox || !mapBox || !radBox || !sheetBox) throw new Error('The legend, the map, the row and the sheet must all be rendered')
  // Nothing between the legend and the map but the legend's own small margin.
  expect(mapBox.y - (legendBox.y + legendBox.height)).toBeLessThan(16)
  expect(radBox.y).toBeGreaterThanOrEqual(mapBox.y + mapBox.height)
  // Well over the 59 px measured on the published site before the change are seen above the closed sheet (291 px
  // there after it). This demo build also shows the demo banner, and CI's Ubuntu fonts wrap the legend wider (182 px
  // on CI 2026-11-20), so the bound leaves room for both.
  expect(sheetBox.y - mapBox.y).toBeGreaterThan(150)
  // The closed sheet stays at the bottom of the screen.
  expect(Math.abs(sheetBox.y + sheetBox.height - 667)).toBeLessThan(3)
  // Leaflet swallows swipes on the map, so the map and the sheet together leave a strip of page to swipe on.
  expect(mapBox.height + sheetBox.height).toBeLessThan(667)
  const [scrollWidth, clientWidth] = await page.locator('html').evaluate((el) => [el.scrollWidth, el.clientWidth])
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth)
})

// Review 2026-12-06: Leaflet's attribution sits in the bottom right corner of the map, where the closed sheet hid
// it on a phone. Kartverket's licence (CC BY 4.0) asks for it to be seen, so below 768px it is in the top right.
for (const { width, height } of [{ width: 375, height: 667 }, { width: 390, height: 844 }]) {
  test(`at ${width} × ${height} the map attribution is seen above the closed sheet, without scrolling`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    const attribution = page.locator('.kart .leaflet-control-attribution')
    await expect(attribution).toBeVisible()
    await expect(attribution).toContainText('Kartverket')
    await expect(attribution).toContainText('Leaflet')
    const box = await attribution.boundingBox()
    const mapBox = await page.locator('.kart').boundingBox()
    const sheetBox = await page.locator('.filter').boundingBox()
    if (!box || !mapBox || !sheetBox) throw new Error('The attribution, the map and the sheet must all be rendered')
    // Inside the map and the screen, and wholly above the top edge of the closed sheet.
    expect(box.y).toBeGreaterThanOrEqual(mapBox.y)
    expect(box.x).toBeGreaterThanOrEqual(mapBox.x)
    expect(box.x + box.width).toBeLessThanOrEqual(mapBox.x + mapBox.width + 1)
    expect(box.y + box.height).toBeLessThanOrEqual(sheetBox.y)
    expect(box.y + box.height).toBeLessThanOrEqual(height)
    // Nothing paints over it: a trial click checks, without clicking, that the attribution itself gets the pointer
    // at its centre, and times out if another element (the sheet) is on top.
    await attribution.click({ trial: true, timeout: 2000 })
    // The zoom buttons are top left, so the two never overlap.
    const zoomBox = await page.locator('.kart .leaflet-control-zoom').boundingBox()
    if (!zoomBox) throw new Error('The zoom buttons must be rendered')
    expect(zoomBox.x + zoomBox.width).toBeLessThan(box.x)
  })
}

test('at 1280 px the map attribution stays in the bottom right corner of the map', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/')
  const attribution = page.locator('.kart .leaflet-control-attribution')
  await expect(attribution).toBeVisible()
  await expect(attribution).toContainText('Kartverket')
  await expect(attribution).toContainText('Leaflet')
  await attribution.click({ trial: true, timeout: 2000 })
  const box = await attribution.boundingBox()
  const mapBox = await page.locator('.kart').boundingBox()
  if (!box || !mapBox) throw new Error('The attribution and the map must both be rendered')
  expect(Math.abs(box.y + box.height - (mapBox.y + mapBox.height))).toBeLessThan(2)
  expect(Math.abs(box.x + box.width - (mapBox.x + mapBox.width))).toBeLessThan(2)
})
