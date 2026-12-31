import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-full md:w-64 md:min-h-screen bg-slate-950 text-white p-4 md:p-6">
      <Link href="/">
        <h1 className="text-xl md:text-2xl font-bold mb-4 md:mb-10">
          ResearchHub
        </h1>
      </Link>

      <nav className="flex flex-wrap md:flex-col gap-2">
        <Link
          href="/dashboard"
          className="bg-blue-600 px-3 py-2 md:p-3 rounded-lg text-sm"
        >
          Dashboard
        </Link>

        <Link
          href="/research"
          className="px-3 py-2 md:p-3 rounded-lg hover:bg-slate-800 text-sm"
        >
          Explore Research
        </Link>

        <Link
          href="/dashboard/saved"
          className="px-3 py-2 md:p-3 rounded-lg hover:bg-slate-800 text-sm"
        >
          Saved Research
        </Link>

        <Link
          href="/dashboard/notes"
          className="px-3 py-2 md:p-3 rounded-lg hover:bg-slate-800 text-sm"
        >
          My Notes
        </Link>

        <Link
          href="/dashboard/collections"
          className="px-3 py-2 md:p-3 rounded-lg hover:bg-slate-800 text-sm"
        >
          Collections
        </Link>

        <Link
          href="/dashboard/create-research"
          className="px-3 py-2 md:p-3 rounded-lg hover:bg-slate-800 text-sm"
        >
          Create Research
        </Link>
      </nav>
    </aside>
  );
}
