import { Loader2 } from "lucide-react";

function LoadingScreen() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-card">
        <div className="flex items-center gap-3 text-slate-700">
          <Loader2 className="h-5 w-5 animate-spin text-brand-600" />
          <p className="text-sm font-medium">
            AI is mapping architecture and generating onboarding insights...
          </p>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-24 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default LoadingScreen;
