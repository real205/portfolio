# 🚀 HAHN.DEV — 프론트엔드 개발자 한상헌 포트폴리오

사용자 중심의 인터페이스와 성능 최적화를 추구하는 프론트엔드 개발자 **한상헌**의 개인 포트폴리오 웹사이트입니다.

🔗 **Live Demo:** [https://vercel.app](https://vercel.app)

---

## 🛠 기술 스택 (Tech Stack)

- **Framework:** Next.js 15 (App Router), React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion, GSAP (ScrollTrigger)
- **Contact & Deploy:** Web3Forms API, Vercel

---

## ✨ 주요 기능 및 구현 포인트

1. **반응형 인터랙티브 UI**
   - 데스크톱(`768px` 이상)에서는 GSAP `ScrollTrigger`를 활용한 가로 스크롤 프로젝트 쇼케이스 제공
   - 모바일 환경에서는 `gsap.matchMedia()` 분기를 통해 자연스러운 세로 스크롤 및 전체 화면 오버레이 내비게이션 구현
2. **웹 성능(Core Web Vitals) 최적화**
   - `next/image`를 활용한 이미지 자동 압축(WebP) 및 지연 로딩 적용
   - `next/font/google`을 통한 웹 폰트 자체 호스팅으로 레이아웃 이동(CLS) 최소화
3. **서버리스 실시간 문의 폼**
   - 별도 백엔드 구축 없이 Web3Forms API 연동을 통해 이메일 실시간 발송 구현

---

## 💻 로컬 실행 방법

```bash
# 의존성 패키지 설치
npm install

# 개발 서버 실행
npm run dev
```

---

## 📬 Contact

- **Email:** hahnsangheon@gmail.com
- **GitHub:** [@real205](https://github.com)
