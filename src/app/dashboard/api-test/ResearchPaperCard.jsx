export default function ResearchPaperCard({ paper }) {
  const title = paper.title?.[0] || "Untitled Research Paper";

  const authors =
    paper.author
      ?.slice(0, 3)
      .map((author) => [author.given, author.family].filter(Boolean).join(" "))
      .filter(Boolean)
      .join(", ") || "Unknown authors";

  const year =
    paper.published?.["date-parts"]?.[0]?.[0] ||
    paper["published-print"]?.["date-parts"]?.[0]?.[0] ||
    paper.created?.["date-parts"]?.[0]?.[0];

  const subjects = paper.subject?.slice(0, 3) || [];

  return (
    <article className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
          {paper.type?.replaceAll("-", " ") || "Research"}
        </span>

        {year && <span className="text-sm text-gray-500">{year}</span>}
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-3">{title}</h2>

      <p className="text-sm text-gray-600 mb-4">
        {authors}
        {paper.author?.length > 3 && " and others"}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {subjects.map((subject) => (
          <span
            key={subject}
            className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
          >
            {subject}
          </span>
        ))}
      </div>

      <div className="border-t pt-4 flex justify-between items-center gap-3">
        <p className="text-xs text-gray-500 truncate">
          DOI: {paper.DOI || "Not available"}
        </p>

        {paper.DOI && (
          <a
            href={`https://doi.org/${paper.DOI}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap"
          >
            Read Paper →
          </a>
        )}
      </div>
    </article>
  );
}
