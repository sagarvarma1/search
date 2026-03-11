"use client";

import { useState } from "react";
import { Company } from "@/lib/types";
import CompanyCard from "@/components/CompanyCard";

const SUGGESTIONS = [
  "AI search APIs",
  "Developer tools",
  "Vertical SaaS for healthcare",
  "Climate tech startups",
  "AI code generation",
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  async function handleSearch(market: string) {
    if (!market.trim()) return;

    setLoading(true);
    setError(null);
    setSearched(true);
    setCompanies([]);

    try {
      const res = await fetch("/api/discover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ market: market.trim() }),
      });

      if (!res.ok) {
        throw new Error("Failed to discover companies");
      }

      const data = await res.json();
      setCompanies(data.companies);
    } catch {
      setError("Something went wrong. Please check your API key and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Hero section */}
      {!searched && (
        <div className="text-center mt-20 mb-12">
          <h1 className="text-5xl font-bold tracking-tight mb-4">
            Market Intelligence,{" "}
            <span className="text-blue-400">Instantly</span>
          </h1>
          <p className="text-lg text-white/50 max-w-xl mx-auto">
            Enter any market or industry. We&apos;ll discover competitors,
            extract company profiles, and surface the latest news — all powered
            by Parallel&apos;s AI search APIs.
          </p>
        </div>
      )}

      {/* Search bar */}
      <div className={`max-w-2xl mx-auto ${searched ? "mt-4" : "mt-8"}`}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch(query);
          }}
          className="flex gap-3"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter a market or industry (e.g. AI search APIs)"
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/25 transition"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/30 disabled:cursor-not-allowed text-white font-medium px-6 py-3 rounded-lg transition"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="animate-spin h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Searching...
              </span>
            ) : (
              "Discover"
            )}
          </button>
        </form>

        {/* Suggestions */}
        {!searched && (
          <div className="flex flex-wrap gap-2 mt-4 justify-center">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setQuery(s);
                  handleSearch(s);
                }}
                className="text-sm bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-white/60 hover:text-white hover:border-white/20 transition"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="max-w-2xl mx-auto mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-3 text-white/50">
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Discovering companies in this market...
          </div>
          <p className="text-white/30 text-sm mt-2">
            This may take 30-60 seconds as we search the web
          </p>
        </div>
      )}

      {/* Results */}
      {!loading && companies.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-1">
            {companies.length} Companies Found
          </h2>
          <p className="text-white/40 text-sm mb-6">
            Click on a company to view detailed profile and latest news
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {companies.map((company) => (
              <CompanyCard key={company.candidate_id} company={company} />
            ))}
          </div>
        </div>
      )}

      {/* No results */}
      {!loading && searched && companies.length === 0 && !error && (
        <div className="text-center mt-16 text-white/40">
          No companies found. Try a different market or broader search terms.
        </div>
      )}
    </div>
  );
}
