# 시민 제안 게시판

경기도 시흥시 시민들이 익명으로 제안을 접수하고 확인할 수 있는 참여형 플랫폼입니다.

## 주요 기능

- **익명 제안 접수** — 로그인 없이 누구나 제안 제출 가능
- **제안 목록 & 상세 보기** — 접수된 제안을 카드 형태로 열람
- **현황 대시보드** — 전체/오늘/이번 달 건수 요약 카드, 7일 추이 꺾은선 차트, 월별 막대 차트
- **Supabase 실시간 연동** — 제출 즉시 DB 저장 및 목록 반영

## 기술 스택

| 항목 | 선택 |
|------|------|
| 프레임워크 | Next.js (App Router) |
| 언어 | TypeScript |
| 스타일 | Tailwind CSS v4 |
| 차트 | Recharts |
| 백엔드 | Supabase (PostgreSQL) |

## 시작하기

```bash
# 패키지 설치
npm install

# 환경 변수 설정
cp .env.local.example .env.local
# .env.local에 Supabase URL과 Anon Key 입력

# 개발 서버 실행
npm run dev
```

## 환경 변수

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Supabase 테이블 구조

```sql
CREATE TABLE proposals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  tag text,
  created_at timestamptz DEFAULT now()
);
```

RLS 정책: SELECT 및 INSERT 모두 공개 허용 (익명 게시판)

## 디자인 시스템

Stripe 스타일 디자인 토큰 기반

- Primary: Electric Iris `#533afd`
- Background: Mist `#e5edf5`
- Font: Manrope (Google Fonts)
