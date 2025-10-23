"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Company } from "@/types/company";

export default function HomePage() {
  const [largecap, setLargecap] = useState<Company[]>([]);
  const [smallcap, setSmallcap] = useState<Company[]>([]);

  useEffect(() => {
    fetch("/api/airi")
      .then((res) => res.json())
      .then((data) => {
        setLargecap(data.largecap || []);
        setSmallcap(data.smallcap || []);
      })
      .catch((err) => console.error("Failed to load AIRI data:", err));
  }, []);

  return (
    <main className="min-h-screen bg-black text-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8">AI Readiness Index (AIRI)</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Top 25 Large-Caps</h2>
        <CompanyTable data={largecap} />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Top 5 Small-Caps</h2>
        <CompanyTable data={smallcap} />
      </section>
    </main>
  );
}

function CompanyTable({ data }: { data: Company[] }) {
  if (!data.length)
    return <p className="text-gray-400 italic">Loading companies...</p>;

  return (
    <table className="min-w-full border border-gray-800 text-sm">
      <thead className="bg-gray-900 text-gray-300">
        <tr>
          <th className="py-2 px-3 text-left">Rank</th>
          <th className="py-2 px-3 text-left">Company</th>
          <th className="py-2 px-3 text-left">Ticker</th>
          <th className="py-2 px-3 text-left">Market Cap (USD)</th>
        </tr>
      </thead>
      <tbody>
        {data.map((c) => (
          <tr
            key={c.rank}
            className="border-t border-gray-800 hover:bg-gray-900 transition-colors"
          >
            <td className="py-2 px-3">{c.rank}</td>

            <td className="py-2 px-3 text-blue-400 underline">
              <Link href={`/companies/${encodeURIComponent(c.company_name)}`}>
                {c.company_name}
              </Link>
            </td>

            <td className="py-2 px-3">{c.ticker}</td>

            <td className="py-2 px-3">
              $
              {Intl.NumberFormat("en-US", {
                notation: "compact",
                maximumFractionDigits: 1,
              }).format(c.market_cap_usd)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
