export default function TodoLoading() {
  return (
    <main className="app-card" aria-busy="true" aria-label="Todo 불러오는 중">
      <div className="mx-auto h-12 w-52 animate-pulse rounded-xl bg-violet-100" />
      <div className="mt-6 h-64 animate-pulse rounded-3xl bg-violet-50" />
      <div className="mt-5 h-12 animate-pulse rounded-xl bg-slate-100" />
      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="h-11 animate-pulse rounded-xl bg-slate-100" />
        <div className="h-11 animate-pulse rounded-xl bg-slate-100" />
        <div className="h-11 animate-pulse rounded-xl bg-slate-100" />
      </div>
      <div className="mt-6 grid gap-2">
        <div className="h-16 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-16 animate-pulse rounded-2xl bg-slate-100" />
      </div>
    </main>
  );
}
