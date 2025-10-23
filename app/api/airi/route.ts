import { NextResponse } from "next/server";
import largecap from "@/data/25_above_25.json";
import smallcap from "@/data/5_under_25.json";

export async function GET() {
  return NextResponse.json({
    largecap,
    smallcap,
    last_updated: new Date().toISOString(),
  });
}
