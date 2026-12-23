import SignupForm from "./SignupForm";

export default function SignupPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-bold text-center mb-2">
          Create your account
        </h1>

        <p className="text-gray-500 text-center mb-6">
          Join ResearchHub and start exploring.
        </p>

        <SignupForm />
      </div>
    </main>
  );
}
