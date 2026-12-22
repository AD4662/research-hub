"use client";

import { useState } from "react";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  function handleSearch() {
    console.log("Searching for:", search);
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search research topics..."
        className="flex-1 border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
      >
        Search
      </button>
    </div>
  );
}
