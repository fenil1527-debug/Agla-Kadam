function MicIcon() {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true">
      <rect x="10" y="3" width="8" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M6.5 13.5a7.5 7.5 0 0 0 15 0M14 21v4m-4 0h8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function VoiceButton({ listening, pending, error, copy, onClick }) {
  return (
    <div className={`voice-content ${listening ? 'is-listening' : ''} ${pending ? 'is-processing' : ''}`}>
      <button
        className="mic-button"
        type="button"
        onClick={onClick}
        disabled={pending}
        aria-label={listening ? copy.stop : copy.voice}
        aria-pressed={listening}
      >
        {pending
          ? <span className="mic-spinner" aria-hidden="true" />
          : <MicIcon />}
      </button>
      <p className="voice-label" aria-live="polite">{listening ? copy.listening : copy.voice}</p>
      <p className="voice-hint">{listening ? copy.stop : copy.review}</p>
      {error && <div className="voice-error" role="alert">{error}</div>}
    </div>
  )
}

export default VoiceButton
