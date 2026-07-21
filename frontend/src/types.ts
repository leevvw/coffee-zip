export type PanelMode =
  | 'list'
  | 'preferences'
  | 'recommendations'
  | 'detail'
  | 'loading'
  | 'empty'
  | 'error'

export type ConnectionStatus = 'checking' | 'connected' | 'disconnected'

export interface PreviewCafe {
  id: string
  name: string
  address: string
  distanceMeters: number
  category: string
  markerPosition: { x: number; y: number }
  recommendationReason: string
}
