import { NextRequest, NextResponse } from "next/server";
import { parallel } from "@/lib/parallel";

export async function POST(req: NextRequest) {
  try {
    const { companyName, companyUrl } = await req.json();

    if (!companyName) {
      return NextResponse.json(
        { error: "Company name is required" },
        { status: 400 }
      );
    }

    // Use Task API with a structured JSON schema to extract company profile
    const run = await parallel.taskRun.create({
      input: `Research the company "${companyName}" (${companyUrl || ""}). Find detailed information about this company.`,
      processor: "base",
      task_spec: {
        output_schema: {
          type: "json" as const,
          json_schema: {
            type: "object",
            properties: {
              name: { type: "string", description: "Company name" },
              domain: {
                type: "string",
                description: "Company website domain",
              },
              description: {
                type: "string",
                description:
                  "2-3 sentence description of what the company does",
              },
              founded: {
                type: "string",
                description: "Year founded, or null if unknown",
              },
              funding_total: {
                type: "string",
                description:
                  "Total funding raised (e.g. '$50M'), or null if unknown",
              },
              latest_round: {
                type: "string",
                description:
                  "Latest funding round (e.g. 'Series A'), or null if unknown",
              },
              team_size: {
                type: "string",
                description:
                  "Approximate team size (e.g. '50-100'), or null if unknown",
              },
              key_people: {
                type: "array",
                items: { type: "string" },
                description:
                  "Key people (CEO, founders) with their roles, e.g. 'John Doe - CEO'",
              },
              tech_focus: {
                type: "array",
                items: { type: "string" },
                description: "Key technology areas or product focuses",
              },
              headquarters: {
                type: "string",
                description: "HQ location, or null if unknown",
              },
            },
            required: ["name", "description", "key_people", "tech_focus"],
          },
        },
      },
    });

    const result = await parallel.taskRun.result(run.run_id, { timeout: 120 });
    const output = result.output;

    if (output.type === "json") {
      const citations = output.basis.flatMap((b) =>
        (b.citations || []).map((c) => ({ url: c.url, title: c.title }))
      );

      return NextResponse.json({
        profile: output.content,
        citations,
      });
    }

    return NextResponse.json(
      { error: "Unexpected output format" },
      { status: 500 }
    );
  } catch (error) {
    console.error("Profile error:", error);
    return NextResponse.json(
      { error: "Failed to get company profile" },
      { status: 500 }
    );
  }
}
