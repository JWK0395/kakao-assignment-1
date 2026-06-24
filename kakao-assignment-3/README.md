# 3차 과제 - Next.js Todo 앱

기존 `todo-react` 프로젝트의 화면 구성과 기능을 참고하여, 코드를 그대로 옮기지 않고 Next.js App Router와 FastAPI 구조로 새로 작성한 프로젝트입니다.

## 구현 기능

- 날짜별 Todo 생성, 조회, 수정, 완료 처리, 삭제
- 주간 달력과 날짜 이동
- 전체 / 진행 중 / 완료 서버 필터
- 서버 기반 Todo 검색
- 필터와 검색 상태를 URL 쿼리 파라미터로 유지
- FastAPI + SQLAlchemy + SQLite 데이터 저장
- Next.js API Route를 통한 프론트엔드-백엔드 연동
- Server Component / Client Component 분리
- 로딩, 에러, 빈 목록 화면
- 환경변수를 이용한 API URL 및 DB URL 관리

## 프로젝트 구조

```text
kakao-assignment-3/
├── frontend/   # Next.js App Router
└── backend/    # FastAPI + SQLite
```

## 실행 방법

### 1. 백엔드

```bash
cd backend
python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

- API: `http://localhost:8000`
- Swagger: `http://localhost:8000/docs`

### 2. 프론트엔드

```bash
cd frontend
npm install
npm run dev
```

- Todo 페이지: `http://localhost:3000/todos`
