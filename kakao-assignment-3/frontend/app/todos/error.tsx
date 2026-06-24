"use client";

interface TodoErrorProps {
  reset: () => void;
}

export default function TodoError({ reset }: TodoErrorProps) {
  return (
    <main className="app-card max-w-2xl text-center">
      <p className="text-5xl" aria-hidden="true">
        ⚠️
      </p>
      <h1 className="mt-4 text-2xl font-bold text-violet-700">
        Todo 목록을 불러오지 못했습니다.
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        FastAPI 서버가 실행 중인지 확인한 뒤 다시 시도해주세요.
      </p>
      <button className="primary-button mt-6" type="button" onClick={reset}>
        다시 시도
      </button>
    </main>
  );
}
