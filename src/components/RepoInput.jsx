import { useState } from "react";
import { Link2, SearchCheck } from "lucide-react";
import { isValidGitHubRepoUrl } from "../utils/validation";

const exampleRepo = "https://github.com/tiangolo/full-stack-fastapi-template";

function RepoInput({ onAnalyze, loading }) {
  const [repoUrl, setRepoUrl] = useState("");
  const [error, setError] = useState("");

  const handleAnalyze = () => {
    if (!isValidGitHubRepoUrl(repoUrl)) {
      setError("Please enter a valid GitHub repository URL.");
      return;
    }
    setError("");
    onAnalyze(repoUrl.trim());
  };

  return (
    <section className="mx-auto w-full max-w-4xl px-4 pb-14 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <Link2 className="h-4 w-4 text-brand-600" />
          Repository URL Input
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            value={repoUrl}
            onChange={(event) => setRepoUrl(event.target.value)}
            placeholder="https://github.com/owner/repo"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          />
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <SearchCheck className="h-4 w-4" />
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRepoUrl(exampleRepo)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-brand-200 hover:text-brand-700"
          >
            Use Example Repo
          </button>
          {error ? (
            <p className="text-xs font-medium text-rose-600">{error}</p>
          ) : (
            <p className="text-xs text-slate-500">
              Tip: Works best with public GitHub repository links.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default RepoInput;
