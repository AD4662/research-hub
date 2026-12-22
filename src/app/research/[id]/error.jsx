"use client";

export default function Error({ error, reset }) {
  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-bold text-red-600">Something went wrong!</h2>

      <p className="text-slate-600 mt-3">
        We couldn't load this research article.
      </p>

      <button
        onClick={() => reset()}
        className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        Try Again
      </button>
    </div>
  );
}
