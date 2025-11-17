"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();

    const endpoint = mode === "login" ? "/api/login" : "/api/register";

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    let data = {};
    try {
      data = await res.json();
    } catch {
      setMessage("Invalid server response");
      return;
    }

    if (res.ok) {
      router.push("/admin/dashboard");
    } else {
      setMessage(data.error || "Something went wrong");
    }
  }

  return (
    <div className="min-h-screen p-8 flex items-center justify-center">
      <div className="w-full max-w-md bg-white dark:bg-zinc-800 rounded-xl p-6 shadow">
        <h1 className="text-xl font-bold mb-4">
          Admin — {mode === "login" ? "Login" : "Register"}
        </h1>

        {message && <div className="mb-4 text-red-600">{message}</div>}

        <form onSubmit={submit} className="space-y-4">
          <input
            placeholder="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          />

          <input
            placeholder="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-4 py-2 bg-black text-white rounded"
            >
              {mode === "login" ? "Login" : "Register"}
            </button>

            <button
              type="button"
              onClick={() =>
                setMode(mode === "login" ? "register" : "login")
              }
              className="px-3 py-2 border rounded"
            >
              {mode === "login" ? "Switch to Register" : "Switch to Login"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
