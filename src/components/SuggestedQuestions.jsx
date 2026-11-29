const questions = [
  { icon: '↗', label: 'Registration kahan hai?' },
  { icon: '⌕', label: 'Where is the X-ray?' },
  { icon: '+', label: 'Blood test kahan hoga?' },
  { icon: '→', label: 'What should I do next?' },
]

function SuggestedQuestions({ onSelect }) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <div className="suggestions-heading">
        <h2 id="suggestions-title">Not sure what to ask?</h2>
        <p>Try one of these</p>
      </div>
      <div className="suggestion-list">
        {questions.map(({ icon, label }) => (
          <button type="button" className="suggestion-button" key={label} onClick={() => onSelect(label)}>
            <span aria-hidden="true">{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}

export default SuggestedQuestions
