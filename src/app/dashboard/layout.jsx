import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

async function ProtectedDashboard({ children }) {
  // Wait for an actual incoming request
  await connection();

  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 min-w-0">
        <Header />

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<p>Loading dashboard...</p>}>
      <ProtectedDashboard>{children}</ProtectedDashboard>
    </Suspense>
  );
}
