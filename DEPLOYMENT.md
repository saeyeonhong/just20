# Just 20 배포 가이드 🚀

## 완전 무료로 배포하는 방법!

### 1. Vercel로 배포하기 (제일 쉬움!)

#### 준비물:
- GitHub 계정
- 이 코드

#### 단계:

**1단계: GitHub에 코드 올리기**
```bash
# GitHub에서 새 저장소 만들기 (예: just20)

# 터미널에서:
cd just20-pwa
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/just20.git
git push -u origin main
```

**2단계: Vercel 배포**
1. [vercel.com](https://vercel.com) 접속
2. "Sign Up" → GitHub로 로그인
3. "New Project" 클릭
4. GitHub 저장소 선택 (just20)
5. 설정은 건드리지 말고 그냥 "Deploy" 클릭!
6. 2-3분 기다리면 끝! 🎉

**결과:**
- `https://just20.vercel.app` 같은 주소 생성됨
- 이제 누구나 이 링크로 접속 가능!
- GitHub에 코드 push하면 자동으로 업데이트됨

---

### 2. Netlify로 배포하기

1. [netlify.com](https://netlify.com) 접속
2. "Sign up" → GitHub로 로그인
3. "Add new site" → "Import an existing project"
4. GitHub 저장소 선택
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. "Deploy site" 클릭!

**결과:** `https://just20.netlify.app` 생성

---

### 3. 커스텀 도메인 연결 (선택사항)

원하는 도메인(예: just20.com) 사용하고 싶으면:

**도메인 구매:**
- Namecheap: ~$10/년
- GoDaddy: ~$12/년
- Cloudflare: ~$10/년

**Vercel에서 연결:**
1. Vercel 대시보드 → Settings → Domains
2. 도메인 입력 (예: just20.com)
3. DNS 설정 안내 따라하기
4. 완료!

---

## 배포 후 할 일

### 1. PWA 테스트
- 모바일에서 접속
- "홈 화면에 추가" 클릭
- 앱처럼 실행되는지 확인

### 2. 다른 사람들과 공유
링크만 보내면 됨!
```
https://just20.vercel.app
```

### 3. 오픈소스로 공개
GitHub 저장소를 Public으로 설정하고:
- README.md에 라이브 데모 링크 추가
- 라이센스 파일 추가 (MIT 추천)
- 태그 추가: `#adhd` `#productivity` `#pwa`

---

## 자주 묻는 질문 (FAQ)

**Q: 정말 완전 무료인가요?**
A: 네! Vercel/Netlify 무료 플랜으로 충분합니다.

**Q: 몇 명까지 사용 가능한가요?**
A: Vercel 무료: 월 100GB 대역폭 → 수만 명 가능
   실제로는 제한 없이 사용 가능한 수준입니다.

**Q: 업데이트는 어떻게 하나요?**
A: GitHub에 코드 push하면 자동으로 배포됩니다!

**Q: 앱스토어에 올릴 수 있나요?**
A: PWA라서 앱스토어는 안되지만, 홈 화면 추가로 똑같이 사용 가능합니다.

**Q: 도메인 꼭 사야 하나요?**
A: 아니요! `.vercel.app` 도메인으로도 충분합니다.

---

## 문제 해결

### 배포 실패 시:
1. `package.json`이 있는지 확인
2. Node 버전 확인 (18 이상 필요)
3. Vercel 로그 확인

### PWA 작동 안할 때:
1. HTTPS로 접속하는지 확인 (Vercel은 자동 HTTPS)
2. manifest.json 생성 확인
3. Service Worker 등록 확인

---

## 성공적인 배포 후:

✅ 웹사이트 라이브
✅ 누구나 접속 가능
✅ 모바일 앱처럼 사용 가능
✅ 자동 업데이트
✅ 완전 무료!

**축하합니다! 🎉**

이제 오픈소스 프로젝트를 세상에 공개했습니다!
