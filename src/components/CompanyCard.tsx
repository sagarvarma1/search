"use client";

import { useState } from "react";
import { Company, CompanyProfile, NewsItem } from "@/lib/types";
import CompanyModal from "./CompanyModal";

export default function CompanyCard({ company }: { company: Company }) {
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState<CompanyProfile | null>(null);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingNews, setLoadingNews] = useState(false);
  const [citations, setCitations] = useState<
    { url: string; title?: string | null }[]
  >([]);

  async function handleOpen() {
    setOpen(true);

    // Fetch profile and news in parallel
    if (!profile) {
      setLoadingProfile(true);
      fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: company.name,
          companyUrl: company.url,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          setProfile(data.profile);
          setCitations(data.citations || []);
        })
        .catch(console.error)
        .finally(() => setLoadingProfile(false));
    }

    if (news.length === 0) {
      setLoadingNews(true);
      fetch("/api/news", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName: company.name }),
      })
        .then((res) => res.json())
        .then((data) => setNews(data.news || []))
        .catch(console.error)
        .finally(() => setLoadingNews(false));
    }
  }

  // Extract domain from URL for display
  const domain = (() => {
    try {
      return new URL(
        company.url.startsWith("http")
          ? company.url
          : `https://${company.url}`
      ).hostname.replace("www.", "");
    } catch {
      return company.url;
    }
  })();

  return (
    <>
      <button
        onClick={handleOpen}
        className="text-left bg-white/[0.03] border border-white/10 rounded-xl p-5 hover:border-blue-400/30 hover:bg-white/[0.05] transition group"
      >
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold group-hover:text-blue-400 transition">
            {company.name}
          </h3>
          <svg
            className="w-4 h-4 text-white/20 group-hover:text-blue-400 transition mt-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
        <p className="text-sm text-white/40 mb-3 font-mono">{domain}</p>
        <p className="text-sm text-white/60 line-clamp-3">
          {company.description || "Click to load company details"}
        </p>
      </button>

      {open && (
        <CompanyModal
          company={company}
          profile={profile}
          news={news}
          citations={citations}
          loadingProfile={loadingProfile}
          loadingNews={loadingNews}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
