type StatusMode = 'loading' | 'empty' | 'error'

const statusContent: Record<
  StatusMode,
  { symbol: string; title: string; description: string }
> = {
  loading: {
    symbol: '…',
    title: '주변 카페를 찾는 중',
    description: '별도 화면으로 이동하지 않고 패널 안에서 진행 상태를 표시한다.',
  },
  empty: {
    symbol: '0',
    title: '주변 카페가 없어요',
    description: '반경 2km 안에서 검색 결과를 찾지 못한 상태의 예시이다.',
  },
  error: {
    symbol: '!',
    title: '카페 정보를 불러오지 못했어요',
    description: '잠시 후 다시 시도하거나 검색 위치를 변경해 주세요.',
  },
}

export function StatusPanel({
  mode,
  onRetry,
}: {
  mode: StatusMode
  onRetry?: () => void
}) {
  const content = statusContent[mode]

  return (
    <div className="p-5" data-testid={`panel-${mode}`}>
      {mode === 'loading' && (
        <div aria-hidden="true" className="space-y-3">
          <div className="mb-5 h-7 w-44 animate-pulse rounded bg-stone-200" />
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-xl border border-stone-200 bg-stone-100"
            />
          ))}
        </div>
      )}

      <div className={mode === 'loading' ? 'mt-6' : 'pt-36 text-center'}>
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-stone-400 text-2xl font-black">
          {content.symbol}
        </div>
        <h1 className="mt-5 text-xl font-black">{content.title}</h1>
        <p className="mx-auto mt-2 max-w-[300px] [overflow-wrap:anywhere] text-sm leading-6 text-stone-600">
          {content.description}
        </p>

        {mode !== 'loading' && (
          <div className="mt-6 flex justify-center gap-2">
            <button
              type="button"
              onClick={onRetry}
              className="rounded-xl bg-stone-900 px-4 py-3 text-sm font-bold text-white hover:bg-stone-700"
            >
              다시 시도
            </button>
            <button
              type="button"
              className="rounded-xl border border-stone-300 px-4 py-3 text-sm font-bold hover:bg-stone-50"
              title="Issue #9에서는 실제 위치 변경을 수행하지 않는다"
            >
              위치 변경
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
