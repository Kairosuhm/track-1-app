import { useState } from "react";
import type { FormEvent } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

function App() {
  const [text, setText] = useState("");

  const quotes = useQuery(api.quotes.getQuotes);
  const addQuote = useMutation(api.quotes.addQuote);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmed = text.trim();
    if (!trimmed) return;

    await addQuote({ text: trimmed });
    setText("");
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-md p-6">
        <h1 className="text-3xl font-bold mb-2">Quote Saver</h1>
        <p className="text-gray-600 mb-6">
          Type a quote and save it to your database.
        </p>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a quote..."
            className="flex-1 border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Save
          </button>
        </form>

        <section>
          <h2 className="text-xl font-semibold mb-3">Saved Quotes</h2>

          {quotes === undefined ? (
            <p className="text-gray-500">Loading...</p>
          ) : quotes.length === 0 ? (
            <p className="text-gray-500">No quotes yet.</p>
          ) : (
            <ul className="space-y-2">
              {quotes.map((quote) => (
                <li
                  key={quote._id}
                  className="border rounded-lg px-4 py-3 bg-gray-50"
                >
                  {quote.text}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;