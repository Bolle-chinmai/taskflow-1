import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="cta" className="px-6 py-24 lg:px-10 lg:py-32">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-hero-gradient p-10 text-center shadow-glow sm:p-16 lg:p-24">
        <div aria-hidden className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative">
          <h2 className="font-display text-4xl font-bold text-primary-foreground sm:text-5xl lg:text-6xl">
            Ready to flow?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-primary-foreground/90">
            Join 12,000+ teams already shipping faster with TaskFlow. 14-day free trial — no card
            required.
          </p>
          <a
            href="#"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-background px-8 py-4 text-base font-semibold text-foreground shadow-card transition-transform hover:scale-[1.03]"
          >
            Start Your Free Trial <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
