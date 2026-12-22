export default function StatCard({ title, value, description }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <p className="text-sm text-slate-500">{title}</p>

      <h3 className="text-3xl font-bold text-slate-900 mt-3">{value}</h3>

      <p className="text-sm text-slate-500 mt-2">{description}</p>
    </div>
  );
}
