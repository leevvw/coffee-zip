import { useEffect, useState } from 'react'

import { checkApiHealth } from './services/api'

type ConnectionStatus = 'checking' | 'connected' | 'disconnected'

const statusLabel: Record<ConnectionStatus, string> = {
  checking: '백엔드 연결 확인 중',
  connected: '백엔드 연결 완료',
  disconnected: '백엔드 연결 실패',
}

const statusStyle: Record<ConnectionStatus, string> = {
  checking: 'bg-stone-800 text-stone-300',
  connected: 'bg-emerald-400 text-stone-950',
  disconnected: 'bg-red-400 text-stone-950',
}

function App() {
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>('checking')

  useEffect(() => {
    const controller = new AbortController()

    void checkApiHealth(controller.signal)
      .then(() => {
        setConnectionStatus('connected')
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }

        setConnectionStatus('disconnected')
      })

    return () => {
      controller.abort()
    }
  }, [])

  return (
    <main className="grid min-h-screen place-items-center bg-stone-950 px-6 text-stone-100">
      <section className="max-w-xl text-center">
        <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-amber-400">
          COFFEE.ZIP
        </p>

        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          내 취향에 맞는 카페를 찾아보세요
        </h1>

        <p className="mt-5 text-lg leading-8 text-stone-400">
          현재 위치에서 2km 이내의 카페를 탐색하고 목적과 취향에 맞게
          추천합니다.
        </p>

        <div
          className={`mt-8 inline-flex rounded-full px-5 py-2 text-sm font-semibold ${statusStyle[connectionStatus]}`}
        >
          {statusLabel[connectionStatus]}
        </div>
      </section>
    </main>
  )
}

export default App