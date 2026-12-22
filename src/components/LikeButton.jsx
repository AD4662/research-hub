"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      onClick={() => setLiked(!liked)}
      className={`cursor-pointer px-4 py-2 rounded-lg font-semibold ${
        liked ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-700"
      }`}
    >
      {liked ? "❤️ Liked" : "♡ Like"}
    </button>
  );
}
