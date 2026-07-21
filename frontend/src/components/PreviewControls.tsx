import type { PanelMode } from '../types'

const previewModes: Array<{ mode: PanelMode; label: string }> = [
  { mode: 'list', label: '목록' },
  { mode: 'preferences', label: '선호도' },
  { mode: 'recommendations', label: '추천' },
  { mode: 'detail', label: '상세' },
  { mode: 'loading', label: '로딩' },
  { mode: 'empty', label: '결과 없음' },
  { mode: 'error', label: '오류' },
]

interface PreviewControlsProps {
  currentMode: PanelMode
  onModeChange: (mode: PanelMode) => void
}

export function PreviewControls({
  currentMode,
  onModeChange,
}: PreviewControlsProps) {
  return (
    <section className="shrink-0 border-b border-dashed border-amber-300 bg-amber-50 px-5 py-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <strong className="text-xs text-amber-950">개발 미리보기 전용</strong>
        <span className="text-[11px] text-amber-800">실제 서비스 기능 아님</span>
      </div>
      <div className="flex flex-wrap gap-1.5" aria-label="미리보기 상태 선택">
        {previewModes.map(({ mode, label }) => (
          <button
            key={mode}
            type="button"
            aria-pressed={currentMode === mode}
            onClick={() => onModeChange(mode)}
            className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition ${
              currentMode === mode
                ? 'border-stone-900 bg-stone-900 text-white'
                : 'border-amber-300 bg-white text-stone-700 hover:border-stone-500'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}
