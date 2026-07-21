import type { PreviewCafe } from '../types'

// 외부 API 응답이 아닌 Issue #9 UI 검증 전용 예시 데이터다.
export const previewCafes: PreviewCafe[] = [
  {
    id: 'preview-cafe-a',
    name: '서울숲 입구 카페 A',
    address: '서울특별시 성동구 서울숲길 00 예시 주소',
    distanceMeters: 120,
    category: '카페',
    markerPosition: { x: 31, y: 35 },
    recommendationReason: '현재 검색 중심에서 120m로 가장 가까운 카페다.',
  },
  {
    id: 'preview-cafe-b',
    name: '성수 테스트 로스터리 B',
    address: '서울특별시 성동구 왕십리로 00 예시 주소',
    distanceMeters: 280,
    category: '커피 전문점',
    markerPosition: { x: 55, y: 50 },
    recommendationReason: '현재 검색 중심에서 280m 떨어진 거리순 두 번째 카페다.',
  },
  {
    id: 'preview-cafe-c',
    name: '긴카페이름과공백없는문자열이레이아웃을깨뜨리지않는지확인하는개발용카페C',
    address:
      '서울특별시성동구공백없는매우긴예시주소문자열1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    distanceMeters: 450,
    category: '베이커리 카페',
    markerPosition: { x: 72, y: 29 },
    recommendationReason:
      '검증가능한거리정보만사용한매우긴추천근거문자열이패널너비를넘지않는지확인한다ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  },
  {
    id: 'preview-cafe-d',
    name: '뚝섬 카페 D',
    address: '서울특별시 성동구 아차산로 00 예시 주소',
    distanceMeters: 710,
    category: '카페',
    markerPosition: { x: 45, y: 69 },
    recommendationReason: '현재 검색 중심에서 710m 떨어진 카페다.',
  },
  {
    id: 'preview-cafe-e',
    name: '거리 검증 카페 E',
    address: '서울특별시 성동구 연무장길 00 예시 주소',
    distanceMeters: 920,
    category: '카페',
    markerPosition: { x: 81, y: 64 },
    recommendationReason: '현재 검색 중심에서 920m 떨어진 카페다.',
  },
  {
    id: 'preview-cafe-f',
    name: '패널 스크롤 확인 카페 F',
    address: '서울특별시 성동구 광나루로 00 예시 주소',
    distanceMeters: 1180,
    category: '카페',
    markerPosition: { x: 24, y: 74 },
    recommendationReason: '현재 검색 중심에서 1.18km 떨어진 카페다.',
  },
]
