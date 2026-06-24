import Link from "next/link";

export default function NotFound() {
  return (
    <main className="app-card max-w-2xl text-center">
      <h1 className="text-3xl font-bold text-violet-700">Todo를 찾을 수 없습니다.</h1>
      <p className="mt-2 text-sm text-slate-500">
        삭제되었거나 존재하지 않는 Todo입니다.
      </p>
      <Link className="primary-button mt-6 inline-block" href="/todos">
        목록으로 이동
      </Link>
    </main>
  );
}
