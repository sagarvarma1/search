import { NextRequest, NextResponse } from "next/server";
import { parallel } from "@/lib/parallel";
import { NewsItem } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const { companyName } = await req.json();

    if (!companyName) {
      return NextResponse.json(
        { error: "Company name is required" },
        { status: 400 }
      );
    }

    const result = await parallel.beta.search({
      objective: `Find the latest news, announcements, and developments about ${companyName}`,
      search_queries: [
        `${companyName} latest news`,
        `${companyName} funding announcement`,
        `${companyName} product launch`,
      ],
      mode: "one-shot",
      max_results: 5,
      betas: ["search-extract-2025-10-10"],
    });

    const news: NewsItem[] = result.results.map((r) => ({
      title: r.title || "Untitled",
      url: r.url,
      excerpt: r.excerpts?.[0] || "",
      publish_date: r.publish_date || null,
    }));

    return NextResponse.json({ news });
  } catch (error) {
    console.error("News error:", error);
    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 }
    );
  }
}
