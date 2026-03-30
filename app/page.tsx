"use client";

import { useState } from "react";

export default function LogicPuzzles() {
  const [difficulty, setDifficulty] = useState("medium");
  const [type, setType] = useState("syllogism");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const diffDesc = difficulty === "easy" ? "Beginner: straightforward logic with obvious patterns" : difficulty === "medium" ? "Intermediate: requires careful reading and multi-step reasoning" : "Advanced: complex, layered, requiring formal logic techniques";
    const typeDesc = type === "syllogism" ? "Categorical syllogisms: All/A Some/No statements, validity testing" : type === "truth-table" ? "Truth table construction and logical equivalence" : type === "conditional" ? "Conditional logic puzzles: if-then, biconditional, chain reasoning" : "Logical riddles and lateral logic problems with hidden constraints";

    const prompt = `You are an expert logician, mathematics professor, and puzzle master. Generate rich, varied logic puzzles, syllogisms, and truth-table exercises at the specified difficulty.

## Difficulty
${diffDesc}

## Puzzle Type
${typeDesc}

## Generate ALL of the following sections:

### THE PUZZLES
[Generate 4-6 puzzles/problems, each fully fleshed out. Number them P1, P2, etc. Each puzzle should:]
- **Have a clear, unambiguous problem statement**
- **Include all necessary information** (no hidden tricks, but real complexity)
- **Be solvable** — have a definite answer or valid logical conclusion
- **Vary in approach** even within the same type

### SOLUTION & REASONING (Appear After Puzzles)
[Present complete solutions with step-by-step reasoning for each puzzle. Show the work — how you got from problem to answer. This is educational, not just answer key.]

### TRUTH TABLES (if applicable)
[If generating truth-functional puzzles, include complete truth tables for key formulas. Show T/F values for each atomic proposition and the resulting compound formulas.]

### COMMON FALLACIES IN THIS DOMAIN
[3-5 logical errors people commonly make when tackling problems like these — name them, explain why they're wrong, and show the correct reasoning]

### LOGIC PRINCIPLES CHEAT SHEET
[For this puzzle type and difficulty, a concise reference of the key logical principles, rules of inference, or techniques needed:]
- Name each principle
- State it precisely (symbolically where appropriate)
- Give one example of its application

### CHALLENGE EXTENSIONS
[For each puzzle, suggest one "extend the problem" variation — a twist that makes the problem harder or generalizes it. Show the new problem, not the solution.]

### WHY THIS MATTERS
[A brief section on why training in ${typeDesc} reasoning matters — cognitive benefits, real-world applications, famous examples of where this logic has mattered]

Use markdown. Be precise. Logic is exact.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch { setOutput("Error connecting to generation service."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-pink-500/20 border border-pink-500/40 flex items-center justify-center text-2xl">🧩</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-pink-600">
              Logic Puzzle Generator
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Generate logic puzzles, syllogisms, truth tables, and reasoning challenges. Train your deductive mind.
          </p>
        </div>

        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-pink-500/20 text-pink-400 border border-pink-500/40" : "text-gray-400 hover:text-gray-200"}`}>
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-3">Difficulty</label>
              <div className="grid grid-cols-3 gap-2">
                {[{ value: "easy", label: "🌱 Easy", desc: "Beginner" }, { value: "medium", label: "🌿 Medium", desc: "Intermediate" }, { value: "hard", label: "🌳 Hard", desc: "Advanced" }].map((opt) => (
                  <button key={opt.value} onClick={() => setDifficulty(opt.value)} className={`py-2 px-3 rounded-xl border text-sm transition-all ${difficulty === opt.value ? "border-pink-500/60 bg-pink-500/10 text-pink-400" : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"}`}>
                    <div className="font-medium text-xs">{opt.label}</div>
                    <div className="text-xs mt-1 opacity-70">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-3">Puzzle Type</label>
              <div className="grid grid-cols-2 gap-2">
                {[{ value: "syllogism", label: "🗂️ Syllogisms" }, { value: "truth-table", label: "📊 Truth Tables" }, { value: "conditional", label: "🔗 Conditional" }, { value: "riddle", label: "❓ Logic Riddles" }].map((opt) => (
                  <button key={opt.value} onClick={() => setType(opt.value)} className={`py-2 px-3 rounded-xl border text-sm transition-all ${type === opt.value ? "border-pink-500/60 bg-pink-500/10 text-pink-400" : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleGenerate} disabled={loading} className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-pink-500/20 to-pink-600/20 border border-pink-500/50 text-pink-400 hover:from-pink-500/30 hover:to-pink-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {loading ? "⟳ Generating logic puzzles..." : "🧩 Generate Logic Puzzles"}
            </button>
          </div>
        )}

        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">🧩</div>
                <p className="text-gray-400 text-sm">Building logical challenges...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="p-6"><div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>{output}</div></div>
                <div className="px-6 pb-4"><button onClick={() => setActiveTab("form")} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">← New puzzles</button></div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">Your logic puzzles will appear here...</div>
            )}
          </div>
        )}
        <p className="text-center text-gray-600 text-xs mt-8">Powered by DeepSeek · Cycle 49 · Logic</p>
      </div>
    </div>
  );
}
