export async function fetchDirectory(options) {
  const response = await fetch('/api/directory', { cache: 'no-store', signal: AbortSignal.timeout(5000), ...options })
  const data = await response.json()
  if (!response.ok) throw new Error(data.error || 'The directory is unavailable.')
  return data
}
