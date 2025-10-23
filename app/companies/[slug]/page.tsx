"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function CompanyPage() {
  const params = useParams();
  const slug = decodeURIComponent(params.slug as string);

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/research?company=${slug}`)
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        setLoading(false);
      });
  }, [slug]);

  if (loading) return <main className="p-10 text-gray-400">Loading...</main>;
  if (!data || data.error)
    return (
      <main className="p-10 text-red-400">
        Company not found: {slug}
      </main>
    );

  const { company, research } = data;

  return (
    <main className="bg-black text-gray-100 min-h-screen p-10">
      <Link href="/" className="text-blue-400 underline mb-6 block">
        ← Back to Index
      </Link>

      <h1 className="text-3xl font-bold mb-4">
        {company.company_name} ({company.ticker})
      </h1>

      {research?.note ? (
        <p>{research.note}</p>
      ) : (
        <div className="space-y-6">
          {/* --- SOURCES --- */}
          <Section title="Sources">
            {Object.entries(research.sources || {}).map(([key, urls]) => (
              <div key={key} className="mb-2">
                <strong className="capitalize">{key}:</strong>{" "}
                {(urls as string[]).map((u, i) => (
                  <a
                    key={i}
                    href={u}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 underline mr-2"
                  >
                    [link]
                  </a>
                ))}
              </div>
            ))}
          </Section>

          {/* --- AI PRODUCTS --- */}
          <Section title="AI Products">
            <ul className="list-disc list-inside">
              {research.ai_products?.map((p: any, i: number) => (
                <li key={i}>
                  <strong>{p.name}</strong> – {p.details} ({p.date})<br />
                  <span className="text-sm text-gray-400">
                    {p.citation?.quote}{" "}
                    <a
                      href={p.citation?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-blue-400"
                    >
                      source
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          {/* --- AI INFRASTRUCTURE --- */}
          <Section title="AI Infrastructure">
            {research.ai_infrastructure?.compute?.length > 0 && (
              <>
                <h4 className="font-semibold mt-2 mb-1">Compute</h4>
                <ul className="list-disc list-inside">
                  {research.ai_infrastructure.compute.map((c: any, i: number) => (
                    <li key={i}>
                      {c.provider} — {c.gpu_type} ({c.quantity})<br />
                      <span className="text-sm text-gray-400">
                        {c.citation?.quote}{" "}
                        <a
                          href={c.citation?.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline text-blue-400"
                        >
                          source
                        </a>
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {research.ai_infrastructure?.capex && (
              <>
                <h4 className="font-semibold mt-2 mb-1">CapEx</h4>
                <p>
                  {research.ai_infrastructure.capex.amount} ({research.ai_infrastructure.capex.window})
                </p>
              </>
            )}
          </Section>

          {/* --- DATA ASSETS --- */}
          <Section title="Data Assets">
            <ul className="list-disc list-inside">
              {research.data_assets?.map((d: any, i: number) => (
                <li key={i}>
                  {d.dataset} — {d.scale} ({d.type})<br />
                  <span className="text-sm text-gray-400">
                    {d.citation?.quote}{" "}
                    <a
                      href={d.citation?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-blue-400"
                    >
                      source
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          {/* --- TALENT & ORG --- */}
          <Section title="Talent & Organization">
            <p>AI Team Size: {research.talent_and_org?.ai_team_size_est}</p>
            {research.talent_and_org?.key_hires?.length > 0 && (
              <>
                <h4 className="font-semibold mt-2 mb-1">Key Hires</h4>
                <ul className="list-disc list-inside">
                  {research.talent_and_org.key_hires.map((h: any, i: number) => (
                    <li key={i}>
                      {h.name} — {h.role} ({h.date})
                    </li>
                  ))}
                </ul>
              </>
            )}
            {research.talent_and_org?.labs_or_research_units?.length > 0 && (
              <>
                <h4 className="font-semibold mt-2 mb-1">Labs / Research Units</h4>
                <ul className="list-disc list-inside">
                  {research.talent_and_org.labs_or_research_units.map((l: any, i: number) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </>
            )}
          </Section>

          {/* --- PARTNERSHIPS --- */}
          <Section title="Partnerships">
            <ul className="list-disc list-inside">
              {research.partnerships?.map((p: any, i: number) => (
                <li key={i}>
                  {p.partner} — {p.purpose} ({p.date})
                </li>
              ))}
            </ul>
          </Section>

          {/* --- GOVERNANCE --- */}
          <Section title="Governance & Policy">
            <ul className="list-disc list-inside">
              {research.governance_and_policy?.map((g: any, i: number) => (
                <li key={i}>
                  {g.policy}{" "}
                  <a
                    href={g.citation?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-blue-400"
                  >
                    source
                  </a>
                </li>
              ))}
            </ul>
          </Section>

          {/* --- RECENT MILESTONES --- */}
          <Section title="Recent Milestones">
            <ul className="list-disc list-inside">
              {research.recent_milestones?.map((m: any, i: number) => (
                <li key={i}>
                  {m.event} ({m.date})
                </li>
              ))}
            </ul>
          </Section>

          {/* --- CUSTOMERS --- */}
          <Section title="Customer Examples">
            <ul className="list-disc list-inside">
              {research.customer_examples?.map((c: any, i: number) => (
                <li key={i}>
                  {c.client} — {c.use_case} ({c.region}, {c.date})
                </li>
              ))}
            </ul>
          </Section>

          {/* --- FINANCIALS --- */}
          <Section title="Financial Mentions">
            <ul className="list-disc list-inside">
              {research.financial_mentions?.map((f: any, i: number) => (
                <li key={i}>
                  {f.context}: {f.amount}
                </li>
              ))}
            </ul>
          </Section>

          {/* --- UNKNOWNS --- */}
          <Section title="Unknowns & Gaps">
            <ul className="list-disc list-inside text-gray-400">
              {research.unknowns_and_gaps?.map((u: string, i: number) => (
                <li key={i}>{u}</li>
              ))}
            </ul>
          </Section>
        </div>
      )}
    </main>
  );
}

/* Simple helper component for clean spacing */
function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-gray-800 pt-4">
      <h2 className="text-2xl font-semibold mb-2">{title}</h2>
      <div className="text-gray-300">{children}</div>
    </section>
  );
}
