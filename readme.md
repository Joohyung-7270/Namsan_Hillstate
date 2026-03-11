# 신당 12구역 공공도심복합개발 동의서 작성 안내 사이트
Shindang District 12 – Public-led High-density Development Consent Guide Website

---

## 1. Project Overview

본 프로젝트는 **신당 12구역 공공도심복합개발 추진을 위한 주민 동의서 작성 안내 사이트**입니다.

이 사이트의 목적은 홍보가 아니라 다음을 지원하는 것입니다.

- 주민들이 **동의서 PDF를 확인**
- **주요 기입 포인트를 정확히 이해**
- **서면상에서 실수 없이 작성**
- 동의서 작성 후 **제출까지 이어지는 흐름 제공**

핵심 목표:

- 최소 **30% 동의 확보**
- 목표 **50% 참여**

사이트 핵심 기능:

1. 동의서 PDF 다운로드
2. PDF 기반 작성 가이드
3. 주요 작성 포인트 시각 안내
4. 제출 방법 안내
5. FAQ 제공

---

# 2. Tech Stack (Suggested)

Cursor에서 개발하기 쉬운 구조 기준

Framework: Next.js (App Router)  
Language: TypeScript  
Styling: TailwindCSS  
Component: Shadcn UI  
Deployment: Vercel  

PDF View: react-pdf 또는 pdf.js

---

# 3. Project Structure

```

/app
/page.tsx (Home)
/about/page.tsx
/process/page.tsx
/download/page.tsx
/guide/page.tsx
/example/page.tsx
/submit/page.tsx
/faq/page.tsx
/contact/page.tsx

/components
/Navbar.tsx
/Footer.tsx
/StepGuide.tsx
/PDFViewer.tsx
/HighlightBox.tsx
/ConsentProgress.tsx

/public
/pdf
consent-form.pdf

/styles
globals.css

```

---

# 4. Page Structure

## 4.1 Home Page

Purpose  
사용자가 사이트 목적을 즉시 이해하고  
동의서 작성 가이드로 이동하도록 유도

Sections

Hero Section

```

신당 12구역 공공도심복합개발 추진 안내
주민 동의서 작성 방법을 상세히 안내합니다.

```

CTA Buttons

- 동의서 다운로드
- 작성 방법 보기
- 주요 기입 포인트

Progress Section

```

현재 목표

최소 동의율
30%

목표 도전
50%

```

Process Section

STEP 1 사업 내용 확인  
STEP 2 동의서 PDF 확인  
STEP 3 주요 작성 포인트 확인  
STEP 4 서면 작성 및 제출

Quick Links

- 동의서 다운로드
- 작성 가이드
- 제출 방법
- FAQ

---

# 4.2 공공도심복합개발 소개 페이지

Route

```

/about

```

Content

- 공공도심복합개발 제도 설명
- 사업 추진 목적
- 주민 동의 절차 안내

Example Text

```

공공도심복합개발은
도심 내 노후 주거지를 정비하고
주거환경 개선을 위해 공공이 참여하여
추진되는 개발 방식입니다.

```

---

# 4.3 추진 절차 페이지

Route

```

/process

```

Sections

Flow

```

주민 동의 확보
↓
사업 후보지 신청
↓
사업지 선정
↓
사업 추진

```

Component

StepGuide.tsx

---

# 4.4 동의서 다운로드 페이지

Route

```

/download

```

Features

PDF 다운로드

Button

```

동의서 다운로드

```

Preview

PDFViewer Component

File

```

/public/pdf/consent-form.pdf

```

---

# 4.5 동의서 작성 가이드 (핵심 페이지)

Route

```

/guide

```

Main Feature

PDF + Highlight Guide

Layout

Left

PDF Preview

Right

작성 설명

Example

```

1. 성명 작성

동의서 상단 성명란에
소유자의 이름을 정확히 작성합니다.

주의사항

- 신분증 기준 이름 사용
- 공동명의 확인

```

---

Example Sections

### 성명

설명  
성명란에는 소유자의 이름을 정확히 기입합니다.

### 주소

설명  
대상 부동산 주소를 정확히 작성합니다.

### 연락처

