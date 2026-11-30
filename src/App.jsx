import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import VoiceButton from './components/VoiceButton.jsx'
import SuggestedQuestions from './components/SuggestedQuestions.jsx'
import AnswerCard from './components/AnswerCard.jsx'
import HumanHelp from './components/HumanHelp.jsx'
import { checkpoints, demoDirectory } from './data/hospitalData.js'
import { patientCopy } from './data/patientCopy.js'
import { fetchDirectory } from './utils/directoryApi.js'
import { getAnswer, interpretQuestion } from './utils/intentMatcher.js'
import { createSpeechRecognition, getSpeechRecognitionErrorMessage, startSpeechRecognition, stopSpeechRecognition } from './utils/speechRecognition.js'
import { speakText, stopSpeaking } from './utils/textToSpeech.js'

const Admin = lazy(() => import('./components/Admin.jsx'))
const languages = {
  en: { code: 'en-IN', label: 'English' },
  hi: { code: 'hi-IN', label: 'हिन्दी' },
  gu: { code: 'gu-IN', label: 'ગુજરાતી' },
}
const localAnswers = ['urgent', 'clinical', 'help', 'location', 'booking', 'process']

function checkpointFromUrl() {
  const id = new URLSearchParams(window.location.search).get('at')
  return checkpoints.some((checkpoint) => checkpoint.id === id) ? id : ''
}

