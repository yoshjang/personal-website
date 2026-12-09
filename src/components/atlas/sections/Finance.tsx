import { Briefcase, LineChart } from "lucide-react";
import { Bullets, Chip, IconBadge, Reveal, Section, TiltCard } from "../ui";

const ROLES = [
  {
    icon: Briefcase,
    tone: "blue" as const,
    org: "Wood Creek Advisors",
    role: "M&A Analyst",
    when: "Summer 2026",
    summary:
      "Buy-side advisory for two lower-middle-market clients, a specialty food manufacturer and a commercial label-printing company, each looking at acquisitions of about $5M enterprise value.",
    points: [
      "Built an Airtable and Claude sourcing workflow that the firm adopted, then handed ownership and a how-to guide to the managing partner",
      "Sourced about 30 acquisition targets that received serious review",
      "Prepared a tax-return summary, historical financials, comps, and precedents on a commercial printing target. That acquisition has since closed",
      "Built a three-statement model and EBITDA bridge for a specialty-food target",
      "Found and verified 30 banker contacts at 10 food-sector firms by hand when automated research came back unreliable",
    ],
    tools: [
      "Airtable",
      "Claude",
      "Capital IQ",
      "PitchBook",
      "Grata",
      "Orbis",
      "ZoomInfo",
      "LSEG Refinitiv",
    ],
  },
  {
    icon: LineChart,
    tone: "cyan" as const,
    org: "CoreNetwork Fund",
    role: "Venture Capital Analyst",
    when: "Summer 2026",
    summary:
      "At a Midwest technology venture fund, he wrote investor reports, rebuilt the fund's website, and helped portfolio company Satelytics choose a bank for a possible capital raise or sale.",
    points: [
      "Wrote most of the Q1 and Q2 2026 investor reports, sent to 40+ limited partners and covering Cycle, 7Signal, Astronomer, Enosix, and Satelytics",
      "Rebuilt Satelytics' P&L with formulas, built its 2023 to 2025 cash flow statements, and flagged a double-counted D&A add-back in an advisor's EBITDA",
      "Compared the three finalist banks on buyer reach, valuation views, and fees, and presented the comparison to the founding partner",
      "Rebuilt the fund's website with Astro and Tailwind CSS, deployed it, and documented how future interns can update it",
    ],
    tools: ["Investor reporting", "Comparable transactions", "Astro", "Tailwind CSS"],
  },
];

export function Finance({ index = "06" }: { index?: string }) {
  return (
    <Section
      id="finance"
      className="prototype-experience"
      index={index}
      kicker="Finance experience"
      title={
        <>
          Two analyst seats, <span className="text-gradient">Summer 2026</span>.
        </>
      }
      lede="He worked at an M&A advisory firm and a venture fund at the same time, then kept helping both remotely after his in-person work ended in August."
      glowX="50%"
      glowY="0%"
    >
      <p className="mb-5 max-w-2xl text-[0.85rem] leading-relaxed text-muted-foreground">
        Wood Creek's client and target names are left out for confidentiality.
      </p>
      <div className="prototype-roles grid gap-5 lg:grid-cols-2">
        {ROLES.map((r, i) => (
          <Reveal key={r.org} delay={i * 90} className="h-full">
            <TiltCard className="h-full rounded-2xl" max={3}>
              <article className="prototype-role glass lumen flex h-full flex-col rounded-2xl p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <IconBadge icon={r.icon} tone={r.tone} className="h-12 w-12 rounded-2xl" />
                  <div className="min-w-0">
                    <h3 className="display-medium text-2xl text-foreground">{r.org}</h3>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-medium text-primary-bright">{r.role}</span>
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border" />
                      <span className="mono-label normal-case tracking-[0.08em]">{r.when}</span>
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[0.98rem] leading-relaxed text-foreground/90">
                  {r.summary}
                </p>

                <Bullets className="mt-5" items={r.points} />

                <div className="mt-auto pt-6">
                  <p className="mono-label text-[0.65rem]">Worked with</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {r.tools.map((t) => (
                      <Chip key={t} tone={r.tone}>
                        {t}
                      </Chip>
                    ))}
                  </div>
                </div>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
