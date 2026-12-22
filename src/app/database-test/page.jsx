import { Suspense } from "react";
import ResearchList from "./ResearchList";

export default function DatabaseTestPage() {
  return (
    <div>
      <h1>Research Articles</h1>

      <Suspense fallback={<p>Loading research articles...</p>}>
        <ResearchList />
      </Suspense>
    </div>
  );
}
