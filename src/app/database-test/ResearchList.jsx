import { createClient } from "@/lib/utils/supabase/client";

export default async function DatabaseTestPage() {
  const supabase = createClient();
  const { data, error } = await supabase.from("research").select("*");
  if (error) {
    return <p>Error: {error.message}</p>;
  }
  console.log(data);
  return (
    <div className="p-10">
      {data.length > 0 ? (
        <ul>
          {data.map((research) => {
            return (
              <div key={research.id}>
                <h1>{research.title}</h1>
                <p>{research.description}</p>
                <p>{research.category}</p>
              </div>
            );
          })}
        </ul>
      ) : (
        <p>No research articles found.</p>
      )}
    </div>
  );
}
