"use client";

import { Company, CompanyProfile, NewsItem } from "@/lib/types";

interface Props {
  company: Company;
  profile: CompanyProfile | null;
  news: NewsItem[];
  citations: { url: string; title?: string | null }[];
  loadingProfile: boolean;
  loadingNews: boolean;
  onClose: () => void;
}

function Skeleton() {
  return (
    <div className="animate-pulse space-y-3">
      <div className="h-4 bg-white/10 rounded w-3/4" />
      <div className="h-4 bg-white/10 rounded w-1/2" />
      <div className="h-4 bg-white/10 rounded w-5/6" />
      <div className="h-4 bg-white/10 rounded w-2/3" />
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex justify-between py-2 border-b border-white/5">
      <span className="text-white/40 text-sm">{label}</span>
      <span className="text-sm text-right max-w-[60%]">{value}</span>
    </div>
  );
}

export default function CompanyModal({
  company,
  profile,
  news,
  citations,
  loadingProfile,
  loadingNews,
  onClose,
}: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 pb-8 px-4 bg-black/70 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-3xl shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-2xl font-bold">{company.name}</h2>
            <a
              href={
                company.url.startsWith("http")
                  ? company.url
                  : `https://${company.url}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-400 hover:underline font-mono"
            >
              {company.url}
            </a>
          </div>
          <button
            onClick={onClose}
            className="text-white/40 hover:text-white transition p-1"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Profile Section */}
          <section>
            <h3 className="text-lg font-semibold mb-4">Company Profile</h3>
            {loadingProfile ? (
              <Skeleton />
            ) : profile ? (
              <div>
                <p className="text-white/70 mb-4">
                  {profile.description}
                </p>
                <div className="bg-white/[0.03] rounded-lg p-4">
                  <InfoRow label="Founded" value={profile.founded} />
                  <InfoRow label="HQ" value={profile.headquarters} />
                  <InfoRow label="Team Size" value={profile.team_size} />
                  <InfoRow label="Total Funding" value={profile.funding_total} />
                  <InfoRow label="Latest Round" value={profile.latest_round} />
                </div>

                {/* Key People */}
                {profile.key_people && profile.key_people.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-white/50 mb-2">
                      Key People
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {profile.key_people.map((person, i) => (
                        <span
                          key={i}
                          className="text-sm bg-white/5 border border-white/10 rounded-full px-3 py-1"
                        >
                          {person}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Focus */}
                {profile.tech_focus && profile.tech_focus.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-white/50 mb-2">
                      Technology Focus
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {profile.tech_focus.map((tech, i) => (
                        <span
                          key={i}
                          className="text-sm bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full px-3 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-white/40 text-sm">
                Failed to load profile data.
              </p>
            )}
          </section>

          {/* News Section */}
          <section>
            <h3 className="text-lg font-semibold mb-4">Latest News</h3>
            {loadingNews ? (
              <Skeleton />
            ) : news.length > 0 ? (
              <div className="space-y-3">
                {news.map((item, i) => (
                  <a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-white/[0.03] border border-white/10 rounded-lg p-4 hover:border-white/20 transition"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="text-sm font-medium">{item.title}</h4>
                      {item.publish_date && (
                        <span className="text-xs text-white/30 whitespace-nowrap">
                          {item.publish_date}
                        </span>
                      )}
                    </div>
                    {item.excerpt && (
                      <p className="text-xs text-white/40 mt-2 line-clamp-2">
                        {item.excerpt}
                      </p>
                    )}
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-white/40 text-sm">No recent news found.</p>
            )}
          </section>

          {/* Citations */}
          {citations.length > 0 && (
            <section>
              <h3 className="text-sm font-medium text-white/30 mb-2">
                Sources ({citations.length})
              </h3>
              <div className="space-y-1">
                {citations.slice(0, 8).map((c, i) => (
                  <a
                    key={i}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xs text-blue-400/60 hover:text-blue-400 truncate"
                  >
                    {c.title || c.url}
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
