function AnswerCard({
  question, answer, copy, speechState, hasCheckpoint, choices, language,
  onReplay, onSimplify, onNext, onConfirm, onChangeStart, onChoose,
}) {
  return (
    <section className="answer-card" aria-labelledby="answer-title">
      <div role="status">
        {question && <p className="answer-question">{copy.asked} “{question}”</p>}
        <h2 id="answer-title">{answer.destination}</h2>
        <p className="answer-copy">{answer.response}</p>
        {answer.steps.length > 0 && (
          <ol className="route-steps" start={answer.stepNumber}>
            {answer.steps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        )}
      </div>
      <div className="answer-actions">
        {answer.id === 'confirm' && hasCheckpoint && (
          <button type="button" className="action-button action-primary" onClick={onConfirm}>{copy.confirm}</button>
        )}
        {['confirm', 'location'].includes(answer.id) && (
          <button type="button" className="action-button" onClick={onChangeStart}>{copy.changeStart}</button>
        )}
        {choices?.map(({ id, name }) => (
          <button type="button" className="action-button" key={id} onClick={() => onChoose(id)}>{name[language]}</button>
        ))}
        <button type="button" className="action-button" onClick={onReplay} disabled={speechState === 'loading'}>{copy.listen}</button>
        {answer.canSimplify && <button type="button" className="action-button" onClick={onSimplify}>{copy.simplify}</button>}
        {answer.hasNextStep && <button type="button" className="action-button" onClick={onNext}>{copy.next}</button>}
      </div>
      {speechState === 'loading' && <p className="speech-status" role="status">{copy.preparing}</p>}
      {speechState === 'speaking' && <p className="speech-status" role="status">{copy.speaking}</p>}
      {speechState === 'error' && <p className="audio-notice" role="status">{copy.voiceUnavailable}</p>}
    </section>
  )
}

export default AnswerCard
