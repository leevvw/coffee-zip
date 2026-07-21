# coffee.zip

coffee.zip은 현재 위치 또는 직접 입력한 위치를 기준으로 반경 2km 이내의 카페를 검색하고, 사용자의 선호에 따라 카페를 추천하는 서비스입니다.

현재는 프론트엔드·백엔드 프로젝트 골격과 PC용 카페 탐색 화면의 기본 레이아웃을 구성한 단계입니다. 지도 SDK, 외부 검색 API, 위치 조회와 추천 알고리즘은 아직 연동하지 않았습니다. MVP에서는 로그인과 위치 저장 기능을 제공하지 않습니다.

MVP는 1280px 이상의 PC 웹을 우선 구현합니다. 모바일 웹과 반응형 최적화는 PC 버전 완료 후 별도 Phase에서 진행합니다.

## 확정 기술 스택

- 프론트엔드: React + Vite + TypeScript
- 스타일링: Tailwind CSS
- 백엔드: FastAPI + Python
- 지도: 네이버 Dynamic Map
- 카페 검색: 카카오 Local API
- 장소 정보 보강: 네이버 지역 검색 및 블로그 검색 API
- 추천 방식: 규칙 기반 추천

## 주요 구성 요소

- 지도 표시: 네이버 Dynamic Map으로 현재 위치와 검색된 카페를 지도에 표시합니다.
- 카페 검색: 카카오 Local API로 현재 위치 반경 2km 이내의 카페를 조회합니다.
- 장소 보강: 네이버 지역 검색 및 블로그 검색 API를 활용해 카페의 장소 정보와 관련 콘텐츠를 보강합니다.
- 추천 엔진: 사용자 선호와 수집된 카페 정보를 규칙으로 비교해 적합한 카페를 추천합니다.

위 구성 요소는 구현 예정인 역할을 설명한 것이며, 현재 구현 완료를 의미하지 않습니다.

## 개발 로드맵

### v0.1 — 프로젝트 기반 구성

- 프론트엔드 및 백엔드 프로젝트 골격 구성
- 개발 환경과 기본 문서 정비
- 외부 API 연동을 위한 설정 구조 마련

### v0.2 — 지도 및 카페 검색

- 현재 위치 확인
- 반경 2km 카페 검색
- 검색 결과의 지도 및 목록 표시

### v0.3 — 장소 보강 및 추천

- 네이버 검색 API를 활용한 장소 정보 보강
- 사용자 선호 입력 방식 구성
- 규칙 기반 추천 엔진 적용

### v1.0 — MVP 안정화

- 핵심 사용자 흐름 정리
- 오류 처리와 사용성 개선
- 테스트 및 배포 준비

로드맵은 개발 계획이며 각 항목은 아직 구현되지 않았습니다.

## 프로젝트 문서

- [기술 아키텍처](docs/architecture.md): 확정 기술 스택, 시스템 구조 및 데이터 처리 원칙
- [PC 사용자 흐름](docs/ui-flow.md): PC 화면 구조, 상태 전환 및 사용자 흐름
- [데스크톱 와이어프레임](docs/wireframes/desktop-wireframes.html): 1440×900 기준 저해상도 화면 설계

## 로컬 개발 환경

### 요구사항

- Node.js 22 이상
- npm 10 이상
- Python 3.14 이상

### 프론트엔드 실행

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

프론트엔드는 기본적으로 `http://localhost:5173`에서 실행됩니다.

### 백엔드 실행

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
cp .env.example .env
fastapi dev app/main.py
```

백엔드는 기본적으로 `http://127.0.0.1:8000`에서 실행됩니다.

- 헬스체크: `GET http://127.0.0.1:8000/health`
- API 문서: `http://127.0.0.1:8000/docs`

서버 종료 후 가상환경을 비활성화합니다.

```bash
deactivate
```

### 환경변수 관리

실제 API 키는 각 애플리케이션의 `.env` 파일에 저장하며 Git에 커밋하지 않습니다.

- `frontend/.env.example`: 브라우저에서 사용할 공개 설정 예시
- `backend/.env.example`: 서버에서 사용할 비밀 키 이름 예시
