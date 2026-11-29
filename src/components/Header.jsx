function BrandMark() {
  return (
    <svg viewBox="0 0 42 42" className="brand-mark" role="img" aria-label="Agla-Kadam">
      <rect x="1" y="1" width="40" height="40" rx="14" fill="currentColor" />
      <path d="M21 10v22M10 21h22" stroke="#f8f8f3" strokeWidth="3" strokeLinecap="round" />
      <circle cx="21" cy="21" r="7" fill="none" stroke="#c7e4d3" strokeWidth="2" />
      <circle cx="21" cy="21" r="2" fill="#c7e4d3" />
    </svg>
  )
}

function Header({ language, languages, onLanguageChange }) {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Agla-Kadam home">
        <BrandMark />
        <span className="brand-copy">
          <strong>agla-kadam</strong>
          <small>Hospital navigation, made simple</small>
        </span>
      </a>
      <div className="header-controls">
        <span className="demo-pill"><span /> DEMO</span>
        <label className="language-select">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h9M7.5 3v2m-2 2c1 2.2 2.8 4 5.2 5M11 7c-.8 2.5-2.7 4.7-5.8 6M12 16l2.4-6 2.6 6m-4.2-1h3.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="sr-only">Choose language</span>
          <select
            value={language}
            onChange={(event) => onLanguageChange(event.target.value)}
            aria-label="Choose language"
          >
            {Object.entries(languages).map(([key, item]) => (
              <option key={key} value={key}>{item.label}</option>
            ))}
          </select>
          <svg className="select-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </label>
      </div>
    </header>
  )
}

export default Header
