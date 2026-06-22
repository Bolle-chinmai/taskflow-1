import { CheckCircle2, Users, BarChart3, type LucideIcon } from "lucide-react";

type Feature = { icon: LucideIcon; title: string; desc: string };

const features: Feature[] = [
  {
    icon: CheckCircle2,
    title: "Smart Task Management",
    desc: "Capture, prioritize and automate every task. AI sorts your day so you focus on what truly moves the needle.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    desc: "Shared boards, real-time updates, and threaded comments keep everyone aligned — no more status meetings.",
  },
  {
    icon: BarChart3,
    title: "AI Analytics",
    desc: "Surface bottlenecks instantly. Predictive reports show where time is lost and how to reclaim it.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Features
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Everything you need to <span className="text-gradient">flow</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful building blocks that adapt to how your team actually works.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-card"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-hero-gradient opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-hero-gradient text-primary-foreground shadow-soft transition-transform group-hover:scale-110">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-muted-foreground">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
