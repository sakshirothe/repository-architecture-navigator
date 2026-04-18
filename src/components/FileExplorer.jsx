import FileSummaryPanel from "./FileSummaryPanel";

function FileExplorer({ files, selectedFile, onSelectFile }) {
  return (
    <section id="file-insights" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
      <h3 className="text-lg font-semibold text-slate-900">File Explorer + AI Summary</h3>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <aside className="rounded-xl border border-slate-200 bg-slate-50 p-3 lg:col-span-1">
          <p className="mb-2 text-xs uppercase tracking-wide text-slate-500">Files</p>
          <div className="space-y-2">
            {files.map((file) => {
              const active = selectedFile?.file === file.file;
              return (
                <button
                  key={file.file}
                  type="button"
                  onClick={() => onSelectFile(file)}
                  className={`w-full rounded-lg border px-3 py-2 text-left text-sm transition ${
                    active
                      ? "border-brand-200 bg-brand-50 text-brand-700"
                      : "border-slate-200 bg-white text-slate-700 hover:border-brand-100"
                  }`}
                >
                  {file.file}
                </button>
              );
            })}
          </div>
        </aside>
        <div className="lg:col-span-2">
          <FileSummaryPanel file={selectedFile} />
        </div>
      </div>
    </section>
  );
}

export default FileExplorer;
