"use client";

import { useState, useEffect } from "react";
import { createNotesActor } from "../declarations/notes";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [actor, setActor] = useState(null);

  useEffect(() => {
    const init = async () => {
      const a = await createNotesActor();
      setActor(a);
      await fetchNotes(a);
    };
    init();
  }, []);

  const fetchNotes = async (a) => {
    const result = await a.getNotes();
    setNotes(result);
  };

  const addNote = async () => {
    if (!input.trim() || !actor) return;
    setLoading(true);
    await actor.addNote(input.trim());
    setInput("");
    await fetchNotes(actor);
    setLoading(false);
  };

  const deleteNote = async (id) => {
    if (!actor) return;
    await actor.deleteNote(id);
    await fetchNotes(actor);
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">ICP Notes</h1>
          <p className="text-gray-400 mt-1 text-sm">
            On-chain notes stored on the Internet Computer
          </p>
        </div>

        {/* Input */}
        <div className="flex gap-2 mb-8">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addNote()}
            placeholder="Write a note..."
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500"
          />
          <button
            onClick={addNote}
            disabled={loading}
            className="bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-5 py-2 rounded-lg font-medium transition-colors"
          >
            {loading ? "Saving..." : "Add"}
          </button>
        </div>

        {/* Notes */}
        <div className="space-y-3">
          {notes.length === 0 && (
            <p className="text-gray-500 text-sm text-center py-8">
              No notes yet. Add one above.
            </p>
          )}
          {notes.map((note) => (
            <div
              key={Number(note.id)}
              className="flex items-start justify-between bg-gray-800 border border-gray-700 rounded-lg px-4 py-3"
            >
              <div>
                <p className="text-white">{note.content}</p>
                <p className="text-gray-500 text-xs mt-1">ID: {Number(note.id)}</p>
              </div>
              <button
                onClick={() => deleteNote(note.id)}
                className="text-gray-500 hover:text-red-400 transition-colors ml-4 text-sm"
              >
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}