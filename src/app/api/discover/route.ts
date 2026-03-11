import { NextRequest, NextResponse } from "next/server";
import { parallel } from "@/lib/parallel";
import { Company } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const { market } = await req.json();

    if (!market || typeof market !== "string") {
      return NextResponse.json(
        { error: "Market query is required" },
        { status: 400 }
      );
    }

    // Use FindAll to discover companies in the market
    const run = await parallel.beta.findall.create({
      objective: `Find companies that operate in the ${market} market or industry`,
      entity_type: "company",
      generator: "base",
      match_conditions: [
        {
          name: "relevant_to_market",
          description: `The company builds products or services directly relevant to ${market}. It should be an active company, not a news article or blog post.`,
        },
      ],
      match_limit: 10,
      betas: ["findall-2025-09-15"],
    });

    // Poll for results
    const result = await parallel.beta.findall.result(run.findall_id, {
      betas: ["findall-2025-09-15"],
    });

    const companies: Company[] = result.candidates
      .filter((c) => c.match_status === "matched")
      .map((c) => ({
        name: c.name,
        url: c.url,
        description: c.description || "",
        candidate_id: c.candidate_id,
        match_status: c.match_status,
      }));

    return NextResponse.json({ companies, findall_id: run.findall_id });
  } catch (error) {
    console.error("Discover error:", error);
    return NextResponse.json(
      { error: "Failed to discover companies" },
      { status: 500 }
    );
  }
}
