// Technical check of the user-test tasks O1–O5 and the Safari check (testmanus.md), run 2026-11-30.
// This is not a user test: it shows that the app gives the answers in the key, in Chromium and in WebKit
// (the engine in Safari), desktop and iPhone 13. It says nothing about whether people find them.
//   npm run build:demo && npm run preview -- --port 4173      (in one terminal)
//   node "project-phase-folders/3-Gjennomføringsfasen/brukertest/teknisk-kontroll.cjs" [url]
// Needs `npx playwright install webkit` once. Uses the demo data, like the user test.
const { chromium, webkit, devices } = require('@playwright/test')
const BASE = process.argv[2] ?? 'http://localhost:4173'
const profiler = [
  { navn: 'Chromium 1280', motor: chromium, opts: { viewport: { width: 1280, height: 900 } } },
  { navn: 'WebKit desktop (Safari)', motor: webkit, opts: { ...devices['Desktop Safari'] } },
  { navn: 'WebKit iPhone 13 (Safari)', motor: webkit, opts: { ...devices['iPhone 13'] } },
]
const res = []
const ok = (p, o, pass, info) => { res.push([p, o, pass ? 'OK' : 'FEIL', info]); }
async function setSlider(page, navn, mål, tast) {
  const el = page.getByRole('slider', { name: navn, exact: true })
  await el.focus()
  for (let i = 0; i < 40; i++) { if ((await el.getAttribute('aria-valuetext')) === mål) return true; await page.keyboard.press(tast) }
  return (await el.getAttribute('aria-valuetext')) === mål
}
;(async () => {
  for (const pr of profiler) {
    const browser = await pr.motor.launch()
    const ctx = await browser.newContext(pr.opts)
    await ctx.route('**/*', r => new URL(r.request().url()).hostname === 'localhost' ? r.continue() : r.abort())
    const page = await ctx.newPage()
    const mobil = (pr.opts.viewport?.width ?? 1280) < 768
    try {
      // O1: nysnø minst 10 cm og vind høyst 10 m/s → bare Trysil, og den kan åpnes.
      await page.goto(BASE + '/?visning=liste')
      if (mobil) await page.getByRole('button', { name: 'Filter', exact: true }).click()
      const a = await setSlider(page, 'Nysnø', 'minst 10 cm', 'ArrowRight')
      const b = await setSlider(page, 'Vind', 'høyst 10 m/s', 'ArrowRight')
      if (mobil) await page.keyboard.press('Escape')
      await page.waitForTimeout(300)
      const rader = await page.locator('a.liste-rad').allInnerTexts()
      const navn = rader.map(t => t.split('\n')[0].trim())
      const url = page.url()
      ok(pr.navn, 'O1', a && b && navn.length === 1 && /Trysil/.test(rader[0] ?? ''), `slidere satt: ${a && b}; treff: ${navn.length} (${navn.join(', ')})`)
      // O4: adressen bærer filteret, og en ny fane med samme adresse viser de samme treffene.
      const p2 = await ctx.newPage(); await p2.goto(url); await p2.waitForTimeout(300)
      const rader2 = (await p2.locator('a.liste-rad').allInnerTexts()).map(t => t.split('\n')[0].trim())
      ok(pr.navn, 'O4', /nysno=10/.test(url) && /vind=10/.test(url) && rader2.join() === navn.join(), `adresse: ${url.replace(BASE, '')}; ny fane: ${rader2.join(', ')}`)
      await p2.close()
      if (mobil) await page.goto(url)
      await page.locator('a.liste-rad').filter({ hasText: 'Trysil' }).click()
      ok(pr.navn, 'O1 åpne', (await page.getByRole('heading', { level: 1 }).innerText()) === 'Trysil', page.url().replace(BASE, ''))
      // O2: Hafjell har kortet «Beste skivindu» med et tidspunkt.
      await page.goto(BASE + '/sted/hafjell')
      const kort = page.locator('section.skivindu')
      const tid = await kort.locator('.skivindu-tid').innerText().catch(() => '')
      ok(pr.navn, 'O2', (await kort.getByRole('heading', { level: 2 }).innerText()) === 'Beste skivindu' && !!tid && await kort.isVisible(), `Beste skivindu: ${tid}`)
      // O3: forklaringssiden finnes, Gaustatoppen viser 58 · Godt med A/B/C, og kortet lenker til forklaringen.
      await page.goto(BASE + '/sted/gaustatoppen')
      const score = await page.locator('.sted-score').innerText()
      const delpoeng = await page.locator('.tall-liste dt').allInnerTexts()
      const lenke = page.locator('.sted-kort').getByRole('link').first()
      await lenke.click(); await page.waitForTimeout(300)
      const h1 = await page.getByRole('heading', { level: 1 }).innerText()
      ok(pr.navn, 'O3', score.replace(/\s+/g, ' ') === '58 · Godt' && ['A Nysnøpotensial', 'B Kuldebonus', 'C Snøandel'].every(d => delpoeng.includes(d)) && /forklar|snowscore/i.test(page.url() + h1), `score ${score.replace(/\s+/g, ' ')}; delpoeng A/B/C vist; lenke → ${page.url().replace(BASE, '')} «${h1}»`)
      // O5: Kirkenes viser «Prognose fra MET …» og «Utdatert · data fra …», også i lista.
      await page.goto(BASE + '/sted/kirkenes')
      const prognose = await page.getByText(/^Prognose fra MET/).innerText().catch(() => '')
      const utd = await page.locator('p.utdatert').innerText().catch(() => '')
      await page.goto(BASE + '/?visning=liste')
      const rad = await page.locator('a.liste-rad').filter({ hasText: 'Kirkenes' }).innerText()
      ok(pr.navn, 'O5', /Prognose fra MET/.test(prognose) && /^Utdatert/.test(utd) && /Utdatert/.test(rad), `«${prognose}» · «${utd}» · lista: ${/Utdatert/.test(rad) ? 'Utdatert vist' : 'mangler'}`)
      // Safari-sjekken: alle fem sliderne starter på «Alle», og høyre gjør kravet strengere.
      await page.goto(BASE + '/')
      if (mobil) await page.getByRole('button', { name: 'Filter', exact: true }).click()
      const navnS = ['Nysnø', 'Vind', 'Temperatur', 'Skydekke i dagslys', 'Avstand']
      const start = []; for (const n of navnS) start.push(await page.getByRole('slider', { name: n, exact: true }).getAttribute('aria-valuetext'))
      const v = page.getByRole('slider', { name: 'Vind', exact: true }); await v.focus(); await page.keyboard.press('ArrowRight')
      const etter = await v.getAttribute('aria-valuetext')
      // Dra mot høyre med musa/fingeren: klikk på 75 % av sporet på vind-slideren skal gi et strengere krav enn «Alle».
      const box = await v.boundingBox(); await page.keyboard.press('ArrowLeft')
      await page.mouse.click(box.x + box.width * 0.75, box.y + box.height / 2)
      const dra = await v.getAttribute('aria-valuetext')
      ok(pr.navn, 'Safari-sjekk', start.every(s => s === 'Alle') && etter === 'høyst 24 m/s' && /^høyst \d+ m\/s$/.test(dra), `start: ${start.join('/')}; pil høyre → ${etter}; klikk til høyre på sporet → ${dra}`)
    } catch (e) { ok(pr.navn, 'unntak', false, e.message.split('\n')[0]) }
    await browser.close()
  }
  for (const r of res) console.log(r.join(' | '))
})()
