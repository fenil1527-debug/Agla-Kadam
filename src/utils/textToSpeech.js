const VOICE_LOAD_TIMEOUT_MS = 2500
const HINDI_PREFERENCE_WAIT_MS = 1500

let speechRequestId = 0
let activeSpeech = null
let voiceEventTarget = null
let previousVoicesChangedHandler = null
let voicesChangedHandler = null
const voiceWaiters = new Set()

function notify(onState, state, message = '') {
  if (typeof onState === 'function') onState(state, message)
}

function normalizeLanguage(language) {
  return language.toLowerCase().replace(/_/g, '-')
}

function getHindiVoices(voices) {
  return voices.filter((voice) => normalizeLanguage(voice.lang || '').split('-')[0] === 'hi')
}

function findPreferredNamedVoice(voices, names) {
  const matchingVoices = voices.filter((voice) => {
    const voiceName = (voice.name || '').toLocaleLowerCase()
    return names.some((name) => voiceName.includes(name))
  })
  const microsoftNaturalVoice = matchingVoices.find((voice) => {
    const voiceName = (voice.name || '').toLocaleLowerCase()
    return voiceName.includes('microsoft') && voiceName.includes('natural')
  })
  return microsoftNaturalVoice
    || matchingVoices.find((voice) => (voice.name || '').toLocaleLowerCase().includes('microsoft'))
    || matchingVoices[0]
    || null
}

function findMadhurVoice(voices) {
  const hindiVoices = getHindiVoices(voices)
  return findPreferredNamedVoice(hindiVoices, ['मधुर', 'madhur'])
}

function findPreferredHindiVoice(voices) {
  const hindiVoices = getHindiVoices(voices)
  return findMadhurVoice(hindiVoices)
    || findPreferredNamedVoice(hindiVoices, ['स्वरा', 'swara'])
}

function findVoice(voices, language) {
  const requested = normalizeLanguage(language)
  const languageBase = requested.split('-')[0]
  const compatibleVoices = voices.filter((voice) => {
    const voiceLanguage = normalizeLanguage(voice.lang || '')
    return voiceLanguage === languageBase || voiceLanguage.startsWith(`${languageBase}-`)
  })

  if (languageBase === 'hi') {
    return findPreferredHindiVoice(compatibleVoices)
      || compatibleVoices.find((voice) => normalizeLanguage(voice.lang) === requested)
      || compatibleVoices.find((voice) => normalizeLanguage(voice.lang) === languageBase)
      || compatibleVoices[0]
      || null
  }

  return compatibleVoices.find((voice) => normalizeLanguage(voice.lang) === requested)
    || compatibleVoices.find((voice) => normalizeLanguage(voice.lang) === languageBase)
    || compatibleVoices[0]
    || null
}

function restoreVoicesChangedHandler(synthesis) {
  if (voiceWaiters.size || voiceEventTarget !== synthesis) return
  if (synthesis.onvoiceschanged === voicesChangedHandler) {
    synthesis.onvoiceschanged = previousVoicesChangedHandler
  }
  voiceEventTarget = null
  previousVoicesChangedHandler = null
  voicesChangedHandler = null
}

function installVoicesChangedHandler(synthesis) {
  if (voiceEventTarget === synthesis) return

  voiceEventTarget = synthesis
  previousVoicesChangedHandler = synthesis.onvoiceschanged
  voicesChangedHandler = (event) => {
    try {
      if (typeof previousVoicesChangedHandler === 'function') {
        previousVoicesChangedHandler.call(synthesis, event)
      }
    } finally {
      const voices = synthesis.getVoices()
      for (const waiter of [...voiceWaiters]) waiter(voices)
    }
  }
  synthesis.onvoiceschanged = voicesChangedHandler
}

