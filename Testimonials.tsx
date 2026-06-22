import { Star } from "lucide-react";
import a1 from "@/assets/avatar-1.jpg";
import a2 from "@/assets/avatar-2.jpg";
import a3 from "@/assets/avatar-3.jpg";

const items = [
  {
    name: "Sarah Chen",
    role: "Product Lead, Northwind",
    img: a1,
    quote:
      "TaskFlow replaced four different tools for us. Our sprint velocity jumped 38% in the first quarter — the AI prioritization is genuinely magical.",
  },
  {
    name: "Marcus Reid",
    role: "CTO, Lumen Labs",
    img: a2,
    quote:
      "The analytics caught a recurring bottleneck we'd missed for months. Cleanest, fastest project tool my engineering org has ever used.",
  },
  {
    name: "Amara Johnson",
    role: "Founder, Bright Studio",
    img: a3,
    quote:
      "As a remote-first studio, the collaboration features feel like sitting in the same room. Onboarding new clients now takes minutes, not days.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32" style={{ background: "var(--gradient-soft)" }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
            Loved by modern teams
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Don't take our word for it — here's what teams are shipping with TaskFlow.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-3xl border border-border bg-card p-8 shadow-soft transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="flex gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 text-base leading-relaxed text-foreground">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4 border-t border-border pt-5">
                <img
                  src={t.img}
                  alt={t.name}
                  loading="lazy"
                  width={56}
                  height={56}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
                />
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
