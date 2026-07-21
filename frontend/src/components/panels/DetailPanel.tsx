import type { PreviewCafe } from '../../types'

export function DetailPanel({
  cafe,
  onBack,
}: {
  cafe: PreviewCafe
  onBack: () => void
}) {
  return (
    <div className="p-5" data-testid="panel-detail">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 text-sm font-bold text-stone-600 hover:text-stone-900"
      >
        ← 이전 목록으로
      </button>

      <span className="rounded bg-stone-100 px-2 py-1 text-xs text-stone-600">
        개발용 예시 상세
      </span>
      <h1 className="mt-3 [overflow-wrap:anywhere] text-2xl font-black leading-8">
        {cafe.name}
      </h1>
      <p className="mt-2 text-sm font-bold">{cafe.distanceMeters}m</p>

      <section className="mt-6 border-t border-stone-200 pt-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-black">기본 장소 정보</h2>
          <span className="rounded-full bg-stone-900 px-2.5 py-1 text-[11px] font-bold text-white">
            카카오 출처 구조
          </span>
        </div>
        <dl className="space-y-3 text-sm">
          <div>
            <dt className="text-xs text-stone-500">주소</dt>
            <dd className="mt-1 [overflow-wrap:anywhere] leading-6">{cafe.address}</dd>
          </div>
          <div>
            <dt className="text-xs text-stone-500">카테고리</dt>
            <dd className="mt-1">{cafe.category}</dd>
          </div>
        </dl>
        <button
          type="button"
          disabled
          className="mt-4 w-full cursor-not-allowed rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm font-bold text-stone-400"
        >
          카카오맵 원본 링크 · 추후 연결
        </button>
      </section>

      <section className="mt-6 border-t border-stone-200 pt-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-black">네이버 장소 정보</h2>
          <span className="rounded-full border border-stone-300 px-2.5 py-1 text-[11px] font-bold text-stone-600">
            네이버 출처 구조
          </span>
        </div>
        <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 p-4 text-xs leading-5 text-stone-600">
          상세 진입 시 지연 요청할 영역이다. Issue #9에서는 장소 매칭, 정보 요청,
          외부 링크 연결을 수행하지 않는다.
        </div>
        <button
          type="button"
          disabled
          className="mt-4 w-full cursor-not-allowed rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm font-bold text-stone-400"
        >
          네이버 장소 링크 · 매칭 성공 시 제공
        </button>
      </section>

      <p className="mt-6 rounded-xl bg-stone-100 p-4 text-xs leading-5 text-stone-600">
        리뷰와 평점은 직접 수집하지 않으며, 검증되지 않은 카페 속성을 표시하지
        않는다.
      </p>
    </div>
  )
}
