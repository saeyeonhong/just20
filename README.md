# Just 20 - ADHD Focus Timer 🎯

간단하고 미니멀한 ADHD를 위한 시간 관리 PWA (Progressive Web App)입니다.

**Live Demo**: [just20.vercel.app](https://just20.vercel.app) (예시)

## ✨ 특징

### 핵심 컨셉
ADHD를 가진 사람들이 작업을 시작하기 어려워하는 문제를 해결:
- ⏱️ **일단 20분만** 시작하기
- ✅ **20분 후 선택** - 계속 또는 멈춤
- 🏃 **계속하면 스톱워치** 모드로 전환
- 📊 **일일/주간/월간 트래킹**

### PWA 장점
- 📱 **모든 기기에서 작동** - iPhone, Android, Mac, Windows, Linux
- 🔗 **링크로 바로 사용** - 다운로드 불필요
- 📲 **홈 화면 추가** - 네이티브 앱처럼 사용
- 🌐 **오프라인 지원** - 인터넷 없이도 작동
- 🔄 **자동 업데이트** - 항상 최신 버전

## 🚀 빠른 시작

### 사용자용
1. 웹사이트 접속
2. "홈 화면에 추가" 클릭
3. 앱처럼 사용!

### 개발자용

#### 1. 설치

```bash
# 저장소 클론
git clone https://github.com/yourusername/just20.git
cd just20

# 의존성 설치
npm install
```

#### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 열기

#### 3. 빌드

```bash
npm run build
```

빌드된 파일은 `dist/` 폴더에 생성됩니다.

## 📦 배포 방법

### Vercel 배포 (추천! 완전 무료)

#### 방법 1: GitHub 연동 (가장 쉬움)

1. GitHub에 코드 업로드
2. [Vercel](https://vercel.com) 가입
3. "New Project" 클릭
4. GitHub 저장소 선택
5. "Deploy" 클릭
6. 끝! 🎉

#### 방법 2: Vercel CLI

```bash
# Vercel CLI 설치
npm i -g vercel

# 로그인
vercel login

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

**결과**: `your-project.vercel.app` 형태의 URL 생성

### Netlify 배포

1. [Netlify](https://netlify.com) 가입
2. "New site from Git" 클릭
3. GitHub 저장소 연결
4. Build command: `npm run build`
5. Publish directory: `dist`
6. "Deploy" 클릭

### GitHub Pages 배포

```bash
# gh-pages 패키지 설치
npm install --save-dev gh-pages

# package.json에 추가
{
  "scripts": {
    "deploy": "vite build && gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/just20"
}

# 배포
npm run deploy
```

### Cloudflare Pages 배포

1. [Cloudflare Pages](https://pages.cloudflare.com) 접속
2. "Create a project" 클릭
3. GitHub 저장소 연결
4. Build command: `npm run build`
5. Build output directory: `dist`
6. "Save and Deploy" 클릭

## 🛠️ 기술 스택

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Charts**: Recharts
- **Date Utils**: date-fns
- **PWA**: vite-plugin-pwa
- **Styling**: CSS Modules

## 📱 PWA 기능

### 설치 가능
- iOS Safari: "홈 화면에 추가"
- Android Chrome: "홈 화면에 추가"
- Desktop Chrome: 주소창 우측 설치 아이콘

### 오프라인 작동
- Service Worker를 통한 캐싱
- 인터넷 없이도 타이머 작동
- 데이터는 로컬에 저장

### 네이티브 앱처럼
- 전체화면 실행
- 스플래시 스크린
- 앱 아이콘

## 🎨 커스터마이징

### 테마 색상 변경

`vite.config.ts`:
```typescript
manifest: {
  theme_color: "#000000",  // 원하는 색으로 변경
  background_color: "#000000"
}
```

### 타이머 시간 변경

`src/hooks/useFocusSession.ts`:
```typescript
const TWENTY_MINUTES = 20 * 60; // 원하는 시간(초)으로 변경
```

### 앱 이름 변경

`vite.config.ts`:
```typescript
manifest: {
  name: 'Your App Name',
  short_name: 'Short Name'
}
```

## 📂 프로젝트 구조

```
just20-pwa/
├── public/                 # 정적 파일 (아이콘 등)
├── src/
│   ├── components/        # React 컴포넌트
│   │   ├── TimerDisplay.tsx
│   │   ├── ActionButtons.tsx
│   │   ├── TodayFocus.tsx
│   │   └── StatsView.tsx
│   ├── hooks/            # Custom Hooks
│   │   └── useFocusSession.ts
│   ├── types/            # TypeScript 타입
│   │   └── index.ts
│   ├── utils/            # 유틸리티 함수
│   │   └── format.ts
│   ├── App.tsx           # 메인 앱
│   ├── App.css
│   ├── main.tsx          # 진입점
│   └── index.css         # 글로벌 스타일
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts        # Vite + PWA 설정
└── README.md
```

## 🔧 개발

### 요구사항
- Node.js 18 이상
- npm 또는 yarn

### 개발 명령어

```bash
# 개발 서버 (hot reload)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 미리보기
npm run preview

# 타입 체크
npm run type-check

# 린트
npm run lint
```

## 💾 데이터 저장

- **로컬 저장**: localStorage 사용
- **동기화**: 없음 (각 기기 독립적)
- **프라이버시**: 모든 데이터는 사용자 기기에만 저장

## 🌐 브라우저 지원

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+ (iOS/macOS)
- ✅ Samsung Internet 14+

## 📝 라이센스

MIT License - 자유롭게 사용, 수정, 배포 가능

## 🤝 기여하기

오픈소스 프로젝트입니다! 기여 환영합니다.

1. Fork 하기
2. Feature 브랜치 생성 (`git checkout -b feature/AmazingFeature`)
3. 변경사항 커밋 (`git commit -m 'Add some AmazingFeature'`)
4. 브랜치에 Push (`git push origin feature/AmazingFeature`)
5. Pull Request 생성

## 🐛 버그 제보

이슈 탭에서 버그를 제보해주세요!

## 💡 향후 계획

- [ ] 다국어 지원 (i18n)
- [ ] 다크/라이트 모드
- [ ] 타이머 커스터마이징
- [ ] 목표 설정 기능
- [ ] 연속 기록일 (Streak)
- [ ] 알림 (Push Notifications)
- [ ] 클라우드 동기화 (선택적)
- [ ] 데이터 내보내기/가져오기

## 📞 연락처

프로젝트 링크: [https://github.com/yourusername/just20](https://github.com/yourusername/just20)

---

**만든 날짜**: 2026년 1월 12일

Made with ❤️ for people with ADHD
