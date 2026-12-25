import { FlaskConical, Presentation, Workflow } from "lucide-react";
import { IconBadge, Reveal, Section, type IconType } from "../ui";

type Step = { label: string; text: string };

type CaseStudy = {
  icon: IconType;
  tone: "cyan" | "blue" | "lime";
  context: string;
  title: string;
  steps: Step[];
};

const CASES: CaseStudy[] = [
  {
    icon: Workflow,
    tone: "blue",
    context: "Wood Creek Advisors · M&A Analyst · Summer 2026",
    title: "A sourcing workflow the firm kept",
    steps: [
      {
        label: "Problem",
        text: "Two lower-middle-market buy-side clients needed a steady flow of qualified acquisition targets, and manual sourcing could not keep up.",
      },
      {
        label: "Action",
        text: "Built a firm-wide Airtable database, used Claude to help enrich and deduplicate records and export the pipeline, and wrote a 10-point scoring screen applied to companies from Capital IQ, PitchBook, and Grata.",
      },
      {
        label: "Output",
        text: "About 10 qualified targets presented weekly to each client, screened out of 22,000 unique companies.",
      },
      {
        label: "Result",
        text: "The firm adopted the workflow, overall sourcing time dropped 8x, and both processes reached LOI at roughly $5M enterprise value each.",
      },
    ],
  },
  {
    icon: Presentation,
    tone: "cyan",
    context: "CoreNetwork Fund · Venture Capital Analyst · Summer 2026",
    title: "Investor reporting and a $70M sale process",
    steps: [
      {
        label: "Problem",
        text: "A Midwest venture fund needed quarterly reports for more than 40 limited partners while one of its portfolio companies, a $70M geospatial analytics business, prepared for a strategic sale or capital raise.",
      },
      {
        label: "Action",
        text: "Wrote most of the Q1 and Q2 investor reports from board decks, financials, and company updates across five portfolio companies. Rebuilt the geospatial company's P&L with formulas and supported a nine-bank advisor search with diligence materials and valuation research.",
      },
      {
        label: "Output",
        text: "Both reports went out to 40+ LPs. He also compared the three finalist banks on buyer reach, valuation views, and fees, and presented that comparison to the founding partner.",
      },
      {
        label: "Result",
        text: "While recalculating EBITDA, he found that one advisor had added back D&A that was never deducted, overstating EBITDA by roughly 50%, and flagged it to the advisor.",
      },
    ],
  },
  {
    icon: FlaskConical,
    tone: "lime",
    context: "Five research settings · 2022 to 2024 · The through-line",
    title: "From the lab bench to finance",
    steps: [
      {
        label: "Problem",
        text: "After years of solar-cell and battery research, he kept wondering about something the lab couldn't answer: how technologies like these get financed and scaled.",
      },
      {
        label: "Action",
        text: "Characterized more than 80 perovskite solar cells, ran 30+ redox-flow battery trials that improved the best formulation's electron-transfer rate 55x, then moved to Duke's statistical science program with a financial economics minor.",
      },
      {
        label: "Output",
        text: "A coauthored paper, a research poster presented to university faculty and industry mentors, and hands-on practice turning raw data into figures in R.",
      },
      {
        label: "Result",
        text: "That question led to M&A and venture analyst roles in Summer 2026, and now to recruiting for finance and investing roles.",
      },
    ],
  },
];

export function CaseWork({ index = "02" }: { index?: string }) {
  return (
    <Section
      id="casework"
      className="prototype-casework"
      index={index}
      kicker="Case studies"
      title={
        <>
          Three work stories, <span className="text-gradient">problem to result</span>.
        </>
      }
      lede="What he did as a summer analyst, and the research that led him there. Client names are anonymized."
      glowX="20%"
      glowY="20%"
    >
      <div className="grid gap-5">
        {CASES.map((c, i) => (
          <Reveal key={c.title} delay={i * 70}>
            <article className="glass lumen rounded-2xl p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <IconBadge icon={c.icon} tone={c.tone} className="h-12 w-12 rounded-2xl" />
                <div className="min-w-0">
                  <h3 className="display-medium text-2xl text-foreground">{c.title}</h3>
                  <p className="mono-label mt-1.5 normal-case tracking-[0.08em]">{c.context}</p>
                </div>
              </div>
              <ol className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {c.steps.map((s) => (
                  <li
                    key={s.label}
                    className="rounded-xl border border-border/60 bg-background/50 p-4"
                  >
                    <p className="mono-label text-[0.65rem] text-accent">{s.label}</p>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-foreground/90">
                      {s.text}
                    </p>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
