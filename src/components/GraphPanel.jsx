const legendColors = {
  "Entry Point": "bg-indigo-500",
  "API Layer": "bg-cyan-500",
  "Business Logic": "bg-violet-500",
  "Data Layer": "bg-emerald-500",
  Utility: "bg-amber-500",
  "External Integration": "bg-rose-500",
};

function GraphPanel({ nodes, edges }) {
  return (
    <section id="architecture" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h3 className="text-lg font-semibold text-slate-900">Interactive Architecture Graph</h3>
      <p className="mt-1 text-sm text-slate-500">
        Mock dependency structure showing key flow from entry point to integrations.
      </p>

      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          {nodes.map((node) => (
            <div
              key={node.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm transition hover:border-brand-200"
            >
              <span className="font-medium text-slate-700">{node.id}</span>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{node.type}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg border border-dashed border-slate-300 bg-white p-3">
          <p className="text-xs uppercase tracking-wide text-slate-500">Dependency links</p>
          <div className="mt-2 grid grid-cols-1 gap-2 text-xs text-slate-700 sm:grid-cols-2">
            {edges.map(([from, to]) => (
              <p key={`${from}-${to}`} className="rounded-md bg-slate-50 px-2 py-1">
                {from} {"->"} {to}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {Object.entries(legendColors).map(([label, color]) => (
          <span key={label} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600">
            <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}

export default GraphPanel;