function waitForVoice(synthesis, language) {
  const initialVoices = synthesis.getVoices()
  const initialVoice = findVoice(initialVoices, language)
  const languageBase = normalizeLanguage(language).split('-')[0]
  if (initialVoice && (languageBase !== 'hi' || findMadhurVoice(initialVoices))) {
    return Promise.resolve(initialVoice)
  }

  return new Promise((resolve) => {
    let loadTimeoutId
    let fallbackTimeoutId
    const finish = (voice) => {
      clearTimeout(loadTimeoutId)
      clearTimeout(fallbackTimeoutId)
      voiceWaiters.delete(checkForVoice)
      restoreVoicesChangedHandler(synthesis)
      resolve(voice)
    }
    const checkForVoice = (voices) => {
      const voice = findVoice(voices, language)
      if (!voice) return
      if (languageBase !== 'hi' || findMadhurVoice(voices)) {
        finish(voice)
        return
      }

      if (!getHindiVoices(voices).length) return
      clearTimeout(loadTimeoutId)
      clearTimeout(fallbackTimeoutId)
      fallbackTimeoutId = setTimeout(() => {
        finish(findVoice(synthesis.getVoices(), language))
      }, HINDI_PREFERENCE_WAIT_MS)
    }

    voiceWaiters.add(checkForVoice)
    installVoicesChangedHandler(synthesis)
    loadTimeoutId = setTimeout(() => {
      finish(findVoice(synthesis.getVoices(), language))
    }, VOICE_LOAD_TIMEOUT_MS)

    checkForVoice(synthesis.getVoices())
  })
}

function voiceUnavailableMessage(language) {
  const languageBase = normalizeLanguage(language).split('-')[0]
  const languageName = { en: 'English', hi: 'Hindi', gu: 'Gujarati' }[languageBase] || language
  return `A ${languageName} speech voice is not available on this device. Enable or install a ${languageName} voice, then tap “Listen again.” The written answer is still available.`
}

function cancelActiveSpeech(synthesis) {
  if (!activeSpeech) return false

  const previousSpeech = activeSpeech
  activeSpeech = null
  previousSpeech.resolve({ ok: false, reason: 'replaced' })
  synthesis.cancel()
  return true
}

export function stopSpeaking() {
  speechRequestId += 1
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    cancelActiveSpeech(window.speechSynthesis)
  }
}

export async function speakText(text, language, onState) {
  const requestId = ++speechRequestId
  const cleanText = typeof text === 'string' ? text.trim() : ''
  const synthesis = typeof window !== 'undefined' ? window.speechSynthesis : null
  const Utterance = typeof window !== 'undefined' ? window.SpeechSynthesisUtterance : null

  if (!synthesis || !Utterance) {
    const message = 'Audio playback is not available in this browser. You can still read the directions here.'
    notify(onState, 'unavailable', message)
    return { ok: false, reason: 'unsupported' }
  }
  if (!cleanText) {
    const message = 'There is no answer text to read. Please ask the question again.'
    notify(onState, 'error', message)
    return { ok: false, reason: 'empty-text' }
  }

  notify(onState, 'loading')
  const voice = await waitForVoice(synthesis, language)
  if (requestId !== speechRequestId) return { ok: false, reason: 'stopped' }
  if (!voice) {
    const message = voiceUnavailableMessage(language)
    notify(onState, 'unavailable', message)
    return { ok: false, reason: 'voice-unavailable' }
  }
  if (import.meta.env?.DEV) {
    console.info(`[Agla-Kadam] Selected speech voice: ${voice.name} (${voice.lang})`)
  }

  const replacedSpeech = cancelActiveSpeech(synthesis)
  const utterance = new Utterance(cleanText)
  utterance.lang = language
  utterance.voice = voice
  utterance.rate = normalizeLanguage(language).startsWith('hi-') ? 0.9 : 1
  utterance.pitch = 1

  return new Promise((resolve) => {
    const beginSpeech = () => {
      if (requestId !== speechRequestId) {
        resolve({ ok: false, reason: 'stopped' })
        return
      }

      const currentSpeech = { requestId, resolve }
      activeSpeech = currentSpeech
      utterance.onstart = () => {
        if (activeSpeech !== currentSpeech) return
        notify(onState, 'speaking')
      }
      utterance.onend = () => {
        if (activeSpeech !== currentSpeech) return
        activeSpeech = null
        notify(onState, 'idle')
        resolve({ ok: true })
      }
      utterance.onerror = (event) => {
        if (activeSpeech !== currentSpeech) return
        activeSpeech = null
        if (event.error === 'canceled' || event.error === 'interrupted') {
          notify(onState, 'idle')
          resolve({ ok: false, reason: event.error })
          return
        }
        notify(onState, 'error', 'Audio playback stopped before the answer finished. Tap “Listen again” to retry.')
        resolve({ ok: false, reason: event.error || 'speech-error' })
      }

      try {
        synthesis.speak(utterance)
      } catch {
        activeSpeech = null
        notify(onState, 'error', 'Audio playback could not start. Tap “Listen again” to retry.')
        resolve({ ok: false, reason: 'speech-start-failed' })
      }
    }

    if (replacedSpeech) setTimeout(beginSpeech, 100)
    else beginSpeech()
  })
}
