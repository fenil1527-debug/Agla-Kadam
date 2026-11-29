function HumanHelp({ onRequestHelp }) {
  return (
    <aside className="human-help">
      <div className="help-symbol" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M4 13v-2a8 8 0 0 1 16 0v2m-16-1H3v5h4v-5H4Zm16 0h1v5h-4v-5h3ZM17 19c-.8 1.2-2.3 2-5 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <div className="help-copy">
        <h2>Need human help?</h2>
        <p>Ask our hospital help desk for assistance.</p>
      </div>
      <button type="button" onClick={onRequestHelp} aria-label="Show demo directions to the help desk">
        Find the help desk
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </aside>
  )
}

export default HumanHelp
