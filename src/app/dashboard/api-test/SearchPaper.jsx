"use client";

import { useEffect, useState } from "react";
import ResearchPaperCard from "./ResearchPaperCard";

export default function SearchPapers() {
  const [query, setQuery] = useState("artificial intelligence");
  const [debouncedQuery, setDebouncedQuery] = useState(
    "artificial intelligence",
  );

  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  // Pagination states
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const rows = 5;

  // STEP 1: Debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      setOffset(0);
      setPapers([]);
      setHasMore(true);
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  function getPublicationYear(paper) {
    return (
      paper.published?.["date-parts"]?.[0]?.[0] ||
      paper["published-print"]?.["date-parts"]?.[0]?.[0] ||
      paper.created?.["date-parts"]?.[0]?.[0] ||
      0
    );
  }

  const sortedPapers = [...papers].sort((a, b) => {
    const yearA = getPublicationYear(a);
    const yearB = getPublicationYear(b);

    if (!yearA) return 1;
    if (!yearB) return -1;

    if (sortOrder === "newest") {
      return yearB - yearA;
    }

    return yearA - yearB;
  });

  // STEP 2: Fetch papers
  useEffect(() => {
    const controller = new AbortController();

    async function fetchPapers() {
      if (!debouncedQuery.trim()) {
        setPapers([]);
        setHasMore(false);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://api.crossref.org/works?query=${encodeURIComponent(debouncedQuery)}&rows=${rows}&offset=${offset}`,
          {
            signal: controller.signal,
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch research papers");
        }

        const result = await response.json();

        const newPapers = result.message.items;
        const totalResults = result.message["total-results"];

        setPapers((prevPapers) =>
          offset === 0 ? newPapers : [...prevPapers, ...newPapers],
        );

        setHasMore(offset + newPapers.length < totalResults);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPapers();

    return () => controller.abort();
  }, [debouncedQuery, offset]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Research Paper Explorer</h1>

      <div className="mb-8 flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search research papers..."
          className="border rounded-lg p-3 flex-1"
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border rounded-lg p-3 bg-white"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {loading && (
        <p className="text-gray-500 mb-4">Searching research papers...</p>
      )}

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {!loading && !error && papers.length === 0 && (
        <p className="text-gray-500">No research papers found.</p>
      )}

      <div className="space-y-4">
        {papers.map((paper, index) => (
          <ResearchPaperCard key={paper.DOI || index} paper={paper} />
        ))}
      </div>

      {hasMore && papers.length > 0 && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setOffset((prev) => prev + rows)}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}
