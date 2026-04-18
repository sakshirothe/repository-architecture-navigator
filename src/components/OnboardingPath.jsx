import { ArrowRight } from "lucide-react";

function OnboardingPath({ steps }) {
  return (
    <section id="onboarding" className="scroll-mt-24 rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-6 shadow-card">
      <h3 className="text-lg font-semibold text-slate-900">Recommended Onboarding Path</h3>
      <p className="mt-1 text-sm text-slate-600">
        Follow this sequence to build context quickly and reduce ramp-up time.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-5">
        {steps.map((step, index) => (
          <article
            key={step.file}
            className="relative rounded-xl border border-brand-100 bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand-200"
          >
            <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
              {index + 1}
            </div>
            <p className="text-sm font-semibold text-slate-800">{step.file}</p>
            <p className="mt-1 text-xs font-medium text-brand-700">{step.role}</p>
            <p className="mt-2 text-xs leading-5 text-slate-600">{step.reason}</p>
            {index < steps.length - 1 && (
              <ArrowRight className="absolute -right-2 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-brand-400 lg:block" />
            )}
          </article>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-brand-100 bg-white p-4">
        <p className="text-sm font-semibold text-slate-800">Why this order?</p>
        <p className="mt-1 text-sm text-slate-600">
          It mirrors actual runtime flow: app bootstrapping -> request handling -> core logic ->
          persistence -> supporting utilities.
        </p>
      </div>
    </section>
  );
}

export default OnboardingPath;
