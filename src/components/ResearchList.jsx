import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";
import { updateResearch, deleteResearch } from "@/app/dashboard/actions";

export default async function ResearchList() {
  await connection();

  const supabase = await createClient();

  const { data: research, error } = await supabase
    .from("research")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return <p>Failed to load articles: {error.message}</p>;
  }

  if (!research || research.length === 0) {
    return <p>No research articles yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {research.map((article) => (
        <div key={article.id} className="border rounded-xl p-5 space-y-4">
          {/* Article information */}

          <div className="space-y-2">
            <span className="text-sm text-blue-600 font-medium">
              {article.category}
            </span>

            <h2 className="text-xl font-bold">{article.title}</h2>

            <p className="text-slate-600 leading-6">{article.description}</p>

            <p className="text-xs text-slate-400">Article ID: {article.id}</p>
          </div>

          {/* Edit interface */}

          <details className="border-t pt-3">
            <summary className="cursor-pointer text-blue-600 font-medium">
              Edit Article
            </summary>

            <form action={updateResearch} className="space-y-3 mt-4">
              <input type="hidden" name="id" value={article.id} />

              <div>
                <label className="block text-sm font-medium mb-1">Title</label>

                <input
                  type="text"
                  name="title"
                  defaultValue={article.title}
                  required
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>

                <textarea
                  name="description"
                  defaultValue={article.description}
                  rows="4"
                  required
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Category
                </label>

                <input
                  type="text"
                  name="category"
                  defaultValue={article.category}
                  required
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Save Changes
              </button>
            </form>
          </details>
          <form action={deleteResearch}>
            <input type="hidden" name="id" value={article.id} />

            <button
              type="submit"
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Delete Article
            </button>
          </form>
        </div>
      ))}
    </div>
  );
}
