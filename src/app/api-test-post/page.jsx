"use client";

export default function APITestPost() {
  async function sendPaper() {
    const paper = {
      title: "Introduction to Machine Learning",
      author: "Andrew Ng",
      year: 2025,
    };

    const response = await fetch("/api/papers", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(paper),
    });

    const result = await response.json();

    console.log(result);
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-4">POST API Testing</h1>

      <button
        onClick={sendPaper}
        className="bg-blue-600 text-white px-5 py-3 rounded-lg"
      >
        Send Paper
      </button>
    </div>
  );
}
