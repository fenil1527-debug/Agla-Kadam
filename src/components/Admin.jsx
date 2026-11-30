import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { checkpoints, routeKey } from '../data/hospitalData.js'
import { fetchDirectory } from '../utils/directoryApi.js'

const languages = { en: 'English', hi: 'Hindi', gu: 'Gujarati' }

function CheckpointCodes() {
  const [codes, setCodes] = useState([])
  const [error, setError] = useState(false)
  useEffect(() => {
    let active = true
    Promise.all(checkpoints.map(async ({ id, name }) => {
      const link = new URL('/', window.location.origin)
      link.searchParams.set('at', id)
      const image = await QRCode.toDataURL(link.href, { width: 160, margin: 2 })
      return { id, name: name.en, image, link: link.href }
    })).then((results) => {
      if (active) setCodes(results)
    }).catch(() => {
      if (active) setError(true)
    })
    return () => { active = false }
  }, [])

  return (
    <section className="staff-panel qr-panel" aria-labelledby="qr-title">
      <h2 id="qr-title">Checkpoint QR codes</h2>
      <p>For phone scanning, open this page from a network address the phone can reach. Codes use this page’s address.</p>
      {error && <p role="alert">The QR codes couldn’t be generated. Open the staff page again to retry.</p>}
      <ul className="qr-list">
        {codes.map(({ id, name, image, link }) => (
          <li key={id}>
            <img alt={`QR code for ${name}`} src={image} width="160" height="160" />
            <a href={link}>{name}</a>
            <a href={image} download={`agla-kadam-${id}.png`}>Download QR</a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function LocalizedFields({ label, name, values, maxLength, required }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="localized-fields">
        {Object.entries(languages).map(([key, description]) => (
          <label className="field" key={key}>
            {description}
            <input name={`${name}-${key}`} defaultValue={values[key]} maxLength={maxLength} required={required} />
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function StaffEditor({ directory, onUpdate, onReload }) {
  const [destinationId, setDestinationId] = useState(directory.destinations[0].id)
  const [checkpoint, setCheckpoint] = useState(checkpoints[0].id)
  const [status, setStatus] = useState(null)
  const [saving, setSaving] = useState(false)
  const destination = directory.destinations.find(({ id }) => id === destinationId)
  const unavailable = directory.unavailableRoutes.includes(routeKey(checkpoint, destinationId))

  async function save(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const read = (name) => Object.fromEntries(Object.keys(languages).map((key) => [key, form.get(`${name}-${key}`)]))
    setSaving(true)
    setStatus(null)
    try {
      const updated = await fetchDirectory({
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${form.get('password')}` },
        body: JSON.stringify({
          version: directory.version,
          destination: { id: destinationId, name: read('name'), hours: read('hours') },
          checkpoint,
          routeUnavailable: form.has('unavailable'),
          notice: read('notice'),
          verifier: form.get('verifier'),
        }),
      })
      onUpdate(updated)
      setStatus({ message: 'Saved. New patient questions will use these updates.' })
    } catch (error) {
      setStatus({ error: true, message: error.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="staff-panel" aria-labelledby="editor-title">
      <h2 id="editor-title">Update the demo directory</h2>
      <p>Last verified by <strong>{directory.verification.verifier}</strong> on {new Date(directory.verification.date).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST. Owner is {directory.verification.owner}.</p>
      <p>Choose a destination and checkpoint before editing. The password for a keyless local run appears in the server logs.</p>
      <form className="staff-editor" onSubmit={save}>
        <div className="localized-fields">
          <label className="field">
            Destination
            <select value={destinationId} onChange={(event) => setDestinationId(event.target.value)} disabled={saving}>
              {directory.destinations.map(({ id, name }) => <option key={id} value={id}>{name.en}</option>)}
            </select>
          </label>
          <label className="field">
            Route starting point
            <select value={checkpoint} onChange={(event) => setCheckpoint(event.target.value)} disabled={saving}>
              {checkpoints.map(({ id, name }) => <option key={id} value={id}>{name.en}</option>)}
            </select>
          </label>
        </div>
        <LocalizedFields key={`name-${destinationId}-${directory.version}`} label="Destination name" name="name" values={destination.name} maxLength={100} required />
        <LocalizedFields key={`hours-${destinationId}-${directory.version}`} label="Service hours (blank if unknown)" name="hours" values={destination.hours} maxLength={160} />
        <label className="check-field">
          <input key={`${checkpoint}-${destinationId}-${directory.version}`} name="unavailable" type="checkbox" defaultChecked={unavailable} />
          Mark this route unavailable
        </label>
        <LocalizedFields key={`notice-${directory.version}`} label="Temporary notice (blank to remove)" name="notice" values={directory.notice} maxLength={300} />
        <div className="localized-fields">
          <label className="field">
            Verified by
            <input name="verifier" required maxLength={100} />
          </label>
          <label className="field">
            Admin password
            <input name="password" type="password" required autoComplete="current-password" />
          </label>
        </div>
        <div className="answer-actions">
          <button type="submit" className="action-button action-primary" disabled={saving}>{saving ? 'Saving…' : 'Save updates'}</button>
          <button type="button" className="action-button" onClick={onReload} disabled={saving}>Reload directory</button>
        </div>
        {status && <p role={status.error ? 'alert' : 'status'}>{status.message}</p>}
      </form>
    </section>
  )
}

export default function Admin() {
  const [directory, setDirectory] = useState(null)
  const [error, setError] = useState('')
  const [reload, setReload] = useState(0)
  useEffect(() => {
    let active = true
    fetchDirectory().then((data) => {
      if (active) setDirectory(data)
    }).catch(() => {
      if (active) setError('Staff settings are unavailable. Check that the app server is running and try again.')
    })
    return () => { active = false }
  }, [reload])

  function reloadDirectory() {
    setError('')
    setDirectory(null)
    setReload((value) => value + 1)
  }

  return (
    <main className="app-shell staff-page">
      <a href="/">Back to the patient guide</a>
      <h1>Demo staff settings</h1>
      {error && (
        <div role="alert">
          <p>{error}</p>
          <button type="button" className="action-button" onClick={reloadDirectory}>Try again</button>
        </div>
      )}
      {!directory && !error && <p role="status">Loading the directory…</p>}
      {directory && <StaffEditor directory={directory} onUpdate={setDirectory} onReload={reloadDirectory} />}
      <CheckpointCodes />
    </main>
  )
}
