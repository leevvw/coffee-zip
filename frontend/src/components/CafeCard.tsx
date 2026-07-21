import type { PreviewCafe } from '../types'

interface CafeCardProps {
  cafe: PreviewCafe
  isSelected: boolean
  rank?: number
  showReason?: boolean
  onSelect: () => void
}

export function CafeCard({
  cafe,
  isSelected,
  rank,
  showReason = false,
  onSelect,
}: CafeCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`block w-full rounded-xl border p-4 text-left transition ${
        isSelected
          ? 'border-stone-900 bg-stone-100 ring-1 ring-stone-900'
          : 'border-stone-200 bg-white hover:border-stone-400 hover:bg-stone-50'
      }`}
    >
      <div className="flex min-w-0 items-start gap-3">
        {rank !== undefined && (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-900 text-xs font-bold text-white">
            {rank}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <strong className="block [overflow-wrap:anywhere] text-[15px] leading-5">
            {cafe.name}
          </strong>
          <p className="mt-1 [overflow-wrap:anywhere] text-xs leading-5 text-stone-500">
            {cafe.address}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-stone-800">
              {cafe.distanceMeters < 1000
                ? `${cafe.distanceMeters}m`
                : `${(cafe.distanceMeters / 1000).toFixed(2)}km`}
            </span>
            <span className="rounded bg-stone-100 px-2 py-1 text-stone-600">
              {cafe.category}
            </span>
          </div>
          {showReason && (
            <p className="mt-3 border-t border-stone-200 pt-3 [overflow-wrap:anywhere] text-xs leading-5 text-stone-700">
              {cafe.recommendationReason}
            </p>
          )}
        </div>
      </div>
    </button>
  )
}
