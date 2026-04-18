import { Sparkles } from "lucide-react";

function HeroSection() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-8 pt-12 text-center sm:px-6 lg:px-8">
      <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
        <Sparkles className="h-3.5 w-3.5" />
        Hackathon Demo UI
      </div>
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
        Repository Architecture Navigator
      </h1>
      <p className="mt-3 text-lg text-slate-600">
        Understand any codebase visually, faster.
      </p>
      <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-500 sm:text-base">
        Paste a GitHub URL and instantly explore architecture dependencies, high-impact files,
        onboarding sequence, and AI-generated insights designed for fast developer ramp-up.
      </p>
      <button
        type="button"
        className="mt-8 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-brand-700"
      >
        Analyze Repository
      </button>
    </section>
  );
}

export default HeroSection;
