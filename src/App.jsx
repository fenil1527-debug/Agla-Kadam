import { useEffect, useRef, useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import VoiceButton from './components/VoiceButton.jsx'
import SuggestedQuestions from './components/SuggestedQuestions.jsx'
import AnswerCard from './components/AnswerCard.jsx'
import HumanHelp from './components/HumanHelp.jsx'
import { getAnswer } from './utils/intentMatcher.js'
import { resolveFollowUp } from './utils/followUpMatcher.js'
import { createSpeechRecognition } from './utils/speechRecognition.js'
import { speakText, stopSpeaking } from './utils/textToSpeech.js'

const languages = {
  en: { code: 'en-IN', label: 'English' },
  hi: { code: 'hi-IN', label: 'हिन्दी' },
  gu: { code: 'gu-IN', label: 'ગુજરાતી' },
}

function App() {
  const [language, setLanguage] = useState('en')
  const [state, setState] = useState('idle')
  const [transcript, setTranscript] = useState('')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(null)
  const [conversationContext, setConversationContext] = useState(null)
  const [error, setError] = useState('')
  const [audioNotice, setAudioNotice] = useState('')
  const [speechState, setSpeechState] = useState('idle')
  const languageRef = useRef(language)
  const recognitionRef = useRef(null)
  const responseTimerRef = useRef(null)
  const finalTranscriptRef = useRef('')
  const transcriptRef = useRef('')
  const hasStartedAnswerRef = useRef(false)
  const recognitionErrorRef = useRef(false)
  const manualStopRef = useRef(false)

  const playAnswer = (text, languageCode) => {
    void speakText(text, languageCode, (nextState, message) => {
      setSpeechState(nextState)
      setAudioNotice(message)
    }).catch(() => {
      setSpeechState('error')
      setAudioNotice('Audio playback could not start. Tap “Listen again” to retry.')
    })
  }

  const stopRecognition = () => {
    if (recognitionRef.current) {
      manualStopRef.current = true
      recognitionRef.current.abort()
      recognitionRef.current = null
    }
  }

  const answerQuestion = (spokenQuestion) => {
    const cleanQuestion = spokenQuestion.trim()
    if (!cleanQuestion) {
      setState('error')
      setError("I didn't catch that. Please try asking once more.")
      return
    }

    hasStartedAnswerRef.current = true
    window.clearTimeout(responseTimerRef.current)
    setQuestion(cleanQuestion)
    setTranscript(cleanQuestion)
    setError('')
    setAudioNotice('')
    setSpeechState('idle')
    setState('processing')
    stopSpeaking()
    responseTimerRef.current = window.setTimeout(() => {
      const selectedLanguage = languageRef.current
      const followUp = resolveFollowUp(cleanQuestion, conversationContext, selectedLanguage)
      let nextAnswer
      if (followUp) {
        nextAnswer = followUp.answer
        setConversationContext(followUp.context)
      } else {
        nextAnswer = getAnswer(cleanQuestion, selectedLanguage)
        setConversationContext(
          nextAnswer.id === 'unknown'
            ? null
            : { intentId: nextAnswer.id, currentStep: 0, lastResponseType: 'directions' },
        )
      }
      setAnswer(nextAnswer)
      setState('answer')
      playAnswer(nextAnswer.spoken[selectedLanguage], languages[selectedLanguage].code)
    }, 420)
  }

  const startListening = () => {
    if (state === 'processing') return
    if (state === 'listening') {
      const spokenQuestion = finalTranscriptRef.current || transcriptRef.current
      stopRecognition()
      if (spokenQuestion.trim()) answerQuestion(spokenQuestion)
      else {
        setState('error')
        setError("I didn't catch that. Please try again or choose a suggested question.")
      }
      return
    }

    stopSpeaking()
    setAnswer(null)
    setQuestion('')
    setTranscript('')
    setError('')
    setAudioNotice('')
    setSpeechState('idle')
    finalTranscriptRef.current = ''
    transcriptRef.current = ''
    hasStartedAnswerRef.current = false
    recognitionErrorRef.current = false
    manualStopRef.current = false

    const recognition = createSpeechRecognition(languages[language].code, {
      onResult: ({ transcript: nextTranscript, isFinal }) => {
        transcriptRef.current = nextTranscript
        setTranscript(nextTranscript)
        if (isFinal && !hasStartedAnswerRef.current) {
          finalTranscriptRef.current = nextTranscript
          answerQuestion(nextTranscript)
        } else if (isFinal) {
          finalTranscriptRef.current = nextTranscript
        }
      },
      onError: (event) => {
        recognitionErrorRef.current = true
        const messages = {
          'not-allowed': 'Microphone access is off. Allow microphone access in your browser settings, then try again.',
          'service-not-allowed': 'Speech recognition is blocked by this browser. You can try a suggested question instead.',
          'no-speech': "I didn't hear anything. Please try again or choose a suggested question.",
          'audio-capture': 'No microphone was found. Check your device, or choose a suggested question.',
        }
        setError(messages[event.error] || 'Speech recognition stopped unexpectedly. Please try again.')
        setState('error')
      },
      onEnd: () => {
        recognitionRef.current = null
        if (manualStopRef.current || recognitionErrorRef.current || hasStartedAnswerRef.current) return
        const finalTranscript = finalTranscriptRef.current.trim()
        if (finalTranscript) answerQuestion(finalTranscript)
        else {
          setState('error')
          setError("I didn't catch that. Please try again or choose a suggested question.")
        }
      },
    })

    if (!recognition) {
      setState('error')
      setError('Voice recognition is not supported in this browser. You can still try a suggested question.')
      return
    }

    recognitionRef.current = recognition
    setState('listening')
    try {
      recognition.start()
    } catch {
      recognitionRef.current = null
      setState('error')
      setError('Could not start the microphone. Please check microphone access and try again.')
    }
  }

  const askSuggestedQuestion = (suggestedQuestion) => {
    stopRecognition()
    hasStartedAnswerRef.current = false
    answerQuestion(suggestedQuestion)
  }

  const resetConversation = () => {
    stopRecognition()
    window.clearTimeout(responseTimerRef.current)
    stopSpeaking()
    hasStartedAnswerRef.current = false
    setState('idle')
    setTranscript('')
    setQuestion('')
    setAnswer(null)
    setConversationContext(null)
    setError('')
    setAudioNotice('')
    setSpeechState('idle')
  }

  const replayAnswer = () => {
    if (!answer) return
    playAnswer(answer.spoken[language], languages[language].code)
  }

  useEffect(() => () => {
    window.clearTimeout(responseTimerRef.current)
    if (recognitionRef.current) recognitionRef.current.abort()
    stopSpeaking()
  }, [])

  return (
    <div className="app-shell">
      <Header
        language={language}
        languages={languages}
        onLanguageChange={(nextLanguage) => {
          if (state === 'listening') {
            stopRecognition()
            setTranscript('')
            transcriptRef.current = ''
            finalTranscriptRef.current = ''
            setState('idle')
          }
          stopSpeaking()
          setSpeechState('idle')
          setAudioNotice('')
          languageRef.current = nextLanguage
          setLanguage(nextLanguage)
          if (answer && question) {
            setAnswer({
              ...answer,
              destination: answer.destinationByLanguage[nextLanguage] || answer.destination,
              response: answer.responseByLanguage[nextLanguage] || answer.response,
            })
          }
        }}
      />

      <main className="main-content">
        <section className="welcome" aria-labelledby="welcome-title">
          <div className="welcome-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> A calmer way to find your way</div>
            <h1 id="welcome-title">Where do you<br className="desktop-break" /> need to go?</h1>
            <p>Ask me anything about finding your way around the hospital.</p>
            <div className="demo-notice">
              <span className="notice-icon" aria-hidden="true">i</span>
              <span><strong>Demo experience.</strong> Sample locations only — not connected to a real hospital.</span>
            </div>
          </div>

          <div className="voice-panel">
            <div className="voice-orbit" aria-hidden="true">
              <span className="orbit-dot orbit-dot-one" />
              <span className="orbit-dot orbit-dot-two" />
              <span className="orbit-dot orbit-dot-three" />
            </div>
            <VoiceButton
              state={state}
              transcript={transcript}
              error={error}
              onClick={startListening}
            />
          </div>
        </section>

        {state === 'processing' && (
          <div className="processing-note" role="status">
            <span className="loading-dots" aria-hidden="true"><i /><i /><i /></span>
            Finding your next step...
          </div>
        )}

        {state === 'answer' && answer && (
          <AnswerCard
            question={question}
            answer={answer}
            audioNotice={audioNotice}
            speechState={speechState}
            onReplay={replayAnswer}
            onRepeat={startListening}
            onClear={resetConversation}
          />
        )}

        <SuggestedQuestions onSelect={askSuggestedQuestion} />
        <HumanHelp onRequestHelp={() => askSuggestedQuestion('Where is the help desk?')} />
      </main>

      <footer className="site-footer">
        <span>Made for the moments when finding your way should feel simple.</span>
        <span className="footer-demo">DEMO DATA ONLY</span>
      </footer>
    </div>
  )
}

export default App
