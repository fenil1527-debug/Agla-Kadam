const errorMessages = {
  en: {
    unsupported: 'Voice input is not supported here. Type your question below instead.',
    'initialization-failed': 'Voice input could not be prepared. Retry the microphone or type your question.',
    'startup-failed': 'Voice input could not start. Check microphone access, retry, or type your question.',
    'startup-timeout': 'Voice input did not start. Try again or type your question below.',
    'recognition-timeout': 'Listening timed out. Try again or type your question below.',
    'not-allowed': 'Microphone access is blocked. Allow it in browser settings, then retry or type your question.',
    'service-not-allowed': 'Voice recognition is unavailable right now. Try again or type your question.',
    network: 'Voice recognition is unavailable right now. Try again or type your question.',
    'audio-capture': 'No microphone was found. Check your device or type your question.',
    'language-not-supported': 'Voice recognition does not support this language here. Select another language or type your question.',
    'no-speech': "I didn't hear a question. Try again or type it below.",
    aborted: 'Voice input was interrupted. Try again or type your question.',
    interrupted: 'Voice input was interrupted. Try again or type your question.',
    unknown: 'Voice input stopped unexpectedly. Retry or type your question.',
  },
  hi: {
    unsupported: 'यहाँ आवाज़ से सवाल पूछना उपलब्ध नहीं है। नीचे अपना सवाल लिखें।',
    'initialization-failed': 'आवाज़ शुरू नहीं हो सकी। माइक्रोफ़ोन फिर से आज़माएँ या सवाल लिखें।',
    'startup-failed': 'आवाज़ शुरू नहीं हो सकी। माइक्रोफ़ोन की अनुमति जाँचें या सवाल लिखें।',
    'startup-timeout': 'आवाज़ शुरू नहीं हुई। फिर से आज़माएँ या नीचे सवाल लिखें।',
    'recognition-timeout': 'सुनने का समय समाप्त हुआ। फिर से आज़माएँ या सवाल लिखें।',
    'not-allowed': 'माइक्रोफ़ोन की अनुमति बंद है। ब्राउज़र सेटिंग में अनुमति दें या सवाल लिखें।',
    'service-not-allowed': 'अभी आवाज़ पहचान उपलब्ध नहीं है। फिर से आज़माएँ या सवाल लिखें।',
    network: 'अभी आवाज़ पहचान उपलब्ध नहीं है। फिर से आज़माएँ या सवाल लिखें।',
    'audio-capture': 'माइक्रोफ़ोन नहीं मिला। डिवाइस जाँचें या सवाल लिखें।',
    'language-not-supported': 'यह भाषा आवाज़ पहचान के लिए उपलब्ध नहीं है। भाषा बदलें या सवाल लिखें।',
    'no-speech': 'आवाज़ सुनाई नहीं दी। फिर से बोलें या सवाल लिखें।',
    aborted: 'आवाज़ रुक गई। फिर से आज़माएँ या सवाल लिखें।',
    interrupted: 'आवाज़ रुक गई। फिर से आज़माएँ या सवाल लिखें।',
    unknown: 'आवाज़ पहचान रुक गई। फिर से आज़माएँ या सवाल लिखें।',
  },
  gu: {
    unsupported: 'અહીં અવાજથી પ્રશ્ન પૂછવો ઉપલબ્ધ નથી. નીચે તમારો પ્રશ્ન લખો.',
    'initialization-failed': 'અવાજ શરૂ થઈ શક્યો નથી. માઇક્રોફોન ફરીથી અજમાવો અથવા પ્રશ્ન લખો.',
    'startup-failed': 'અવાજ શરૂ થઈ શક્યો નથી. માઇક્રોફોનની પરવાનગી તપાસો અથવા પ્રશ્ન લખો.',
    'startup-timeout': 'અવાજ શરૂ થયો નથી. ફરીથી અજમાવો અથવા નીચે પ્રશ્ન લખો.',
    'recognition-timeout': 'સાંભળવાનો સમય પૂરો થયો. ફરીથી અજમાવો અથવા પ્રશ્ન લખો.',
    'not-allowed': 'માઇક્રોફોનની પરવાનગી બંધ છે. બ્રાઉઝર સેટિંગમાં મંજૂરી આપો અથવા પ્રશ્ન લખો.',
    'service-not-allowed': 'હમણાં અવાજ ઓળખ ઉપલબ્ધ નથી. ફરીથી અજમાવો અથવા પ્રશ્ન લખો.',
    network: 'હમણાં અવાજ ઓળખ ઉપલબ્ધ નથી. ફરીથી અજમાવો અથવા પ્રશ્ન લખો.',
    'audio-capture': 'માઇક્રોફોન મળ્યો નથી. ઉપકરણ તપાસો અથવા પ્રશ્ન લખો.',
    'language-not-supported': 'આ ભાષા માટે અવાજ ઓળખ ઉપલબ્ધ નથી. ભાષા બદલો અથવા પ્રશ્ન લખો.',
    'no-speech': 'કોઈ અવાજ સંભળાયો નથી. ફરીથી બોલો અથવા પ્રશ્ન લખો.',
    aborted: 'અવાજ અટકી ગયો. ફરીથી અજમાવો અથવા પ્રશ્ન લખો.',
    interrupted: 'અવાજ અટકી ગયો. ફરીથી અજમાવો અથવા પ્રશ્ન લખો.',
    unknown: 'અવાજ ઓળખ અટકી ગઈ. ફરીથી અજમાવો અથવા પ્રશ્ન લખો.',
  },
}

export function getSpeechRecognitionCapability() {
  if (typeof window === 'undefined') return { available: false, api: null }
  if (typeof window.SpeechRecognition === 'function') {
    return { available: true, api: 'SpeechRecognition' }
  }
  if (typeof window.webkitSpeechRecognition === 'function') {
    return { available: true, api: 'webkitSpeechRecognition' }
  }
  return { available: false, api: null }
}

export function getSpeechRecognitionErrorMessage(errorCode, language = 'en') {
  const messages = errorMessages[language] || errorMessages.en
  return messages[errorCode] || messages.unknown
}

export function createSpeechRecognition(language, handlers = {}) {
  const capability = getSpeechRecognitionCapability()
  if (!capability.available) return { recognition: null, error: 'unsupported' }

  const RecognitionConstructor = capability.api === 'SpeechRecognition'
    ? window.SpeechRecognition
    : window.webkitSpeechRecognition

  try {
    const recognition = new RecognitionConstructor()
    recognition.lang = language
    recognition.continuous = false
    recognition.interimResults = true
    recognition.maxAlternatives = 1
    recognition.onstart = handlers.onStart
    recognition.onresult = (event) => {
      let transcript = ''
      let isFinal = false
      for (let index = 0; index < event.results.length; index += 1) {
        transcript += event.results[index][0].transcript
        isFinal ||= event.results[index].isFinal
      }
      handlers.onResult?.({ transcript: transcript.trim(), isFinal })
    }
    recognition.onerror = handlers.onError
    recognition.onend = handlers.onEnd
    return { recognition, error: null }
  } catch {
    return { recognition: null, error: 'initialization-failed' }
  }
}

export function startSpeechRecognition(recognition) {
  try {
    recognition.start()
    return { started: true, error: null }
  } catch {
    return { started: false, error: 'startup-failed' }
  }
}

export function stopSpeechRecognition(recognition) {
  if (!recognition) return
  try {
    recognition.abort()
  } catch {
    return
  }
}
