function SuggestedQuestions({ heading, questions, onSelect }) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <div className="suggestions-heading">
        <h2 id="suggestions-title">{heading}</h2>
      </div>
      <div className="suggestion-list">
        {questions.map((question) => (
          <button type="button" className="suggestion-button" key={question} onClick={() => onSelect(question)}>
            {question}
          </button>
        ))}
      </div>
    </section>
  )
}

export default SuggestedQuestions
