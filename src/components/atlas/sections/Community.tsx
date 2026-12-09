import { BookOpen, Church, HeartHandshake, Landmark, Sprout, Users, Zap } from "lucide-react";
import { photos } from "../photos";
import { DetailCard, Figure, Reveal, Section } from "../ui";

export function Community({ index = "05" }: { index?: string }) {
  return (
    <Section
      id="community"
      className="prototype-community"
      index={index}
      kicker="Leadership and community"
      title="Student organizations at Duke, and the work that started in Toledo."
      lede="At Duke he sources energy startups, runs operations for a student organization, and helps recruit new members for a business fraternity. Before that, he spent years helping run a STEM program for kids in Toledo and serving at church."
      glowX="85%"
      glowY="10%"
    >
      {/* Duke */}
      <Reveal>
        <h3 className="mono-label">At Duke</h3>
      </Reveal>
      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
          <Reveal delay={0}>
            <DetailCard
              icon={Zap}
              tone="lime"
              title="Duke Impact Investing Group"
              role="Energy Team analyst"
              meta="Since September 2026"
              summary="Sources early-stage energy companies for the team to evaluate."
              details={[
                "Emailed more than 30 companies and called more than 10 founders",
                "Sourced three of the four companies picked for second-round evaluation",
                "Sourced Libra Robotics, the company the team chose for its investment memo and pitch",
              ]}
            />
          </Reveal>
          <Reveal delay={35}>
            <DetailCard
              icon={Users}
              tone="blue"
              title="Asian Leadership Initiative"
              role="VP of Operations"
              meta="Since April 2026"
              summary="Helped turn the group into an officially recognized Duke organization, then built up its membership."
              details={[
                "Helped secure official student-club status",
                "Recruited more than 40 members",
                "Coordinated with more than 10 preprofessional and cultural clubs",
                "Secured two finance professionals for the Asian Futures in Finance mentorship program",
              ]}
            />
          </Reveal>
          <Reveal delay={70}>
            <DetailCard
              icon={Landmark}
              tone="cyan"
              title="Alpha Kappa Psi"
              role="New-Member Committee"
              meta="Since February 2026"
              summary="Pitch work and new-member recruiting for the professional business fraternity."
              details={[
                "Pitched a CVS equity recommendation, a PepsiCo and Celsius acquisition case, and a campus food startup to a judge panel",
                "Helped select a 20-member pledge class from more than 200 rushees",
                "Expanded new-member programming",
              ]}
            />
          </Reveal>
          <Reveal delay={140}>
            <DetailCard
              icon={BookOpen}
              tone="lime"
              title="Asian InterVarsity"
              role="Small-group leader"
              summary="Leads a small group in the Christian campus fellowship."
            />
          </Reveal>
        </div>
        <Reveal delay={90} className="h-full">
          <Figure
            photo={photos.nowDukeGroup}
            caption="A group photo at Duke."
            sizes="(min-width: 1024px) 32rem, 100vw"
            className="flex h-full flex-col"
            frameClassName="aspect-[4/3] lg:aspect-auto lg:min-h-[22rem] lg:flex-1"
          />
        </Reveal>
      </div>

      {/* Toledo */}
      <Reveal className="mt-14">
        <h3 className="mono-label">In Toledo</h3>
      </Reveal>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-4">
        <Reveal>
          <DetailCard
            icon={Sprout}
            tone="lime"
            title="Toledo Minds"
            role="Chief Operating Officer"
            meta="Nonprofit STEM education. Not actively involved while at college"
            summary="Joined a small STEM program for kids and helped expand it. Every year it ran a weeklong camp and a winter reunion for more than 30 children, and most of his work was the operations behind them."
            details={[
              "Helped move the program to the Toledo Main Library",
              "Completed the 501(c)(3) paperwork",
              "Managed marketing and financial operations",
              "Helped with school-district relationships and fundraising",
            ]}
          >
            <div className="mt-5 flex min-w-0 flex-wrap gap-3">
              <Figure
                photo={photos.toledoGroup}
                caption="STEM camp participants with their certificates."
                sizes="(min-width: 640px) 24rem, 100vw"
                className="w-full min-w-0 sm:w-auto sm:max-w-full"
                frameClassName="aspect-[4/3] w-full sm:h-60 sm:w-auto sm:max-w-full lg:h-64"
              />
              <Figure
                photo={photos.toledoBasketball}
                caption="Basketball workshop, December 2023."
                sizes="(min-width: 640px) 20rem, 100vw"
                className="w-full min-w-0 sm:w-auto sm:max-w-full"
                frameClassName="aspect-[8/7] w-full sm:h-60 sm:w-auto sm:max-w-full lg:h-64"
              />
            </div>
          </DetailCard>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
          <Reveal delay={60}>
            <DetailCard
              icon={Church}
              tone="cyan"
              title="Church"
              role="Service and music"
              summary="Weekly food preparation for a congregation of more than 100 people, plus piano, worship and service leadership, slides, and mentoring. Baptized in 2022. Attended Urbana 2025."
              details={[
                "Helped lead a vacation Bible school for more than 50 children",
                "Pianist, worship leader, and service leader",
                "Slideshow operation and mentoring younger members",
              ]}
            >
              <div className="mt-5">
                <Figure
                  photo={photos.toledoBaptism}
                  caption="Baptism, Easter 2022."
                  sizes="(min-width: 1024px) 30rem, 100vw"
                  frameClassName="aspect-[16/9]"
                />
              </div>
            </DetailCard>
          </Reveal>
          <Reveal delay={120}>
            <DetailCard
              icon={HeartHandshake}
              tone="blue"
              title="Other service"
              summary="Volunteered with the Boys & Girls Club and taught basketball to children at a local Chinese school."
            >
              <div className="mt-5">
                <Figure
                  photo={photos.toledoService}
                  caption="Volunteers with bags of collected litter."
                  sizes="(min-width: 1024px) 30rem, 100vw"
                  frameClassName="aspect-[16/9]"
                />
              </div>
            </DetailCard>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
