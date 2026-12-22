export default function Loading() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="animate-pulse space-y-5">
        <div className="h-4 bg-slate-200 rounded w-32"></div>
        <div className="h-8 bg-slate-200 rounded w-3/4"></div>
        <div className="h-4 bg-slate-200 rounded w-full"></div>
        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
      </div>

      <p className="text-slate-500 mt-6">Loading research...</p>
    </div>
  );
}
