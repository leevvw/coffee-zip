const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

export async function checkApiHealth(signal?: AbortSignal): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/health`, {
    signal,
  })

  if (!response.ok) {
    throw new Error(`Health check failed: ${response.status}`)
  }

  const data: { status?: string } = await response.json()

  if (data.status !== 'ok') {
    throw new Error('Unexpected health check response')
  }
}