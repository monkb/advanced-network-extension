# Advanced Network Extension

Chrome DevTools의 네트워크 탭 기능을 확장한 커스텀 패널 익스텐션입니다.

## 주요 기능
- **다중 유형 필터**: Fetch/XHR, JS, CSS, Doc 등 여러 요청 유형을 동시에 선택하여 필터링할 수 있습니다.
- **커스텀 컬럼**: 표시할 컬럼을 자유롭게 선택하고 조정할 수 있습니다.
- **상세 정보 보기**: 선택한 요청의 Header, Payload, Response(메타데이터), Timing 정보를 확인할 수 있습니다.
- **실시간 캡처**: `chrome.devtools.network` API를 사용하여 실시간으로 네트워크 요청을 추적합니다.

## 설치 및 개발 가이드

### 1. 의존성 설치
```bash
npm install
```

### 2. 빌드
```bash
npm run build
```
빌드가 완료되면 `dist` 폴더가 생성됩니다.

### 3. 브라우저에 익스텐션 로드
1. 크롬 브라우저에서 `chrome://extensions/`에 접속합니다.
2. 오른쪽 상단의 '개발자 모드'를 활성화합니다.
3. '압축해제된 확장 프로그램을 로드합니다' 버튼을 클릭합니다.
4. 프로젝트의 `dist` 폴더를 선택합니다.

### 4. 디버깅 및 실행
1. 아무 웹페이지나 엽니다.
2. 개발자 도구(F12 또는 Ctrl+Shift+I)를 엽니다.
3. 상단 탭에서 'Advanced Net'을 찾아 클릭합니다.
4. 페이지를 새로고침하면 네트워크 요청이 캡처되는 것을 확인할 수 있습니다.

## Chrome Web Store 등록 가이드

1. **빌드**: `pnpm run build`를 실행하여 `dist` 폴더를 생성합니다.
2. **압축**: `dist` 폴더의 내용을 `.zip` 파일로 압축합니다.
3. **개발자 대시보드**: [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole/)에 접속합니다.
4. **등록**: '새 항목 추가'를 클릭하고 압축한 `.zip` 파일을 업로드합니다.
5. **정보 입력**: 설명, 아이콘(128x128), 스크린샷 등을 등록합니다.
6. **심사**: 모든 정보를 입력한 후 '심사를 위해 제출'을 클릭합니다. (첫 등록 시 약 $5의 수수료가 발생할 수 있습니다.)

## 버전 관리 및 기여 가이드

### 버전 관리 (Versioning)
- 이 프로젝트는 [Semantic Versioning](https://semver.org/)을 따릅니다.
- `MAJOR.MINOR.PATCH` 형식으로 `package.json`의 `version`을 업데이트합니다.
  - `MAJOR`: 하위 호환성이 깨지는 변경
  - `MINOR`: 하위 호환성을 유지하면서 새로운 기능 추가
  - `PATCH`: 하위 호환성을 유지하면서 버그 수정

### 기여 가이드 (Contribution Guide)
1. 이 저장소를 Fork 합니다.
2. 새로운 브랜치를 생성합니다 (`git checkout -b feature/amazing-feature`).
3. 변경 사항을 Commit 합니다 (`git commit -m 'Add some amazing feature'`).
4. 브랜치에 Push 합니다 (`git push origin feature/amazing-feature`).
5. Pull Request를 생성합니다.

---

## 저작권 및 라이선스

Copyright (c) 2026 woo.gunbbang. All rights reserved.

이 프로젝트는 [MIT License](LICENSE)에 따라 라이선스가 부여됩니다.
