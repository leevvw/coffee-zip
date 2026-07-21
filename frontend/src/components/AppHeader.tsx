import type { ConnectionStatus } from '../types'

const connectionLabels: Record<ConnectionStatus, string> = {
  checking: '백엔드 확인 중',
  connected: '백엔드 연결됨',
  disconnected: '백엔드 미연결',
}

export function AppHeader({
  connectionStatus,
}: {
  connectionStatus: ConnectionStatus
}) {
  return (
    <header className="flex h-[72px] shrink-0 items-center border-b border-stone-300 bg-white px-7">
      <div className="w-[372px] shrink-0">
        <span className="text-[22px] font-black tracking-[-0.04em]">
          coffee.zip
        </span>
      </div>

      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span className="text-sm text-stone-500">현재 검색 위치</span>
        <strong className="max-w-[420px] truncate text-sm">서울숲 인근</strong>
        <button
          type="button"
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold hover:bg-stone-50"
          title="Issue #9에서는 실제 위치 변경을 수행하지 않는다"
        >
          위치 변경
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs text-stone-500">
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${connectionStatus === 'connected' ? 'bg-emerald-500' : connectionStatus === 'checking' ? 'bg-amber-500' : 'bg-stone-400'}`}
        />
        {connectionLabels[connectionStatus]}
      </div>
    </header>
  )
}
