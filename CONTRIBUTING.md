# coffee.zip 기여 가이드

## 작업 절차

1. 모든 작업은 먼저 GitHub Issue를 생성하고 범위와 목적을 정리합니다.
2. 최신 `main` 브랜치에서 작업 브랜치를 생성합니다.
3. 하나의 커밋에는 하나의 논리적 변경만 포함합니다.
4. `main`에서 직접 기능을 개발하지 않습니다.
5. 작업 완료 후 Pull Request를 생성해 `main`에 병합합니다.
6. 혼자 개발하는 경우에도 Pull Request에 변경 내용과 테스트 결과를 기록하고 자체 검토합니다.

## 브랜치 명명 규칙

브랜치 이름의 설명은 작업 내용을 알아볼 수 있도록 짧은 영문 소문자와 하이픈으로 작성합니다.

- `feat/{issue-number}-{description}`
- `fix/{issue-number}-{description}`
- `docs/{issue-number}-{description}`
- `refactor/{issue-number}-{description}`
- `test/{issue-number}-{description}`
- `chore/{issue-number}-{description}`

예: `feat/12-nearby-cafe-search`

## 커밋 메시지 규칙

커밋 메시지는 변경 유형에 맞는 접두사를 사용합니다.

- `feat:` 새로운 기능
- `fix:` 버그 수정
- `docs:` 문서 변경
- `refactor:` 기능 변화가 없는 코드 구조 개선
- `test:` 테스트 추가 또는 수정
- `chore:` 설정, 도구, 의존성 등 기타 작업

예: `docs: 프로젝트 기본 문서 추가`

커밋 메시지는 변경 내용을 간결하고 명확하게 설명해야 하며, 하나의 커밋에는 하나의 논리적 변경만 포함합니다.

## Pull Request 자체 검토

Pull Request를 병합하기 전에 다음 내용을 확인합니다.

- 관련 Issue와 작업 범위가 일치하는가
- 주요 변경사항이 빠짐없이 설명되어 있는가
- 실제로 수행한 테스트 방법과 결과가 기록되어 있는가
- 수행하지 않은 테스트를 완료한 것처럼 표시하지 않았는가
- 비밀정보나 `.env` 파일이 포함되지 않았는가
