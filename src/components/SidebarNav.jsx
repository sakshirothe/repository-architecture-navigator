const links = [
  { label: "Overview", href: "#overview" },
  { label: "Architecture Graph", href: "#architecture" },
  { label: "Key Files", href: "#key-files" },
  { label: "Onboarding Path", href: "#onboarding" },
  { label: "File Insights", href: "#file-insights" },
  { label: "Ask the Repo", href: "#ask-repo" },
];

function SidebarNav() {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card">
      <p className="text-xs uppercase tracking-wider text-slate-500">Navigation</p>
      <nav className="mt-3 flex flex-row gap-2 overflow-x-auto pb-1 lg:flex-col">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="whitespace-nowrap rounded-lg border border-transparent px-3 py-2 text-sm text-slate-600 transition hover:border-brand-100 hover:bg-brand-50 hover:text-brand-700"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export default SidebarNav;
