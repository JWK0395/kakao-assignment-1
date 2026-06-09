# React Todo App

기존 Vanilla JavaScript Todo 앱을 React 함수형 컴포넌트 구조로 마이그레이션한 프로젝트입니다.

## 주요 기능

- Todo 추가, 목록 조회, 인라인 수정, 완료 처리, 삭제
- 빈 입력값 예외 처리
- 전체 / 진행 중 / 완료 필터
- 선택한 날짜별 Todo 관리
- 이전 날짜 / 다음 날짜 / 오늘 이동
- localStorage 저장과 새로고침 후 데이터 유지
- 주간 날짜 목록과 날짜별 Todo 개수 표시
- 이전 주 / 다음 주 이동
- 오늘 날짜와 선택한 날짜 강조
- 선택한 날짜와 주차 정보의 localStorage 유지
- 기존 Vanilla 앱의 localStorage 데이터가 있으면 최초 실행 시 불러오기

## 사용 기술

- React 18
- Vite 5
- Tailwind CSS 4
- JavaScript
- Web Storage API(localStorage)

## 프로젝트 구조

```text
todo-react/
├── src/
│   ├── components/
│   │   ├── CalendarPanel.jsx
│   │   ├── TodoFilter.jsx
│   │   ├── TodoForm.jsx
│   │   ├── TodoItem.jsx
│   │   └── TodoList.jsx
│   ├── utils/
│   │   └── date.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js