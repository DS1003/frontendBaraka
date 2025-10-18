export async function apiFetch(path: string, options?: RequestInit) {
  const token = (typeof window !== 'undefined') ? localStorage.getItem('auth_token') : null
  const opts: RequestInit = Object.assign({}, options || {})
  const headers = Object.assign({}, (opts.headers as Record<string, string>) || {})
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }
  // Ensure JSON header for POST/PUT when body is present and header not set
  if ((opts as any).body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json'
  }
  opts.headers = headers

  const res = await fetch(path, opts)
  return res
}

export async function jsonFetch(path: string, options?: RequestInit) {
  const res = await apiFetch(path, options)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    const err = new Error(`HTTP ${res.status}${text ? ` - ${text}` : ''}`)
    throw err
  }
  try {
    return await res.json()
  } catch (e) {
    return null
  }
}
