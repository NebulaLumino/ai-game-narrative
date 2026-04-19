"use client";

import { useState } from "react";

const ACCENT = "violet";

export default function GameNarrativePage() {
  const [genre, setGenre] = useState("");
  const [premise, setPremise] = useState("");
  const [tone, setTone] = useState("epic");
  const [length, setLength] = useState("medium");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!genre || !premise) {
      setError("Please fill in genre and premise.");
      return;
    }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          genre,
          premise,
          tone,
          length,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.story);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">⚔️</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-purple-500 bg-clip-text text-transparent">
              Game Narrative Generator
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Craft immersive story arcs, character journeys, and epic narratives for your video games.
          </p>
        </div>

        {/* Form */}
        <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Game Genre</label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="">Select genre</option>
                <option value="fantasy">Fantasy</option>
                <option value="sci-fi">Sci-Fi</option>
                <option value="horror">Horror</option>
                <option value="RPG">RPG</option>
                <option value="action-adventure">Action Adventure</option>
                <option value="mystery">Mystery</option>
                <option value="post-apocalyptic">Post-Apocalyptic</option>
                <option value="cyberpunk">Cyberpunk</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Tone</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="epic">Epic</option>
                <option value="dark">Dark & Gritty</option>
                <option value="whimsical">Whimsical</option>
                <option value="dramatic">Dramatic</option>
                <option value="lighthearted">Lighthearted</option>
                <option value="tragic">Tragic</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Story Length</label>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                <option value="short">Short Arc (1-2 acts)</option>
                <option value="medium">Medium Arc (3 acts)</option>
                <option value="long">Long Saga (multi-chapter)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Story Premise <span className="text-violet-400">*</span>
            </label>
            <textarea
              value={premise}
              onChange={(e) => setPremise(e.target.value)}
              placeholder="e.g., A lone ranger discovers a dying star holds the last fragment of an ancient civilization..."
              rows={4}
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
            />
          </div>

          {error && (
            <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-red-300 text-sm">
              {error}
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-500 hover:to-purple-600 disabled:opacity-50 text-white font-semibold py-4 rounded-xl transition-all duration-200 text-lg shadow-lg shadow-violet-900/30"
          >
            {loading ? "✨ Weaving your story..." : "⚔️ Generate Story Arc"}
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-violet-300">Your Game Narrative</h2>
              <button
                onClick={() => navigator.clipboard.writeText(result)}
                className="text-sm text-gray-400 hover:text-white transition-colors"
              >
                📋 Copy
              </button>
            </div>
            <div className="prose prose-invert prose-sm max-w-none">
              <pre className="whitespace-pre-wrap text-gray-300 font-sans text-sm leading-relaxed bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                {result}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
