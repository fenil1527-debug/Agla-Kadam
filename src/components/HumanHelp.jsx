function HumanHelp({ label, onRequestHelp }) {
  return (
    <aside className="human-help">
      <div className="help-symbol" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M4 13v-2a8 8 0 0 1 16 0v2m-16-1H3v5h4v-5H4Zm16 0h1v5h-4v-5h3ZM17 19c-.8 1.2-2.3 2-5 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
      <button type="button" onClick={onRequestHelp}>
        {label}
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </aside>
  )
}

export default HumanHelp
