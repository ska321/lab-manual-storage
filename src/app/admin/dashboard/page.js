"use client";

import { useState } from "react";

export default function Dashboard() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  async function upload(e) {
    e.preventDefault();

    const fd = new FormData();
    fd.append("title", title);
    fd.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: fd,
    });

    const data = await res.json();
    setMessage(res.ok ? "Uploaded successfully!" : data.error);
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {message && <p className="text-green-600">{message}</p>}

      <form onSubmit={upload} className="space-y-4">
        <input
          type="text"
          placeholder="Manual Title"
          className="border px-3 py-2 rounded w-full"
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="file"
          accept="application/pdf"
          className="border px-3 py-2 rounded w-full"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />

        <button className="px-4 py-2 bg-black text-white rounded">
          Upload PDF
        </button>
      </form>
    </div>
  );
}
