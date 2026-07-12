export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-paper">
          <span className="inline-block h-2 w-2 rounded-full bg-signal pulse-dot" aria-hidden="true" />
          StudioCreativ
        </a>
        <nav className="hidden items-center gap-8 font-mono text-xs uppercase tracking-widest text-muted md:flex">
          <a href="#offres" className="transition hover:text-paper">
            Offres
          </a>
          <a href="#comparatif" className="transition hover:text-paper">
            Comparatif
          </a>
          <a href="#realisations" className="transition hover:text-paper">
            Réalisations
          </a>
          <a href="#faq" className="transition hover:text-paper">
            FAQ
          </a>
        </nav>
        <a
          href="#contact"
          className="rounded-sm border border-signal/60 px-4 py-2 font-mono text-xs uppercase tracking-widest text-signal transition hover:bg-signal hover:text-ink"
        >
          Démarrer
        </a>
      </div>
    </header>
  );
}