function PatientGuide() {
  const [language, setLanguage] = useState('en')
  const [directory, setDirectory] = useState(demoDirectory)
  const [checkpoint, setCheckpoint] = useState(checkpointFromUrl)
  const [confirmed, setConfirmed] = useState(false)
  const [draft, setDraft] = useState('')
  const [prompt, setPrompt] = useState(null)
  const [pending, setPending] = useState(false)
  const [listening, setListening] = useState(false)
  const [micError, setMicError] = useState('')
  const [speechState, setSpeechState] = useState('idle')
  const recognitionRef = useRef(null)
  const micTimer = useRef(null)
  const currentRequest = useRef(0)
  const languageRef = useRef(language)
  const startSelect = useRef(null)
  const copy = patientCopy[language]
  const answer = prompt && getAnswer(prompt.request, { ...prompt, language })
  const previous = ['route', 'next', 'hours', 'directory'].includes(answer?.id) ? prompt.request : null

  useEffect(() => {
    let active = true
    fetchDirectory().then((data) => {
      if (active) setDirectory((current) => data.version >= current.version ? data : current)
    }).catch(() => {})
    return () => {
      active = false
      currentRequest.current += 1
      clearTimeout(micTimer.current)
      const recognition = recognitionRef.current
      recognitionRef.current = null
      stopSpeechRecognition(recognition)
      stopSpeaking()
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  function stopListening() {
    const recognition = recognitionRef.current
    recognitionRef.current = null
    clearTimeout(micTimer.current)
    stopSpeechRecognition(recognition)
    setListening(false)
  }

  function playAnswer(text, selectedLanguage) {
    void speakText(text, languages[selectedLanguage].code, setSpeechState).catch(() => setSpeechState('error'))
  }

  async function ask(question, explicitRequest, start = checkpoint, isConfirmed = confirmed) {
    const clean = question.trim()
    if (!clean && !explicitRequest) return
    const requestId = ++currentRequest.current
    stopListening()
    stopSpeaking()
    setMicError('')
    setSpeechState('idle')
    setDraft(clean)
    setPrompt(null)
    let current = directory
    let request = explicitRequest || interpretQuestion(clean, current, previous)

    if (!localAnswers.includes(request.type)) {
      setPending(true)
      try {
        current = await fetchDirectory()
        if (requestId !== currentRequest.current) return
        setDirectory((data) => current.version >= data.version ? current : data)
        request = explicitRequest || interpretQuestion(clean, current, previous)
      } catch {
        if (requestId !== currentRequest.current) return
        request = { type: 'offline' }
      }
    }

    const entry = {
      request, question: clean, directory: current, checkpoint: start,
      confirmed: isConfirmed || (request.type === 'next' && previous?.type === 'route'),
    }
    const selectedLanguage = languageRef.current
    const result = getAnswer(request, { ...entry, language: selectedLanguage })
    if (['route', 'next'].includes(request.type) && result.id !== 'confirm') setConfirmed(false)
    if (request.type === 'location') setConfirmed(false)
    setPending(false)
    setPrompt(entry)
    playAnswer(result.spoken, selectedLanguage)
  }

  function toggleMicrophone() {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        stopListening()
      }
      return
    }

    stopSpeaking()
    setSpeechState('idle')
    setMicError('')
    let heard = ''
    const { recognition, error } = createSpeechRecognition(languages[language].code, {
      onResult: ({ transcript }) => {
        if (recognitionRef.current !== recognition) return
        heard = transcript.slice(0, 250)
        setDraft(heard)
      },
      onError: (event) => {
        if (recognitionRef.current !== recognition) return
        stopListening()
        setMicError(getSpeechRecognitionErrorMessage(event.error, language))
      },
      onEnd: () => {
        if (recognitionRef.current !== recognition) return
        stopListening()
        if (!heard) setMicError(getSpeechRecognitionErrorMessage('no-speech', language))
      },
    })

    if (error) {
      setMicError(getSpeechRecognitionErrorMessage(error, language))
      return
    }
    recognitionRef.current = recognition
    const started = startSpeechRecognition(recognition)
    if (!started.started) {
      stopListening()
      setMicError(getSpeechRecognitionErrorMessage(started.error, language))
      return
    }
    setListening(true)
    micTimer.current = setTimeout(() => {
      stopListening()
      if (!heard) setMicError(getSpeechRecognitionErrorMessage('recognition-timeout', language))
    }, 15000)
  }

  function clearSession() {
    currentRequest.current += 1
    stopListening()
    stopSpeaking()
    setDraft('')
    setCheckpoint('')
    setConfirmed(false)
    setPrompt(null)
    setPending(false)
    setMicError('')
    setSpeechState('idle')
  }

  function changeCheckpoint(next) {
    currentRequest.current += 1
    stopListening()
    stopSpeaking()
    setSpeechState('idle')
    setCheckpoint(next)
    setConfirmed(Boolean(next))
    setPending(false)
    setPrompt(null)
    if (next && answer?.id === 'confirm') void ask(prompt.question, prompt.request, next, true)
  }

  function confirmCheckpoint() {
    if (checkpoint) void ask(prompt.question, prompt.request, checkpoint, true)
    else startSelect.current?.focus()
  }

  function updateLanguage(next) {
    stopListening()
    stopSpeaking()
    languageRef.current = next
    setLanguage(next)
    setMicError('')
    setSpeechState('idle')
  }

  function repeatAnswer(update) {
    if (['route', 'next', 'hours', 'directory'].includes(answer.id)) {
      void ask(prompt.question, { ...prompt.request, ...update }, checkpoint, prompt.confirmed)
      return
    }
    playAnswer(answer.spoken, language)
  }

  return (
    <div className="app-shell">
      <Header language={language} languages={languages} onLanguageChange={updateLanguage} />
      <main className="main-content">
        <section className="welcome" aria-labelledby="welcome-title">
          <div className="welcome-copy">
            <h1 id="welcome-title">{copy.title}</h1>
            <p>{copy.scope}</p>
            <div className="demo-notice">{copy.demo}</div>
            {directory.notice[language] && <p className="operations-notice" role="status">{directory.notice[language]}</p>}
          </div>
          <div className="voice-panel">
            <VoiceButton listening={listening} pending={pending} error={micError} copy={copy} onClick={toggleMicrophone} />
            <p className="mic-privacy">{copy.micPrivacy}</p>
          </div>
        </section>

        <section className="patient-query" aria-label={copy.question}>
          <label className="field" htmlFor="checkpoint">
            {copy.start}
            <select id="checkpoint" ref={startSelect} value={checkpoint} onChange={(event) => changeCheckpoint(event.target.value)}>
              <option value="">{copy.chooseStart}</option>
              {checkpoints.map(({ id, name }) => <option key={id} value={id}>{name[language]}</option>)}
            </select>
          </label>
          <form onSubmit={(event) => { event.preventDefault(); void ask(draft) }}>
            <label className="field" htmlFor="question">
              {copy.question}
              <input id="question" value={draft} maxLength={250} autoComplete="off" onChange={(event) => setDraft(event.target.value)} />
            </label>
            <button type="submit" className="action-button action-primary" disabled={!draft.trim()}>{copy.ask}</button>
          </form>
        </section>
        {pending && <p className="processing-note" role="status">{copy.finding}</p>}

        {answer && (
          <AnswerCard
            answer={answer} question={prompt.question} copy={copy} speechState={speechState}
            onReplay={() => repeatAnswer()}
            onSimplify={() => repeatAnswer({ simple: true })}
            onNext={() => repeatAnswer({ simple: true, stepIndex: 1 })}
            onConfirm={confirmCheckpoint}
            onChangeStart={() => startSelect.current?.focus()}
            hasCheckpoint={Boolean(checkpoint)}
            choices={answer.choices?.map((id) => directory.destinations.find((item) => item.id === id)).filter(Boolean)}
            onChoose={(destination) => void ask(prompt.question, {
              type: prompt.request.choiceType, stepFree: prompt.request.stepFree, destination,
            })}
            language={language}
          />
        )}

        <SuggestedQuestions heading={copy.suggested} questions={copy.samples} onSelect={(question) => void ask(question)} />
        <HumanHelp label={copy.help} onRequestHelp={() => void ask('', { type: 'help' })} />
        <details className="directory-list" open={answer?.id === 'offline' || undefined}>
          <summary>{copy.directory}</summary>
          <dl>
            {directory.destinations.map(({ id, name, location }) => (
              <div key={id}><dt>{name[language]}</dt><dd>{location[language]}</dd></div>
            ))}
          </dl>
        </details>
      </main>

      <footer className="site-footer">
        <button type="button" className="action-button" onClick={clearSession}>{copy.clear}</button>
        <a href="/admin">{copy.admin}</a>
      </footer>
    </div>
  )
}

export default function App() {
  if (['/admin', '/admin/'].includes(window.location.pathname)) {
    return <Suspense fallback={<main className="main-content">Loading staff settings…</main>}><Admin /></Suspense>
  }
  return <PatientGuide />
}
