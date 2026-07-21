import type { PreviewCafe } from '../../types'
import { CafeCard } from '../CafeCard'

interface ListPanelProps {
  cafes: PreviewCafe[]
  selectedCafeId: string
  onCafeSelect: (cafeId: string) => void
  onRecommend: () => void
}

export function ListPanel({
  cafes,
  selectedCafeId,
  onCafeSelect,
  onRecommend,
}: ListPanelProps) {
  return (
    <div className="p-5" data-testid="panel-list">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-xl font-black tracking-tight">주변 카페</h1>
          <p className="mt-1 text-xs text-stone-500">
            반경 2km · 거리순 · 개발용 예시 데이터
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-stone-100 px-2.5 py-1 text-xs font-bold">
          {cafes.length}곳
        </span>
      </div>

      <button
        type="button"
        onClick={onRecommend}
        className="mt-5 w-full rounded-xl bg-stone-900 px-4 py-3 text-sm font-bold text-white hover:bg-stone-700"
      >
        내 취향으로 추천받기
      </button>

      <div className="mt-5 space-y-3">
        {cafes.map((cafe) => (
          <CafeCard
            key={cafe.id}
            cafe={cafe}
            isSelected={cafe.id === selectedCafeId}
            onSelect={() => onCafeSelect(cafe.id)}
          />
        ))}
      </div>
    </div>
  )
}
