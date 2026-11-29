# AGENTS.md — Bbangmodoro Original (`bbangmodoro_original`)

- **역할**: 사용자가 직접 제작하던 **빵모도로 오리지널(Vanilla HTML/JS/CSS + Capacitor + Firebase)** 버전 (코지 모드, 파티클, 바디더블링, 리더보드, 플로우모도로, 가챠, 로켓 카운트다운, 도파민 메뉴, 쉐어카드, 토끼굴 포함)
- **스택**: Vanilla HTML/CSS/JS (`www/`) · Service Worker (`www/sw.js`, 현재 `bbangmodoro-v4`) · Firebase (compat v9) · Capacitor 8 (`android/`, `com.bbangmodoro.app`, `targetSdk 36`, `minSdk 24`)
- **고정 포트**: `5292` (`node scripts/serve.mjs` 또는 `.\실행.bat`)
- **웹 배포 (Cloudflare Pages)**: https://pomodoro3.pages.dev (프로젝트 `pomodoro3`, GitHub `lovedanischoice-del/pomodoro`의 `my-new-start` 브랜치 → `www/` 자동 배포, 개인정보처리방침: https://pomodoro3.pages.dev/privacy.html)

## 혼동 주의
- React/Vite 재구축본(`../bbangmodoro`, 포트 `5291`)과 **별도 프로젝트**임.
- 구 `pomodoro - 복사본`은 삭제 완료, 구 `pomodoro - 잘댐`을 이 폴더(`bbangmodoro_original`)로 승격함.
- 이 앱은 Vite 번들러를 사용하지 않으며 모든 웹 소스는 `www/`에 위치함 (`capacitor.config.json`의 `webDir: "www"`).

## 주요 명령어
- 로컬 실행: `npm run dev` (`node scripts/serve.mjs`, `http://127.0.0.1:5292/`) 또는 `.\실행.bat`
- JS 문법 검사: `npm run check`
- Android 동기화: `npm run sync` (`npx cap sync android`) 또는 `.\update.bat`
- Cloudflare Pages 배포: `npm run deploy` (`npx wrangler pages deploy ./www`)

## 디자인 아이덴티티 & UI 규칙 (유지 필수)
- **비주얼 정체성**: 선셋/오로라 그라데이션 배경 + 다크 프로스트 유리 카드 + 코랄-마젠타 원형 타이머 링 + 코랄 `START` 필 버튼 + 좌하단 펭귄(`🐧`)·우하단 토끼굴(`🐇`) + 10종 테마 + 세로토닌 코지 모드(`🌿`).
- **타이포 & 대비**: 디스플레이/타이머는 `Outfit`, 본문·한글은 `Pretendard Variable`(`Inter` 미사용), 전역 `word-break: keep-all`, 숫자/타이머 `font-variant-numeric: tabular-nums`, 모든 텍스트 `12px` 이상, WCAG AA 대비(`--text-muted: #a5abc4`, `--text-secondary: #c4c8de`) 유지.
- UI 수정 후 `impeccable detect` 위반 `0건([])` 및 데스크톱/모바일(`390px`) 렌더링 확인 필수.

## 주의사항
- `www/` 내 JS에서 사용자 입력(할 일·닉네임·메모 등)을 `innerHTML`에 넣을 때는 반드시 HTML 이스케이프 적용할 것.
- 새 JS/CSS/HTML을 추가할 때는 `www/sw.js`의 `ASSETS_TO_CACHE`와 `CACHE_NAME` 버전을 함께 갱신할 것.
- `www/` 수정 후 Android 빌드 전 반드시 `npx cap sync android` 실행할 것.
- `android/pomodoro_keystore.jks` 서명 키스토어는 절대 삭제·유출·Git 커밋 금지 (`.gitignore` 등록 완료).

## 현재 진행 상태 & 핸드오프 (2026-11 기준)
### 완료된 작업
- 보안/품질: `tasks-settings.js`·`leaderboard.js` XSS 이스케이프, 무의존성 정적 서버(`scripts/serve.mjs`, MP3 Range 지원), `sw.js` `v4` 캐시, `npm run check` 통과.
- GUI 점검·개선: 온보딩 중앙 정렬/대비/헤딩 계층(`h1→h2`), 6개 탭 데스크톱·모바일 정렬/겹침/히트맵 넘침/입력칸 X축 정렬/탭 전환 스크롤 리셋/코지 `ESC` 닫기 완료 (`impeccable detect` 0건).
- Play Store 출시 준비 완료:
  - 개인정보처리방침: [`www/privacy.html`](./www/privacy.html) (`Settings > About` 인앱 링크 연결, `impeccable detect` 0건)
  - 스토어 등록 문구·데이터 보안 답변표: [`docs/PLAY_STORE_LISTING.md`](./docs/PLAY_STORE_LISTING.md)
  - 스토어 에셋([`play_store_assets/`](./play_store_assets/)): `feature-graphic-1024x500.png` (`1024×500`), `screenshot-01-timer.png`~`05-cozy.png` (`1080×1920` 5장), 앱 아이콘 [`icon-512.png`](./icon-512.png)
  - 심사 안전 폴백: Firestore 미연결/오프라인 시 `Ranks` 탭에 로컬 집중 기록 표시(`leaderboard.js`), Android WebView 팝업 로그인 안전 안내(`firebase-config.js`)
  - Android 동기화: `npm install` + `npx cap sync android` 완료.

### 다음 이어할 작업 (남은 단계)
1. [`www/privacy.html`](./www/privacy.html)의 `support@bbangmodoro.app`을 실제 운영 이메일로 교체 후 `my-new-start` 푸시 (자동 반영 URL: https://pomodoro3.pages.dev/privacy.html).
2. 이 PC에 **Android Studio** 설치 → `D:\Vibe\bbangmodoro_original\android` 열기 → `Build > Generate Signed App Bundle / APK > Android App Bundle (.aab)`에서 `android/pomodoro_keystore.jks`로 서명 빌드.
3. Play Console에 `app-release.aab` + [`play_store_assets/`](./play_store_assets/) + [`docs/PLAY_STORE_LISTING.md`](./docs/PLAY_STORE_LISTING.md) 등록 (개인 계정은 비공개 테스트 12명 × 14일 후 프로덕션 승격).
4. *(선택)* 클라우드 리더보드 오픈 시 Firebase 콘솔에서 Firestore `(default)` DB 생성 및 `firestore.rules` 배포.
