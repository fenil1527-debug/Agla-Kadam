function MicIcon() {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true">
      <rect x="10" y="3" width="8" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M6.5 13.5a7.5 7.5 0 0 0 15 0M14 21v4m-4 0h8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function VoiceButton({ state, transcript, error, onClick }) {
  const isListening = state === 'listening'
  const isProcessing = state === 'processing'
  const buttonLabel = 'Tap to speak'

  return (
    <div className={`voice-content ${isListening ? 'is-listening' : ''} ${isProcessing ? 'is-processing' : ''}`}>
      <button
        className="mic-button"
        type="button"
        onClick={onClick}
        disabled={isProcessing}
        aria-label={isListening ? 'Stop listening' : isProcessing ? 'Finding your next step' : 'Start voice question'}
        aria-pressed={isListening}
      >
        {isProcessing
          ? <span className="mic-spinner" aria-hidden="true" />
          : <MicIcon />}
      </button>
      <p className="voice-label" aria-live="polite">
        {isListening ? 'Listening...' : isProcessing ? 'One moment' : state === 'answer' ? 'Ready for another question' : 'Tap to speak'}
      </p>
      <p className="voice-hint">
        {isListening ? 'Tap the microphone to finish' : isProcessing ? 'Finding your next step...' : 'Ask in your own language'}
      </p>

      {isListening && transcript && (
        <div className="live-transcript" aria-live="polite">
          <span>HEARD SO FAR</span>
          <p>“{transcript}”</p>
        </div>
      )}
      {state === 'error' && (
        <div className="voice-error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={onClick}>Try voice again</button>
        </div>
      )}
      {!isListening && !isProcessing && state !== 'error' && (
        <span className="voice-caption">{buttonLabel}</span>
      )}
    </div>
  )
}

export default VoiceButton
