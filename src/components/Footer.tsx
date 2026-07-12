import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} StudioCreativ — Kircil Mesut, EI. Le code vous appartient.</p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a href="mailto:studiocreativmk@gmail.com" className="transition hover:text-paper">
            studiocreativmk@gmail.com
          </a>
          <Link href="/mentions-legales" className="transition hover:text-paper">
            Mentions légales
          </Link>
          <Link href="/cgv" className="transition hover:text-paper">
            CGV
          </Link>
          <Link href="/cookies" className="transition hover:text-paper">
            Cookies
          </Link>
          <Link href="/#top" className="transition hover:text-paper">
            Haut de page ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
