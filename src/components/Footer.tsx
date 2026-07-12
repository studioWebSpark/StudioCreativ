export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 font-mono text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} StudioCreativ. Le code vous appartient.</p>
        <div className="flex gap-6">
          <a href="mailto:contact@studiocreativ.fr" className="transition hover:text-paper">
            contact@studiocreativ.fr
          </a>
          <a href="#top" className="transition hover:text-paper">
            Haut de page ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
