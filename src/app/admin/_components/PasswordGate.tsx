// components/PasswordGate.tsx
"use client";

import { SubmitEvent, ReactNode, useState } from "react";

export default function PasswordGate({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      setUnlocked(true);
    } else {
      setError(true);
    }
  }

  if (unlocked) return <>{children}</>;

  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0)] grid place-items-center z-9999">
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 p-16 bg-[url(/assets/background_images/pattern_bg.jpg)] border-(--pink) border-2"
      >
        <h2 className="mx-auto text-4xl">Admin</h2>
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          autoFocus
          className="bg-(--black) border p-2"
        />
        <button
          type="submit"
          className="border p-1  m-auto px-4 bg-(--black) hover:cursor-pointer duration-200 hover:border-(--pink)"
        >
          Enter
        </button>
        {error && <p role="alert">Wrong password</p>}
      </form>
    </div>
  );
}
