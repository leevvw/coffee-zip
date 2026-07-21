import type { PreviewCafe } from '../../types'
import { CafeCard } from '../CafeCard'

interface RecommendationsPanelProps {
  cafes: PreviewCafe[]
  selectedCafeId: string
  onCafeSelect: (cafeId: string) => void
  onEdit: () => void
  onShowAll: () => void
}

export function RecommendationsPanel({
  cafes,
  selectedCafeId,
  onCafeSelect,
  onEdit,
  onShowAll,
}: RecommendationsPanelProps) {
  return (
    <div className="p-5" data-testid="panel-recommendations">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-black">내 취향 추천</h1>
          <p className="mt-1 text-xs text-stone-500">순위와 확인 가능한 근거</p>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="shrink-0 rounded-lg border border-stone-300 px-3 py-2 text-xs font-bold hover:bg-stone-50"
        >
          선호 수정
        </button>
      </div>

      <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-950">
        현재 보강 데이터가 없어 개발용 거리 정보를 기준으로 순서를 표시한다.
        숫자 추천 점수는 제공하지 않는다.
      </div>

      <div className="mt-5 space-y-3">
        {cafes.slice(0, 4).map((cafe, index) => (
          <CafeCard
            key={cafe.id}
            cafe={cafe}
            rank={index + 1}
            showReason
            isSelected={cafe.id === selectedCafeId}
            onSelect={() => onCafeSelect(cafe.id)}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onShowAll}
        className="mt-5 w-full rounded-xl border border-stone-300 px-4 py-3 text-sm font-bold hover:bg-stone-50"
      >
        거리순 전체 목록 보기
      </button>
    </div>
  )
}
