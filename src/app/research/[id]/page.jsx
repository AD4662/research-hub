import { notFound } from "next/navigation";

const researchData = [
  {
    id: "101",
    title: "Introduction to Artificial Intelligence",
    category: "Technology",
    description:
      "Artificial Intelligence enables machines to perform tasks that typically require human intelligence.",
    author: "ResearchHub Team",
  },
  {
    id: "102",
    title: "Exploring the Universe",
    category: "Space",
    description:
      "Explore galaxies, stars, planets and the mysteries of our universe.",
    author: "Space Research Team",
  },
  {
    id: "103",
    title: "Understanding Quantum Computing",
    category: "Science",
    description:
      "Quantum computing uses principles of quantum mechanics to process information.",
    author: "Science Research Team",
  },
];

export default async function ResearchDetailsPage({ params }) {
  const { id } = await params;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );
  if (!response.ok) {
    if (response.status === 404) {
      notFound();
    }
  }
  const research = await response.json();
  // const research = researchData.find((item) => item.id == id);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <span className="text-sm text-blue-600 font-semibold">
        Research Article
      </span>

      <h1 className="text-3xl font-bold text-slate-900 capitalize">
        {research.title}
      </h1>

      <p className="text-slate-600 leading-7">{research.body}</p>

      <p className="text-sm text-slate-400">Research ID: {research.id}</p>
    </div>
  );
}
