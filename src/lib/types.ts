export interface Company {
  name: string;
  url: string;
  description: string;
  candidate_id: string;
  match_status: string;
}

export interface CompanyProfile {
  name: string;
  domain: string;
  description: string;
  founded: string | null;
  funding_total: string | null;
  latest_round: string | null;
  team_size: string | null;
  key_people: string[];
  tech_focus: string[];
  headquarters: string | null;
}

export interface NewsItem {
  title: string;
  url: string;
  excerpt: string;
  publish_date: string | null;
}

export interface DiscoverResponse {
  companies: Company[];
  findall_id: string;
}

export interface ProfileResponse {
  profile: CompanyProfile;
  citations: { url: string; title?: string | null }[];
}

export interface NewsResponse {
  news: NewsItem[];
}
