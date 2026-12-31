import StatCard from "@/components/StatCard";
import ResearchCard from "@/components/ResearchCard";
import SearchBar from "@/components/SearchBar";
import ResearchList from "@/components/ResearchList";
import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      {/* Welcome Section */}

      <section>
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome back, Explorer! 👋
        </h1>

        <p className="text-slate-500 mt-2">
          Here's what's happening in your research workspace.
        </p>
      </section>

      {/* Search Section */}
      <section className="bg-white p-6 rounded-xl border border-slate-200">
        <h2 className="text-xl font-bold text-slate-900 mb-4">
          Find something interesting
        </h2>

        <SearchBar />
      </section>

      {/* Statistics */}

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Saved Research"
          value="24"
          description="Your bookmarked topics"
        />

        <StatCard
          title="Research Notes"
          value="12"
          description="Your personal notes"
        />

        <StatCard
          title="Collections"
          value="5"
          description="Your organized folders"
        />
      </section>

      {/* Recent Research */}

      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            Discover Research
          </h2>

          <button className="text-blue-600 font-semibold">View all</button>
        </div>

        {/* <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {researchData.map((research) => (
            <ResearchCard
              key={research.id}
              title={research.title}
              category={research.category}
              description={research.description}
            />
          ))}
        </div> */}

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Your Research Articles</h2>

          <Suspense fallback={<p>Loading research articles...</p>}>
            <ResearchList />
          </Suspense>
        </section>
      </section>
    </div>
  );
}
