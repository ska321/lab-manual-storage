"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [manuals, setManuals] = useState([]);
  const [selected, setSelected] = useState(null);

  async function fetchList() {
    const res = await fetch("/api/list");
    const data = await res.json();
    setManuals(data);
  }

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto bg-white dark:bg-zinc-800 rounded-xl shadow p-8">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Lab Manual Storage</h1>
          <a
            href="/admin"
            className="text-sm px-3 py-2 border rounded hover:bg-zinc-100 dark:hover:bg-zinc-700"
          >
            Admin
          </a>
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          <aside>
            <h2 className="font-semibold mb-3">Available Manuals</h2>
            <div className="flex flex-col gap-2">
              {manuals.length === 0 && (
                <p className="text-sm">No manuals uploaded.</p>
              )}

              {manuals.map((m) => (
                <button
                  key={m._id}               // ✅ FIXED — use MongoDB _id
                  onClick={() =>
                    setSelected(`/uploads/${m.filename}`) // ✅ FIXED — correct file path
                  }
                  className="text-left p-3 rounded border hover:bg-zinc-50 dark:hover:bg-zinc-700"
                >
                  <div className="font-medium">{m.title}</div>
                  <div className="text-xs text-zinc-500">{m.filename}</div>
                </button>
              ))}
            </div>
          </aside>

          <main className="md:col-span-2">
            <h2 className="font-semibold mb-3">Viewer</h2>
            <div className="w-full h-[600px] border rounded overflow-hidden">
              {selected ? (
                <iframe src={selected} className="w-full h-full" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-500">
                  Select a manual to view
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
