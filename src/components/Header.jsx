import LogoutButton from "./LogoutButton";

export default function Header() {
  return (
    <header className="min-h-20 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-4 bg-white">
      <div>
        <h2 className="text-lg sm:text-xl font-semibold text-slate-800">
          Dashboard
        </h2>

        <p className="text-xs sm:text-sm text-slate-500">
          Manage your research workspace
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="bg-slate-100 px-3 sm:px-4 py-2 rounded-lg text-slate-700 text-sm">
          Notifications
        </button>

        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
          U
        </div>

        <LogoutButton />
      </div>
    </header>
  );
}
