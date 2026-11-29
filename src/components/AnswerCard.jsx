function AnswerCard({ question, answer, audioNotice, speechState, onReplay, onRepeat, onClear }) {
  return (
    <section className="answer-card" aria-labelledby="answer-title" aria-live="polite">
      <div className="answer-topline">
        <div className="answer-label"><span /> YOUR NEXT STEP <span className="demo-tag">DEMO</span></div>
        <button className="icon-button close-answer" type="button" onClick={onClear} aria-label="Clear answer">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>
        </button>
      </div>
      {question && <p className="answer-question">You asked: “{question}”</p>}
      <h2 id="answer-title">{answer.destination}</h2>
      <p className="answer-copy">{answer.response}</p>
      <div className="answer-actions">
        <button type="button" className="action-button action-primary" onClick={onReplay} disabled={speechState === 'loading'}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8v4h3l4 3V5L6 8H3Zm10.5-1.5a5 5 0 0 1 0 7m2-9a8 8 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Listen again
        </button>
        <button type="button" className="action-button" onClick={onRepeat}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 8a6 6 0 0 0-10.2-3L4 7m0-4v4h4m-4 5a6 6 0 0 0 10.2 3L16 13m0 4v-4h-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Ask again
        </button>
        <button type="button" className="action-button action-clear" onClick={onClear}>New question</button>
      </div>
      {speechState === 'loading' && <p className="speech-status" role="status">Preparing the selected language voice…</p>}
      {speechState === 'speaking' && <p className="speech-status" role="status">Speaking the answer…</p>}
      {audioNotice && <p className="audio-notice" role="status">{audioNotice}</p>}
      <p className="answer-disclaimer">Sample direction for demo purposes only. Confirm all locations with hospital staff.</p>
    </section>
  )
}

export default AnswerCard
