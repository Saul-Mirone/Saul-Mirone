import { Crepe, CrepeFeature } from '@milkdown/crepe'
import type { AIProvider } from '@milkdown/crepe/feature/ai'
import '@milkdown/crepe/theme/common/style.css'

const dark = new URLSearchParams(location.search).get('theme') === 'dark'
if (dark) {
  await import('@milkdown/crepe/theme/frame-dark.css')
  document.documentElement.style.setProperty('--pointer-fill', '#fff')
  document.documentElement.style.setProperty('--pointer-line', '#111')
} else {
  await import('@milkdown/crepe/theme/frame.css')
}

const content = `# Writing with a machine

A prompt tells the machine what I want. An edit shows it.

The machine offers a change, but I always decide which words stay.
`

// The answer of the model is fixed, so that each recording is the same.
// The editor, the stream and the diff review are the real ones.
const answer = 'The machine suggests a change, but I decide which words stay.'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const provider: AIProvider = async function* (_context, signal) {
  await sleep(600)
  for (const word of answer.split(/(?<= )/)) {
    if (signal.aborted) return
    yield word
    await sleep(110)
  }
}

const crepe = new Crepe({
  root: '#app',
  defaultValue: content,
  features: { [CrepeFeature.AI]: true },
  featureConfigs: { [CrepeFeature.AI]: { provider } },
})

await crepe.create()
await document.fonts.ready

const pointer = document.querySelector<SVGElement>('#pointer')!
window.addEventListener('mousemove', (event) => {
  pointer.style.transform = `translate(${event.clientX - 3}px, ${event.clientY - 2}px)`
})

document.body.dataset.ready = 'true'
