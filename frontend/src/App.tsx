import { useEffect, useRef, useState } from 'react'

import { AppHeader } from './components/AppHeader'
import { MapPlaceholder } from './components/MapPlaceholder'
import { PreviewControls } from './components/PreviewControls'
import { DetailPanel } from './components/panels/DetailPanel'
import { ListPanel } from './components/panels/ListPanel'
import { PreferencesPanel } from './components/panels/PreferencesPanel'
import { RecommendationsPanel } from './components/panels/RecommendationsPanel'
import { StatusPanel } from './components/panels/StatusPanel'
import { previewCafes } from './data/previewData'
import { checkApiHealth } from './services/api'
import type { ConnectionStatus, PanelMode } from './types'

function App() {
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>('checking')
  const [panelMode, setPanelMode] = useState<PanelMode>('list')
  const [previousMode, setPreviousMode] = useState<PanelMode>('list')
  const [selectedCafeId, setSelectedCafeId] = useState(previewCafes[0].id)
  const panelScrollRef = useRef<HTMLDivElement>(null)
  const savedScrollTopRef = useRef(0)

  useEffect(() => {
    const controller = new AbortController()

    void checkApiHealth(controller.signal)
      .then(() => setConnectionStatus('connected'))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setConnectionStatus('disconnected')
      })

    return () => controller.abort()
  }, [])

  const selectedCafe =
    previewCafes.find((cafe) => cafe.id === selectedCafeId) ?? previewCafes[0]

  const changePanel = (mode: PanelMode) => {
    if (mode !== 'detail') savedScrollTopRef.current = 0
    setPanelMode(mode)
    requestAnimationFrame(() => panelScrollRef.current?.scrollTo({ top: 0 }))
  }

  const openDetail = (cafeId: string) => {
    savedScrollTopRef.current = panelScrollRef.current?.scrollTop ?? 0
    setSelectedCafeId(cafeId)
    setPreviousMode(panelMode === 'recommendations' ? 'recommendations' : 'list')
    setPanelMode('detail')
    requestAnimationFrame(() => panelScrollRef.current?.scrollTo({ top: 0 }))
  }

  const closeDetail = () => {
    setPanelMode(previousMode)
    requestAnimationFrame(() =>
      panelScrollRef.current?.scrollTo({ top: savedScrollTopRef.current }),
    )
  }

  return (
    <div className="flex h-dvh min-h-[720px] min-w-[1280px] flex-col overflow-hidden bg-stone-100 text-stone-900">
      <AppHeader connectionStatus={connectionStatus} />

      <main className="flex min-h-0 flex-1 overflow-hidden">
        <aside
          aria-label="카페 탐색 패널"
          className="flex w-[400px] shrink-0 flex-col border-r border-stone-300 bg-white"
        >
          <PreviewControls currentMode={panelMode} onModeChange={changePanel} />

          <div
            ref={panelScrollRef}
            className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain"
            data-testid="panel-scroll"
          >
            {panelMode === 'list' && (
              <ListPanel
                cafes={previewCafes}
                selectedCafeId={selectedCafeId}
                onCafeSelect={openDetail}
                onRecommend={() => changePanel('preferences')}
              />
            )}
            {panelMode === 'preferences' && (
              <PreferencesPanel
                onBack={() => changePanel('list')}
                onSubmit={() => changePanel('recommendations')}
              />
            )}
            {panelMode === 'recommendations' && (
              <RecommendationsPanel
                cafes={previewCafes}
                selectedCafeId={selectedCafeId}
                onCafeSelect={openDetail}
                onEdit={() => changePanel('preferences')}
                onShowAll={() => changePanel('list')}
              />
            )}
            {panelMode === 'detail' && (
              <DetailPanel cafe={selectedCafe} onBack={closeDetail} />
            )}
            {panelMode === 'loading' && <StatusPanel mode="loading" />}
            {panelMode === 'empty' && (
              <StatusPanel mode="empty" onRetry={() => changePanel('list')} />
            )}
            {panelMode === 'error' && (
              <StatusPanel mode="error" onRetry={() => changePanel('list')} />
            )}
          </div>
        </aside>

        <MapPlaceholder
          cafes={previewCafes}
          selectedCafeId={selectedCafeId}
          isLoading={panelMode === 'loading'}
          onCafeSelect={openDetail}
        />
      </main>
    </div>
  )
}

export default App
