import ResearchCard from "@/components/ResearchCard";

const savedResearch = [
  {
    id: 1,
    title: "Artificial Intelligence",
    category: "Technology",
    description:
      "Understanding modern AI, machine learning and its applications.",
  },
  {
    id: 2,
    title: "Black Holes",
    category: "Astronomy",
    description: "Explore the mysterious nature of black holes and spacetime.",
  },
  {
    id: 3,
    title: "Quantum Computing",
    category: "Science",
    description: "Learn how quantum computers process information.",
  },
];

export default function SavedResearchPage() {
  return (
    <div className="space-y-8">
      {/* Heading */}
      <section>
        <h1 className="text-3xl font-bold text-slate-900">Saved Research</h1>

        <p className="text-slate-500 mt-2">
          All your bookmarked research topics in one place.
        </p>
      </section>

      {/* Research Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {savedResearch.map((research) => (
          <ResearchCard
            key={research.id}
            id={research.id}
            title={research.title}
            category={research.category}
            description={research.description}
          />
        ))}
      </section>
    </div>
  );
}
