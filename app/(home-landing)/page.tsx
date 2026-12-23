import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  BrainIcon,
  ChevronRightIcon,
  ClockIcon,
  GlobeIcon,
  LockKeyholeIcon,
  SendIcon,
  SparklesIcon,
  WorkflowIcon,
} from "lucide-react";
import Link from "next/link";
import { FeaturesSection } from "./_components/Feature";
import { FeaturesGradient } from "./_components/FeaturesGradient";
import Navbar from "./_components/Navbar";

const pipelineSteps = [
  {
    step: "01",
    label: "Launch Browser",
    detail: "Open target URL",
    credits: "5 cr",
    icon: GlobeIcon,
    accent: "text-pink-400 bg-pink-500/10 border-pink-500/20",
  },
  {
    step: "02",
    label: "Extract via AI",
    detail: "Structured JSON",
    credits: "3 cr",
    icon: BrainIcon,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    step: "03",
    label: "Deliver Webhook",
    detail: "POST to your API",
    credits: "1 cr",
    icon: SendIcon,
    accent: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  },
];

const highlights = [
  {
    icon: WorkflowIcon,
    title: "Visual Execution Plans",
    description: "Compile connected React Flow nodes into ordered, phase-by-phase runs automatically.",
  },
  {
    icon: LockKeyholeIcon,
    title: "Encrypted Credentials",
    description: "Store OpenAI API keys securely with AES-256-CBC encryption right inside your workspace.",
  },
  {
    icon: ClockIcon,
    title: "Cron Automation",
    description: "Schedule published workflows on any UTC cron expression and inspect every run log.",
  },
];

export default function HomeLandingPage() {
  return (
    <div className="dark flex min-h-screen flex-col bg-[#0C0A09] text-neutral-100 selection:bg-primary selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="landing-grid-bg relative overflow-hidden border-b border-white/10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.16),transparent_60%)]" />
          <div className="relative mx-auto flex max-w-screen-xl flex-col items-center px-5 pb-20 pt-20 text-center md:px-10 md:pb-24 md:pt-24">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <SparklesIcon className="h-3.5 w-3.5" />
              Visual No-Code Web Scraping Engine
            </div>

            <h1 className="text-balance max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Build Powerful{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent">
                Web Scraping
              </span>{" "}
              Workflows.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-400 md:text-lg">
              Chain headless browser actions, CSS selectors, AI-powered JSON extraction,
              scheduled cron runs, and webhook delivery on one interactive canvas.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-11 px-6 text-sm font-semibold">
                <Link href="/sign-up">
                  Start Building Free
                  <ChevronRightIcon className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 border-white/15 bg-white/5 px-6 text-sm text-neutral-200 hover:bg-white/10 hover:text-white"
              >
                <a href="#howItWorks">See How It Works</a>
              </Button>
            </div>

            <p className="mt-4 text-xs text-neutral-400">
              New accounts start with{" "}
              <span className="font-semibold text-emerald-400">200 free credits</span>{" "}
              upon first login. No credit card required.
            </p>

            {/* Pipeline preview card */}
            <div className="mt-14 w-full max-w-4xl rounded-2xl border border-white/10 bg-neutral-950/80 p-4 shadow-2xl shadow-emerald-950/30 backdrop-blur sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3 text-xs text-neutral-400">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                  <span className="ml-2 font-mono text-neutral-300">
                    price-tracker.flow
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  9 credits / run
                </span>
              </div>

              <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
                {pipelineSteps.map((item, idx) => (
                  <div key={item.step} className="contents">
                    <div className="rounded-xl border border-white/10 bg-neutral-900/90 p-4 text-left transition-colors hover:border-primary/40">
                      <div className="flex items-center justify-between">
                        <div
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-lg border",
                            item.accent
                          )}
                        >
                          <item.icon className="h-4 w-4" />
                        </div>
                        <span className="font-mono text-[11px] text-neutral-500">
                          {item.credits}
                        </span>
                      </div>
                      <p className="mt-3 text-sm font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-400">
                        {item.detail}
                      </p>
                    </div>
                    {idx < pipelineSteps.length - 1 && (
                      <div className="hidden justify-center md:flex">
                        <ArrowRightIcon className="h-4 w-4 text-primary/70" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <SectionWrapper
          id="howItWorks"
          eyebrow="WORKFLOW"
          primaryTitle="How"
          secondaryTitle="It Works"
          description="Go from blank canvas to automated scraping pipeline in four straightforward steps."
        >
          <FeaturesGradient />
        </SectionWrapper>

        {/* Scraping Features */}
        <SectionWrapper
          id="scrapingFeatures"
          eyebrow="12 BUILT-IN NODES"
          primaryTitle="Scraping"
          secondaryTitle="Features"
          description="Mix and match browser actions, HTML & AI extractors, JSON helpers, and webhooks with transparent per-node credit costs."
        >
          <FeaturesSection />
        </SectionWrapper>

        {/* Platform Highlights */}
        <section className="mx-auto max-w-screen-xl px-5 py-12 md:px-10">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-neutral-950/70 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/25 bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-screen-xl px-5 py-20 md:px-10">
          <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-emerald-950/50 via-neutral-950 to-neutral-950 px-6 py-16 text-center">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.14),transparent_65%)]" />
            <div className="relative mx-auto max-w-xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Start Scraping Today
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300 md:text-base">
                Create your first visual scraping workflow, schedule automated runs, and
                deliver structured data straight to your APIs.
              </p>
              <div className="mt-8 flex justify-center">
                <Button asChild size="lg" className="h-11 px-7 font-semibold">
                  <Link href="/sign-up">
                    Get Started Free
                    <ChevronRightIcon className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <p className="mt-3 text-xs text-neutral-400">
                Includes 200 free credits on signup.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#0C0A09]">
        <div className="mx-auto flex max-w-screen-xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row md:px-10">
          <Logo fontSize="text-lg" iconSize={16} />
          <div className="flex items-center gap-6 text-xs text-neutral-400">
            <a href="#howItWorks" className="transition-colors hover:text-white">
              How it works
            </a>
            <a
              href="#scrapingFeatures"
              className="transition-colors hover:text-white"
            >
              Features
            </a>
            <Link href="/sign-in" className="transition-colors hover:text-white">
              Sign in
            </Link>
          </div>
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} FlowScrape
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionWrapper({
  children,
  className,
  id,
  eyebrow,
  primaryTitle,
  secondaryTitle,
  description,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  eyebrow?: string;
  primaryTitle?: string;
  secondaryTitle?: string;
  description?: string;
}) {
  return (
    <section
      className={cn(
        "mx-auto flex max-w-screen-xl scroll-mt-[80px] flex-col items-center gap-4 px-5 py-16 md:px-10 md:py-20",
        className
      )}
      id={id}
    >
      {eyebrow && (
        <span className="font-mono text-xs font-semibold tracking-widest text-primary">
          {eyebrow}
        </span>
      )}
      {(primaryTitle || secondaryTitle) && (
        <h2 className="text-center text-3xl font-bold tracking-tight text-white md:text-5xl">
          {primaryTitle && <span className="text-primary">{primaryTitle} </span>}
          {secondaryTitle}
        </h2>
      )}
      {description && (
        <p className="max-w-2xl text-center text-sm text-neutral-400 md:text-base">
          {description}
        </p>
      )}
      <div className="mt-4 w-full">{children}</div>
    </section>
  );
}
