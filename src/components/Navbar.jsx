import { Compass, Layers } from "lucide-react";

function Navbar({ analyzed }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-brand-600 p-2 text-white shadow-card">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900 sm:text-base">
              Repository Architecture Navigator
            </p>
            <p className="text-xs text-slate-500">AI-Powered Repo Understanding</p>
          </div>
        </div>
        <div className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600 sm:flex">
          <Layers className="h-3.5 w-3.5" />
          {analyzed ? "Analysis Loaded" : "Awaiting Repository URL"}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
