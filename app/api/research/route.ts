import { NextResponse } from "next/server";
import researchData from "@/data/agent_mode_research.json";
import largecap from "@/data/25_above_25.json";
import smallcap from "@/data/5_under_25.json";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("company");

  // merge both ranked lists
  const rankedCompanies = [...largecap, ...smallcap];

  // base response if no company is specified
  if (!name) {
    return NextResponse.json({
      companies: rankedCompanies.map((c) => ({
        company_name: c.company_name,
        ticker: c.ticker
      }))
    });
  }

  // find company record
  const companyMatch = rankedCompanies.find(
    (c) => c.company_name.toLowerCase() === name.toLowerCase()
  );

  const researchMatch = (researchData as any[]).find(
    (r) => r.company.toLowerCase() === name.toLowerCase()
  );

  if (!companyMatch) {
    return NextResponse.json({ error: "Company not found" }, { status: 404 });
  }

  return NextResponse.json({
    company: companyMatch,
    research: researchMatch || { note: "No research data available yet." }
  });
}
