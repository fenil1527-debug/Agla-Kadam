import assert from 'node:assert/strict'
import { afterEach, beforeEach, test } from 'node:test'
import { demoDirectory } from '../data/hospitalData.js'
import { getAnswer, interpretQuestion } from './intentMatcher.js'
import { speakText, stopSpeaking } from './textToSpeech.js'

let voices
let utterances
let cancelCount
let synthesis
let nextSpeechError

class MockUtterance {
  constructor(text) {
    this.text = text
  }
}

function installSpeechSynthesis(initialVoices = []) {
  voices = initialVoices
  utterances = []
  cancelCount = 0
  nextSpeechError = null
  synthesis = {
    onvoiceschanged: null,
    speaking: false,
    pending: false,
    getVoices: () => voices,
    speak(utterance) {
      utterances.push(utterance)
      this.speaking = true
      utterance.onstart?.()
      setTimeout(() => {
        this.speaking = false
        if (nextSpeechError) {
          const error = nextSpeechError
          nextSpeechError = null
          utterance.onerror?.({ error })
        } else {
          utterance.onend?.()
        }
      }, 0)
    },
    cancel() {
      cancelCount += 1
      this.speaking = false
    },
  }
  globalThis.window = {
    speechSynthesis: synthesis,
    SpeechSynthesisUtterance: MockUtterance,
  }
}

beforeEach(() => installSpeechSynthesis())

afterEach(() => {
  stopSpeaking()
  delete globalThis.window
})

function hindiAnswer(question) {
  const request = interpretQuestion(question, demoDirectory)
  return getAnswer(request, { directory: demoDirectory, checkpoint: 'entrance', confirmed: true, language: 'hi' })
}

test('waits for voiceschanged and speaks the complete Hindi answer with a Hindi voice', async () => {
  const answer = hindiAnswer('Registration कहाँ है?')
  const states = []
  const speechPromise = speakText(answer.spoken, 'hi-IN', (state) => states.push(state))

  setTimeout(() => {
    voices = [
      { name: 'Rishi', lang: 'en-IN', default: true },
      { name: 'Lekha', lang: 'hi-IN' },
      { name: 'Microsoft स्वरा Online (Natural) - Hindi (India)', lang: 'hi-IN' },
    ]
    synthesis.onvoiceschanged?.({ type: 'voiceschanged' })
  }, 5)
  setTimeout(() => {
    voices = [
      ...voices,
      { name: 'Microsoft मधुर Online (Natural) - Hindi (India)', lang: 'hi-IN' },
    ]
    synthesis.onvoiceschanged?.({ type: 'voiceschanged' })
  }, 50)

  assert.deepEqual(await speechPromise, { ok: true })
  assert.equal(utterances.length, 1)
  assert.equal(utterances[0].text, answer.spoken)
  assert.equal(utterances[0].voice.name, 'Microsoft मधुर Online (Natural) - Hindi (India)')
  assert.equal(utterances[0].lang, 'hi-IN')
  assert.equal(utterances[0].rate, 0.9)
  assert.equal(utterances[0].pitch, 1)
  assert.deepEqual(states, ['loading', 'speaking', 'idle'])
  assert.equal(cancelCount, 0)
})

test('speaks each requested Hindi navigation answer in full', async () => {
  voices = [
    { name: 'Rishi', lang: 'en-IN', default: true },
    { name: 'Lekha', lang: 'hi-IN' },
    { name: 'Microsoft स्वरा Online (Natural) - Hindi (India)', lang: 'hi-IN' },
    { name: 'Microsoft मधुर Online (Natural) - Hindi (India)', lang: 'hi-IN' },
  ]
  const cases = [
    ['Registration कहाँ है?', 'registration'],
    ['मुझे एक्स-रे करवाना है।', 'radiology'],
    ['ब्लड टेस्ट कहाँ होगा?', 'laboratory'],
  ]

  for (const [question, expectedId] of cases) {
    const answer = hindiAnswer(question)
    assert.equal(answer.destination, demoDirectory.destinations.find(({ id }) => id === expectedId).name.hi)
    assert.ok(answer.spoken.length > 50)
    assert.deepEqual(await speakText(answer.spoken, 'hi-IN'), { ok: true })
    assert.equal(utterances.at(-1).text, answer.spoken)
    assert.equal(utterances.at(-1).voice.name, 'Microsoft मधुर Online (Natural) - Hindi (India)')
  }
})

test('uses Microsoft Swara when Madhur is unavailable', async () => {
  const swara = { name: 'Microsoft स्वरा Online (Natural) - Hindi (India)', lang: 'hi-IN' }
  voices = [{ name: 'Lekha', lang: 'hi-IN' }, swara]

  await speakText('नमस्ते।', 'hi-IN')

  assert.equal(utterances[0].voice.name, swara.name)
})

test('uses another Hindi voice only when Madhur and Swara are unavailable', async () => {
  voices = [{ name: 'Lekha', lang: 'hi-IN' }]

  await speakText('नमस्ते।', 'hi-IN')

  assert.equal(utterances[0].voice.name, 'Lekha')
})

test('selects a matching voice for English and Gujarati', async () => {
  voices = [
    { name: 'Rishi', lang: 'en-IN', default: true },
    { name: 'Lekha', lang: 'hi-IN' },
    { name: 'Gujarati Voice', lang: 'gu-IN' },
  ]

  await speakText('Registration counter.', 'en-IN')
  await speakText('નોંધણી કાઉન્ટર.', 'gu-IN')

  assert.equal(utterances[0].voice.name, 'Rishi')
  assert.equal(utterances[1].voice.name, 'Gujarati Voice')
})

test('does not use the default English voice when no Hindi voice exists', async () => {
  voices = [{ name: 'Rishi', lang: 'en-IN', default: true }]
  let finalState
  const result = await speakText('नमस्ते।', 'hi-IN', (state) => {
    finalState = state
  })

  assert.equal(result.reason, 'voice-unavailable')
  assert.equal(finalState, 'unavailable')
  assert.equal(utterances.length, 0)
})

test('reports synthesis errors and keeps speech state accurate', async () => {
  voices = [{ name: 'Lekha', lang: 'hi-IN' }]
  nextSpeechError = 'network'
  const states = []
  const result = await speakText('नमस्ते।', 'hi-IN', (state) => states.push(state))

  assert.equal(result.reason, 'network')
  assert.deepEqual(states, ['loading', 'speaking', 'error'])
  assert.equal(cancelCount, 0)
})
