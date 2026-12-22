import Link from "next/link";

export default function ResearchCard({ id, title, category, description }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      {/* Category */}
      <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
        {category}
      </span>

      {/* Title */}
      <h3 className="text-xl font-bold text-slate-900 mt-5">{title}</h3>

      {/* Description */}
      <p className="text-sm text-slate-500 mt-3 leading-6">{description}</p>

      {/* View Details */}
      <Link
        href={`/research/${id}`}
        className="inline-block mt-6 text-blue-600 hover:text-blue-800 font-semibold text-sm"
      >
        View Details →
      </Link>
    </div>
  );
}
