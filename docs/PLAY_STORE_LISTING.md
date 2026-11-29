# Google Play Store 등록 키트 — 빵모도로 (Bbangmodoro)

> 패키지명: `com.bbangmodoro.app` · 대상 SDK: `36` · 최소 SDK: `24`
> 웹 공식 주소: `https://pomodoro3.pages.dev`
> 개인정보처리방침 공개 URL: `https://pomodoro3.pages.dev/privacy.html` ([`www/privacy.html`](../www/privacy.html))

---

## 1. 스토어 등록정보 (한국어 — 복사해서 바로 사용)

### 앱 이름 (30자 이내)
`빵모도로 - 장작 소리 집중 포모도로 타이머` *(22자)*

### 간단한 설명 (80자 이내)
`따뜻한 장작 소리와 빗소리, 코지 모드·토끼굴 메모·빵 도감으로 즐겁게 몰입하는 포모도로 타이머` *(53자)*

### 자세한 설명 (4,000자 이내)
```text
따뜻한 장작 타는 소리와 함께, 오늘의 집중을 갓 구워보세요.

빵모도로(Bbangmodoro)는 미루기 쉬운 공부를 가장 부드럽게 시작하도록 돕는 몰입형 포모도로 타이머입니다.

🔥 몰입을 깨지 않는 사운드 & 코지 모드
• 모닥불, 빗소리, 벽난로, 도서관, 옴 명상, 싱잉볼까지 6종의 고품질 배경음
• 7종의 청명한 알림 벨과 볼륨 조절
• 세로토닌 코지 모드: 딥 그린 감성 테마와 빗소리·장작소리 실시간 믹서

⏱️ 나에게 맞는 유연한 집중 타이머
• 집중/휴식 시간 자유 설정 및 자동 시작 지원
• 초몰입 연장(Flowmodoro): 집중이 끊기지 않을 때 흐름 그대로 연장
• 시작 예약 기능과 5-4-3-2-1 로켓 카운트다운으로 부담 없이 첫 1분 착수

🐇 딴생각 파킹(토끼굴) & 휴식 케어
• 집중 중 떠오른 딴생각을 한 번에 던져 보관하고, 쉬는 시간에 꺼내 확인
• 휴식 시작 시 도파민 메뉴 & 5초 기립 스트레칭으로 건강한 리듬 유지

🥐 성취감이 쌓이는 통계 & 컬렉션
• 일간·주간·월간 집중 차트와 캘린더 히트맵
• 연속 스트릭, 레벨 XP 게이지, 빵 컬렉션 도감으로 매일 돌아오고 싶은 습관 형성
• 10가지 감성 테마(기본 네온, 코지, 솜사탕, 파스텔, 리얼 블랙 등) 지원

🔒 로그인 없이 바로 시작
• 복잡한 회원가입 없이 설치 즉시 모든 핵심 기능을 오프라인에서도 바로 사용할 수 있습니다.
```

### 출시 노트 (v1.0.0)
```text
• 빵모도로 1.0 정식 출시
• 포모도로 타이머, 6종 배경음, 세로토닌 코지 모드 탑재
• 할 일 관리, 토끼굴 딴생각 파킹, 일간/월간 통계 히트맵 및 빵 도감 지원
• 10종 컬러 테마 및 한국어/English 다국어 지원
```

---

## 2. Store Listing (English — Optional Secondary Locale)

- **App name**: `Bbangmodoro - Cozy Pomodoro Timer`
- **Short description**: `Immersive Pomodoro timer with crackling campfire, rain mixer, tasks & focus stats.`

---

## 3. 앱 콘텐츠 & 데이터 보안 (Play Console 답변 가이드)

| Play Console 항목 | 권장 선택값 |
|---|---|
| **카테고리** | 생산성 (Productivity) |
| **태그** | 타이머, 포모도로, 공부, 집중, 습관 |
| **광고 포함 여부** | 아니요, 앱에 광고가 포함되어 있지 않습니다 |
| **앱 액세스 권한** | 모든 기능을 제한 없이 이용할 수 있습니다 *(로그인 없이 전체 핵심 기능 동작)* |
| **콘텐츠 등급** | 전체이용가 (폭력/성인/도박/사용자 생성 채팅 없음) |
| **타겟층** | 만 13세 이상 *(만 13세 미만 미선택 권장 — 가족 정책 심사 부담 방지)* |
| **개인정보처리방침 URL** | `https://pomodoro3.pages.dev/privacy.html` *(출시 전 `www/privacy.html` 내 이메일 주소 실제 주소로 교체 후 푸시)* |

### 데이터 보안 (Data Safety) 작성 가이드
- **오프라인 1.0 출시 (Firebase 로그인/리더보드 비활성 상태)**:
  - 사용자 데이터 수집 여부: **아니요** (모든 데이터는 기기 로컬 저장소에만 보관)
- **Firebase 로그인 + 리더보드 활성화 시**:
  - 사용자 데이터 수집 여부: **예** (선택 사항 — 사용자가 Google 로그인을 눌렀을 때만 수집)
  - 수집 항목: `개인정보 → 이름(닉네임)`, `사용자 ID(Firebase UID)`, `사진 및 동영상 → 프로필 사진 URL`, `앱 활동 → 집중 시간 통계`
  - 목적: 앱 기능(동기화·리더보드) / 제3자 공유: **아니요** / 전송 중 암호화: **예(HTTPS)** / 삭제 요청 방법 제공: **예(개인정보처리방침 내 이메일)**

---

## 4. 준비된 스토어 그래픽 자산 (`play_store_assets/`)

| 항목 | 규격 | 파일 경로 |
|---|---|---|
| 앱 아이콘 | `512 × 512 px` PNG | [`icon-512.png`](../icon-512.png) |
| 그래픽 이미지 (Feature Graphic) | `1024 × 500 px` PNG | `play_store_assets/feature-graphic-1024x500.png` |
| 휴대폰 스크린샷 (세로 5장) | `1080 × 1920 px` PNG | `play_store_assets/screenshot-01-timer.png` ~ `05-cozy.png` |

---

## 5. 출시 전 최종 체크리스트

1. [`www/privacy.html`](../www/privacy.html)의 `support@bbangmodoro.app`을 실제 운영 이메일로 수정 후 `my-new-start` 브랜치에 푸시하면 `https://pomodoro3.pages.dev/privacy.html`로 자동 배포됨 (`npm run deploy`도 가능)
2. 이 PC에 **Android Studio** 설치 후 `D:\Vibe\bbangmodoro_original\android` 열기
3. `Build → Generate Signed App Bundle / APK → Android App Bundle (.aab)` 선택, 기존 [`android/pomodoro_keystore.jks`](../android/pomodoro_keystore.jks)로 서명 빌드
4. `android/app/release/app-release.aab`를 Play Console **비공개 테스트** 트랙에 업로드 (개인 계정은 테스터 12명 × 14일 통과 후 프로덕션 승격)
