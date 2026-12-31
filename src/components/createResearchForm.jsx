import { createResearch } from "@/app/dashboard/actions";

export default function CreateResearchForm() {
  return (
    <form action={createResearch} className="max-w-xl space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Article Title</label>

        <input
          type="text"
          name="title"
          placeholder="Enter article title"
          required
          className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>

        <textarea
          name="description"
          placeholder="Write your research description"
          required
          rows="4"
          className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Category</label>

        <input
          type="text"
          name="category"
          placeholder="e.g. Artificial Intelligence"
          required
          className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Publish Article
      </button>
    </form>
  );
}
