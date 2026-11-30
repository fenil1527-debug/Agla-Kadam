import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { createReadStream, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { demoDirectory, demoRoutes } from '../src/data/hospitalData.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const dataFile = resolve(root, 'data', 'state', 'directory.json')
const dist = resolve(root, 'dist')
const port = 3000
const password = process.env.ADMIN_PASSWORD || randomBytes(8).toString('hex')
const digest = (value) => createHash('sha256').update(value).digest()
const passwordDigest = digest(password)
const languages = ['en', 'hi', 'gu']
let directory = demoDirectory

try {
  directory = JSON.parse(readFileSync(dataFile, 'utf8'))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

function localized(value, maxLength, required = false) {
  return Object.fromEntries(languages.map((language) => {
    const text = value?.[language]
    if (typeof text !== 'string' || text.length > maxLength || (required && !text.trim())) {
      throw new Error(`Provide valid text for ${language} (up to ${maxLength} characters).`)
    }
    return [language, text.trim()]
  }))
}

function updateDirectory(input) {
  const { destination, checkpoint, routeUnavailable, notice, verifier, version } = input
  if (version !== directory.version) return null
  const original = directory.destinations.find(({ id }) => id === destination?.id)
  const key = `${checkpoint}:${destination?.id}`
  if (!original || !Object.hasOwn(demoRoutes, key) || typeof routeUnavailable !== 'boolean') {
    throw new Error('Choose a valid destination and checkpoint.')
  }
  if (typeof verifier !== 'string' || !verifier.trim() || verifier.length > 100) {
    throw new Error('Enter a verifier name of up to 100 characters.')
  }

  const updated = {
    ...original,
    name: localized(destination.name, 100, true),
    hours: localized(destination.hours, 160),
  }
  const unavailableRoutes = directory.unavailableRoutes.filter((route) => route !== key)
  if (routeUnavailable) unavailableRoutes.push(key)

  return {
    version: directory.version + 1,
    destinations: directory.destinations.map((item) => item.id === updated.id ? updated : item),
    unavailableRoutes,
    notice: localized(notice, 300),
    verification: {
      ...directory.verification,
      verifier: verifier.trim(),
      date: new Date().toISOString(),
    },
  }
}

function json(response, status, body) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  response.end(JSON.stringify(body))
}

async function directoryApi(request, response) {
  if (request.method === 'GET') return json(response, 200, directory)
  if (request.method !== 'PUT') return json(response, 405, { error: 'Method not allowed.' })

  const auth = request.headers.authorization || ''
  if (!auth.startsWith('Bearer ') || !timingSafeEqual(digest(auth.slice(7)), passwordDigest)) {
    return json(response, 401, { error: 'Enter the correct admin password.' })
  }
  let updated
  try {
    let body = ''
    for await (const chunk of request.setEncoding('utf8')) {
      body += chunk
      if (body.length > 8192) return json(response, 413, { error: 'Update is too large.' })
    }
    updated = updateDirectory(JSON.parse(body))
  } catch (error) {
    return json(response, 400, { error: error instanceof SyntaxError ? 'Invalid update.' : error.message })
  }
  if (!updated) return json(response, 409, { error: 'The directory changed. Reload the admin page and try again.' })

  mkdirSync(dirname(dataFile), { recursive: true })
  const temporary = `${dataFile}.tmp`
  writeFileSync(temporary, JSON.stringify(updated, null, 2), { mode: 0o600 })
  renameSync(temporary, dataFile)
  directory = updated
  return json(response, 200, directory)
}

const assetTypes = { js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', png: 'image/png' }

const server = createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://localhost')
    if (pathname === '/api/directory') return await directoryApi(request, response)
    if (request.method !== 'GET') return json(response, 405, { error: 'Method not allowed.' })

    const page = ['/', '/admin', '/admin/'].includes(pathname)
    const asset = pathname.match(/^\/assets\/[\w-]+\.(js|css|svg|png)$/)
    if (!page && !asset) return json(response, 404, { error: 'Not found.' })

    const file = resolve(dist, page ? 'index.html' : pathname.slice(1))
    const stream = createReadStream(file)
    stream.once('error', () => json(response, 404, { error: 'App not built. Run npm run build first.' }))
    stream.once('open', () => {
      response.writeHead(200, {
        'Content-Type': page ? 'text/html; charset=utf-8' : assetTypes[asset[1]],
        'Cache-Control': page ? 'no-cache' : 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      })
      stream.pipe(response)
    })
    response.once('close', () => stream.destroy())
  } catch (error) {
    console.error(error)
    if (!response.headersSent) json(response, 500, { error: 'Unable to save the directory.' })
  }
})

server.listen(port, '0.0.0.0', () => {
  console.log(`Agla-Kadam is available at http://localhost:${port}`)
  if (!process.env.ADMIN_PASSWORD) console.log(`Temporary demo admin password: ${password}`)
})
