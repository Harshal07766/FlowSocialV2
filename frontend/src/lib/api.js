// Use relative API base by default. In development Vite proxies these
// requests to the backend; in production the frontend will be served from
// the same origin so relative paths work.
const API_BASE = import.meta.env.VITE_API_BASE || ''

export async function recommendFromText(text) {
  const res = await fetch(`${API_BASE}/recommend-text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  })
  if (!res.ok) {
    const msg = await res.text()
    throw new Error(msg || `HTTP ${res.status}`)
  }
  return res.json()
}
