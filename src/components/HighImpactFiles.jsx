const severityStyles = {
  Critical: "bg-rose-100 text-rose-700 border-rose-200",
  High: "bg-amber-100 text-amber-700 border-amber-200",
  Medium: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

function HighImpactFiles({ files }) {
  return (
    <section id="key-files" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h3 className="text-lg font-semibold text-slate-900">High-Impact Files</h3>
      <div className="mt-4 space-y-3">
        {files.map((file) => (
          <article key={file.file} className="rounded-xl border border-slate-200 p-4 transition hover:border-brand-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold text-slate-800">{file.file}</p>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">{file.role}</span>
                <span
                  className={`rounded-full border px-2 py-1 text-xs font-medium ${severityStyles[file.severity] ?? severityStyles.Medium}`}
                >
                  {file.severity}
                </span>
              </div>
            </div>
            <p className="mt-2 text-sm text-slate-600">{file.explanation}</p>
            <p className="mt-2 text-xs font-medium text-brand-700">Impact score: {file.impact}/100</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default HighImpactFiles;
