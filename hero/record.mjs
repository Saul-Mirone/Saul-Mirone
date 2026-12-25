// Records the real Milkdown editor of this folder into ../assets/hero-<theme>.gif.
// Start the page first with `pnpm dev`, then run `pnpm record`.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'

const url = process.env.HERO_URL ?? 'http://localhost:5179/'
const size = { width: 760, height: 430 }
const outWidth = Number(process.env.HERO_WIDTH ?? 1140)

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function record(theme) {
  const browser = await chromium.launch({ channel: 'chrome' })
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: 2 })
  await page.goto(`${url}?theme=${theme}`)
  await page.waitForSelector('body[data-ready]')

  // Capture frames while the scenario runs.
  const frames = []
  let running = true
  const capture = (async () => {
    while (running) {
      const time = Date.now()
      const data = await page.screenshot({ type: 'png' })
      frames.push({ time, data })
      const rest = 66 - (Date.now() - time)
      if (rest > 0) await sleep(rest)
    }
  })()

  // Move the pointer on a smooth path.
  let at = { x: 600, y: 380 }
  await page.mouse.move(at.x, at.y)
  const moveTo = async (x, y, ms = 500) => {
    const from = at
    const start = Date.now()
    for (;;) {
      const t = Math.min(1, (Date.now() - start) / ms)
      const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
      await page.mouse.move(from.x + (x - from.x) * e, from.y + (y - from.y) * e)
      if (t === 1) break
      await sleep(16)
    }
    at = { x, y }
  }
  const center = async (locator) => {
    const box = await locator.boundingBox()
    return [box.x + box.width / 2, box.y + box.height / 2]
  }
  const click = async (locator, ms) => {
    await moveTo(...(await center(locator)), ms)
    await sleep(250)
    await page.mouse.down()
    await sleep(60)
    await page.mouse.up()
  }

  await sleep(1000)

  // 1. The person selects a paragraph.
  const range = await page.evaluate(() => {
    const text = document.querySelectorAll('.ProseMirror p')[1].firstChild
    const r = document.createRange()
    r.selectNodeContents(text)
    const rects = [...r.getClientRects()]
    const first = rects[0]
    const last = rects.at(-1)
    return {
      from: [first.left + 1, first.top + first.height / 2],
      to: [last.right - 1, last.top + last.height / 2],
    }
  })
  await moveTo(...range.from, 700)
  await sleep(200)
  await page.mouse.down()
  await moveTo(...range.to, 800)
  await page.mouse.up()
  await sleep(700)

  // 2. The person asks the AI to make it shorter.
  await click(page.locator('button[aria-label="Ask AI"]'), 500)
  await sleep(700)
  await click(page.getByText('Make shorter', { exact: true }), 500)

  // 3. The AI writes into the document, then the diff review starts.
  await page.waitForSelector('.milkdown-diff-controls')
  await sleep(1400)

  // 4. The person accepts one change and rejects the other.
  await click(page.locator('.milkdown-diff-accept').first(), 600)
  await sleep(900)
  await click(page.locator('.milkdown-diff-reject').first(), 600)
  await sleep(500)
  await moveTo(600, 380, 600)
  await sleep(2200)

  running = false
  await capture
  await browser.close()

  // Encode the frames with their real durations.
  const dir = mkdtempSync(join(tmpdir(), 'hero-'))
  let list = ''
  frames.forEach((frame, index) => {
    const name = `${String(index).padStart(4, '0')}.png`
    writeFileSync(join(dir, name), frame.data)
    const next = frames[index + 1]
    const duration = next ? (next.time - frame.time) / 1000 : 0.1
    list += `file '${name}'\nduration ${duration.toFixed(3)}\n`
  })
  writeFileSync(join(dir, 'list.txt'), list)
  const out = new URL(`../assets/hero-${theme}.gif`, import.meta.url).pathname
  execFileSync('ffmpeg', [
    '-loglevel', 'error', '-y',
    '-f', 'concat', '-i', join(dir, 'list.txt'),
    '-vf',
    `fps=15,scale=${outWidth}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle`,
    '-loop', '0', out,
  ])
  rmSync(dir, { recursive: true })
  console.log(`${out}: ${frames.length} frames`)
}

const themes = (process.env.HERO_THEMES ?? 'light,dark').split(',')
for (const theme of themes) await record(theme)
