import LikeButton from "@/components/LikeButton";

export default function LikesDemoPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Research Articles</h1>

      <div className="bg-white border border-slate-200 p-6 rounded-xl">
        <h2 className="text-xl font-bold">Artificial Intelligence</h2>

        <p className="text-slate-600 mt-3">
          Explore how artificial intelligence is changing the world.
        </p>

        <div className="mt-5">
          <LikeButton />
        </div>
      </div>
    </div>
  );
}
