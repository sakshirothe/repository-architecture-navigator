import { FileCode2, FolderTree, Languages, Rocket } from "lucide-react";

function OverviewCard({ overview }) {
  const stats = [
    { label: "Language", value: overview.language, icon: Languages },
    { label: "Total Files", value: overview.totalFiles, icon: FileCode2 },
    { label: "Modules", value: overview.totalModules, icon: FolderTree },
    { label: "Entry Point", value: overview.entryPoint, icon: Rocket },
  ];

  return (
    <section id="overview" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500">Repository Overview</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-900">{overview.name}</h2>
          <p className="mt-1 text-sm text-slate-500">Last updated: {overview.lastUpdated}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {overview.techStack.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:-translate-y-0.5">
            <Icon className="h-4 w-4 text-brand-600" />
            <p className="mt-2 text-xs text-slate-500">{label}</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OverviewCard;