설명  
연락 가능한 전화번호를 작성합니다.

### 서명

설명  
본인의 서명 또는 도장을 날인합니다.

### 날짜

설명  
작성 날짜를 기입합니다.

---

# 4.6 작성 예시 페이지

Route

```

/example

```

Features

Annotated PDF

Example

```

① 이름 작성 위치  
② 주소 작성 위치  
③ 연락처 작성 위치  
④ 서명 위치

```

Component

HighlightBox

---

# 4.7 제출 방법 안내

Route

```

/submit

```

Sections

Submission Methods

```

1. 담당자 전달
2. 지정 장소 제출
3. 안내된 방식으로 제출

```

Checklist

```

작성 전 체크

- 이름 작성
- 주소 작성
- 연락처 확인
- 서명 완료
- 날짜 기입

```

---

# 4.8 FAQ

Route

```

/faq

```

Example Questions

Q 동의서는 어디서 받나요?  
A 다운로드 페이지에서 PDF를 받을 수 있습니다.

Q 동의서는 어떻게 작성하나요?  
A 작성 가이드 페이지를 참고하여 서면에 직접 작성합니다.

Q 서명이 없으면 어떻게 되나요?  
A 서명 또는 날인이 없으면 확인이 어려울 수 있습니다.

---

# 4.9 Contact Page

Route

```

/contact

```

Sections

Contact Info

```

문의 전화
010-4920-5555

운영 시간
평일 09:00 ~ 18:00

```

Optional

문의 Form

Fields

- 이름
- 연락처
- 문의 내용

---

# 5. Core Components

## Navbar

Menu

```

홈
사업 소개
추진 절차
동의서 다운로드
작성 가이드
제출 방법
FAQ
문의

```

---

## ConsentProgress Component

Display

```

목표 동의율

30% 이상

목표

50%

```

Progress Bar UI

---

## PDFViewer Component

Use

```

react-pdf
or
pdf.js

```

Features

- zoom
- scroll
- highlight overlay

---

## HighlightBox Component

Used in

```

작성 가이드
작성 예시

```

Purpose

PDF 특정 영역 강조

---

# 6. UX Requirements

### Mobile First

주민 대부분 모바일 사용

---

### Large Typography

고령 사용자 고려

---

### Visual Guide

PDF 위에

```

여기에 작성
여기에 서명

```

같은 안내 표시

---

### Clear CTA

모든 페이지에 표시

```

동의서 다운로드

```

---

# 7. Accessibility

Font size minimum

```

16px

```

High contrast UI

Button size

```

min-height: 48px

```

---

# 8. Future Improvements

Possible features

- 동의서 작성 영상 가이드
- 동의율 현황 Dashboard
- QR 코드 공유 기능
- 지도 기반 구역 안내

---

# 9. Deployment

Recommended

```

Vercel

```

Domain Example

```

shindang12-consent.kr

```

---

# 10. Summary

이 프로젝트는 일반적인 재개발 홍보 사이트가 아니라  
**동의서 작성 가이드 중심 안내 플랫폼**입니다.

핵심 기능

1. PDF 다운로드
2. 작성 가이드
3. 주요 기입 포인트 설명
4. 제출 방법 안내

목표

```

최소 동의율
30%

목표
50%

---

# 11. 실행 방법 (개발용)

## 11.1 의존성 설치

프로젝트 루트(`/Users/jayden/Documents/GitHub/Namsan_Hillstate`)에서 다음 명령을 한 번만 실행합니다.

```bash
npm install
```

## 11.2 개발 서버 실행

```bash
npm run dev
```

이후 브라우저에서 아래 주소로 접속합니다.

```text
http://localhost:3000
```

## 11.3 PDF 파일 위치

동의서 PDF는 Next.js `public` 디렉터리 기준 아래 경로에서 제공합니다.

```text
public/pdf/consent-form.pdf
```

이미 기존 파일:

```text
(260311) 신당동 432번지 일대 동의서_v1.0.pdf
```

을 `public/pdf/consent-form.pdf`로 복사한 상태입니다.  
실제 배포 시에는 최신 버전의 동의서 PDF를 동일한 위치와 파일명으로 교체하면 됩니다.


```