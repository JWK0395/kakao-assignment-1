"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function TodoSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.get("search") ?? "";
  const [keyword, setKeyword] = useState(currentSearch);

  useEffect(() => {
    setKeyword(currentSearch);
  }, [currentSearch]);

  function moveToSearch(search: string) {
    const params = new URLSearchParams(searchParams.toString());
    const trimmedSearch = search.trim();

    if (trimmedSearch) {
      params.set("search", trimmedSearch);
    } else {
      params.delete("search");
    }

    const queryString = params.toString();
    router.push(queryString ? `/todos?${queryString}` : "/todos");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    moveToSearch(keyword);
  }

  return (
    <form className="flex gap-2" role="search" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="todo-search">
        Todo 검색
      </label>

      <input
        id="todo-search"
        className="form-input min-w-0 flex-1"
        type="search"
        maxLength={80}
        placeholder="할 일을 검색하세요"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
      />

      <button className="primary-button" type="submit">
        검색
      </button>

      {currentSearch && (
        <button
          className="secondary-button"
          type="button"
          onClick={() => {
            setKeyword("");
            moveToSearch("");
          }}
        >
          초기화
        </button>
      )}
    </form>
  );
}
