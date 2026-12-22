import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold">ResearchHub</h1>

        <div className="flex gap-6 text-slate-300">
          <Link href="/">Home</Link>
          <Link href="/research">Research</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h2 className="text-5xl font-bold max-w-3xl">
          Your Personal Research Workspace
        </h2>

        <p className="text-slate-400 mt-6 max-w-xl text-lg">
          Discover interesting topics, save your research, and organize your
          knowledge in one place.
        </p>

        <Link
          href="/research"
          className="mt-8 bg-blue-600 hover:bg-blue-700 px-7 py-3 rounded-lg font-semibold"
        >
          Explore Research
        </Link>
      </section>
    </main>
  );
}
