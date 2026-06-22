import { ArrowRight, Play, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-illustration.png";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-hero-gradient opacity-20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-primary/20 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-soft">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            New: AI-powered insights are here
          </span>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Boost Your <br className="hidden sm:block" />
            Productivity with <span className="text-gradient">AI</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground lg:mx-0">
            TaskFlow turns scattered to-dos into a focused workflow. Plan smarter, collaborate
            seamlessly, and let AI handle the busywork so your team can ship what matters.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#cta"
              className="inline-flex items-center gap-2 rounded-full bg-hero-gradient px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
            >
              Start Free Trial <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Play className="h-4 w-4" /> Learn More
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground lg:justify-start">
            <div>⭐⭐⭐⭐⭐ <span className="font-semibold text-foreground">4.9/5</span> on G2</div>
            <div>Trusted by <span className="font-semibold text-foreground">12,000+</span> teams</div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="absolute inset-0 -z-10 rounded-[3rem] bg-hero-gradient opacity-25 blur-3xl" />
          <img
            src={heroImg}
            alt="TaskFlow AI productivity dashboard preview"
            width={1024}
            height={1024}
            className="animate-float w-full drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
