import { useState } from 'react'

interface PreferencesPanelProps {
  onBack: () => void
  onSubmit: () => void
}

const preferenceOptions = [
  {
    id: 'distance',
    label: '가까운 거리 우선',
    description: '카카오 Local 기본 응답의 거리 정보만 사용한다.',
  },
  {
    id: 'category',
    label: '카테고리 정보 고려',
    description: 'API에서 확인 가능한 카테고리만 사용한다.',
  },
]

export function PreferencesPanel({
  onBack,
  onSubmit,
}: PreferencesPanelProps) {
  const [selected, setSelected] = useState<string[]>(['distance'])

  const toggle = (id: string) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  return (
    <div className="p-5" data-testid="panel-preferences">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 text-sm font-bold text-stone-600 hover:text-stone-900"
      >
        ← 카페 목록
      </button>
      <h1 className="text-xl font-black">내 취향으로 추천받기</h1>
      <p className="mt-2 text-sm leading-6 text-stone-600">
        실제 추천 알고리즘이 아닌 화면 구조 검증용 선택지이다. 선택 정보는
        서버에 저장하지 않는다.
      </p>

      <fieldset className="mt-6 space-y-3">
        <legend className="mb-3 text-sm font-bold">추천 기준 예시</legend>
        {preferenceOptions.map((option) => {
          const checked = selected.includes(option.id)
          return (
            <label
              key={option.id}
              className={`flex cursor-pointer gap-3 rounded-xl border p-4 ${checked ? 'border-stone-900 bg-stone-100' : 'border-stone-200'}`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggle(option.id)}
                className="mt-1 h-4 w-4 accent-stone-900"
              />
              <span className="min-w-0">
                <strong className="block text-sm">{option.label}</strong>
                <span className="mt-1 block [overflow-wrap:anywhere] text-xs leading-5 text-stone-500">
                  {option.description}
                </span>
              </span>
            </label>
          )
        })}
      </fieldset>

      <div className="mt-6 rounded-xl border border-dashed border-stone-300 bg-stone-50 p-4 text-xs leading-5 text-stone-600">
        분위기, 좌석, 콘센트, 조용함, 디저트 품질은 검증된 데이터가 없어
        선택지와 추천 근거에서 제외했다.
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={selected.length === 0}
        className="mt-6 w-full rounded-xl bg-stone-900 px-4 py-3 text-sm font-bold text-white enabled:hover:bg-stone-700 disabled:cursor-not-allowed disabled:bg-stone-300"
      >
        추천 결과 미리보기
      </button>
    </div>
  )
}
