import ThemeToggle from "./ThemeToggle";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

function Navbar({ theme, toggleTheme }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-700/70 dark:bg-slate-900/80">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="text-sm font-bold tracking-wide text-slate-900 dark:text-slate-100">
          SAGAR.DEV
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-slate-600 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://play.google.com/store/apps/developer?id=Sagar+Soneji"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 shadow-sm transition hover:bg-emerald-100 hover:border-emerald-500/60 dark:border-emerald-400/30 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 live-pulse-dot" />
            <span>Play Store</span>
            <span className="text-[10px]">↗</span>
          </a>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </nav>
      {/* Mobile section links (desktop links are hidden below md) */}
      <div className="no-scrollbar flex gap-5 overflow-x-auto border-t border-slate-200/70 px-4 py-2 md:hidden dark:border-slate-700/70">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 text-xs font-medium text-slate-600 transition hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-300"
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}

export default Navbar;
