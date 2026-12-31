import CreateResearchForm from "@/components/createResearchForm";

export default function CreateResearchPage() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold">Create Research</h1>
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold">Research Dashboard</h1>

        <CreateResearchForm />
      </div>
    </main>
  );
}
