function FileSummaryPanel({ file }) {
  if (!file) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-sm text-slate-500">Select a file to view AI summary.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h4 className="text-sm font-semibold text-slate-900">{file.file}</h4>
        <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
          {file.role}
        </span>
      </div>
      <div className="mt-4 space-y-3 text-sm text-slate-700">
        <p>
          <span className="font-semibold text-slate-900">What it does:</span> {file.summary.does}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Why it matters:</span>{" "}
          {file.summary.matters}
        </p>
        <p>
          <span className="font-semibold text-slate-900">What can break:</span>{" "}
          {file.summary.breakRisk}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Notice first:</span>{" "}
          {file.summary.noticeFirst}
        </p>
      </div>
    </div>
  );
}

export default FileSummaryPanel;
