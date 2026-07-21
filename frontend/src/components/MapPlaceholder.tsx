import type { PreviewCafe } from '../types'

interface MapPlaceholderProps {
  cafes: PreviewCafe[]
  selectedCafeId: string
  isLoading: boolean
  onCafeSelect: (cafeId: string) => void
}

export function MapPlaceholder({
  cafes,
  selectedCafeId,
  isLoading,
  onCafeSelect,
}: MapPlaceholderProps) {
  return (
    <section
      aria-label="지도 플레이스홀더"
      className="map-placeholder relative min-w-0 flex-1 overflow-hidden"
      data-testid="map-placeholder"
    >
      <div className="absolute left-1/2 top-5 z-20 -translate-x-1/2">
        <button
          type="button"
          className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-bold shadow-lg"
          title="Issue #9에서는 실제 재검색을 수행하지 않는다"
        >
          이 지역 검색
        </button>
      </div>

      <div className="absolute left-5 top-5 z-10 max-w-[260px] rounded-xl border border-dashed border-stone-400 bg-white/95 p-4 shadow-sm">
        <strong className="block text-sm">지도 플레이스홀더</strong>
        <p className="mt-1 text-xs leading-5 text-stone-600">
          네이버 Dynamic Map SDK는 아직 연결하지 않았다. 마커 위치도 UI 검증용
          예시이다.
        </p>
      </div>

      <div className="absolute left-[49%] top-[44%] h-4 w-4 rounded-full border-[3px] border-white bg-stone-900 shadow-[0_0_0_2px_#292524]" />

      {cafes.map((cafe, index) => {
        const isSelected = cafe.id === selectedCafeId
        return (
          <button
            key={cafe.id}
            type="button"
            aria-label={`${cafe.name} 마커`}
            aria-pressed={isSelected}
            onClick={() => onCafeSelect(cafe.id)}
            style={{
              left: `${cafe.markerPosition.x}%`,
              top: `${cafe.markerPosition.y}%`,
            }}
            className={`absolute z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-full items-center justify-center rounded-full rounded-bl-md border-2 shadow-md transition ${
              isSelected
                ? 'scale-110 border-stone-900 bg-stone-900 text-white'
                : 'border-stone-700 bg-white text-stone-900 hover:scale-105'
            }`}
          >
            <span className="text-xs font-black">{index + 1}</span>
          </button>
        )
      })}

      {isLoading && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-stone-200/75 backdrop-blur-[1px]">
          <div className="rounded-xl border border-stone-300 bg-white px-6 py-4 text-sm font-bold shadow-lg">
            지도와 카페 위치를 준비하는 중…
          </div>
        </div>
      )}

      <div className="absolute bottom-5 right-5 rounded-lg bg-white/90 px-3 py-2 text-[11px] text-stone-500 shadow-sm">
        개발용 정적 지도 · 외부 SDK 호출 없음
      </div>
    </section>
  )
}
