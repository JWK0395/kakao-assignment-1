import { useState } from "react";

function TodoForm({ onAdd }) {
  const [text, setText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedText = text.trim();

    if (!trimmedText) {
      setErrorMessage("할 일을 입력해주세요.");
      return;
    }

    onAdd(trimmedText);
    setText("");
    setErrorMessage("");
  }

  function handleChange(event) {
    setText(event.target.value);

    if (errorMessage) {
      setErrorMessage("");
    }
  }

  return (
    <>
      <form
        className="flex gap-2"
        noValidate
        onSubmit={handleSubmit}
      >
        <label className="sr-only" htmlFor="todoInput">
          새로운 할 일
        </label>

        <input
          id="todoInput"
          className="min-w-0 flex-1 rounded-[10px] border border-[#e8e5ee] px-[13px] py-3 outline-none transition focus:border-[#672be0] focus:ring-3 focus:ring-[#672be0]/15"
          type="text"
          maxLength="80"
          autoComplete="off"
          placeholder="할 일을 입력하세요"
          value={text}
          onChange={handleChange}
        />

        <button
          className="rounded-[10px] bg-[#672be0] px-[17px] py-3 font-bold text-white transition hover:-translate-y-px hover:bg-[#4f1eb4]"
          type="submit"
        >
          추가
        </button>
      </form>

      <p
        className="mt-[7px] min-h-5 text-[13px] text-[#c53d53]"
        aria-live="polite"
      >
        {errorMessage}
      </p>
    </>
  );
}

export default TodoForm;