import Link from "next/link";
import TiltCard from "@/components/TiltCard";
import HeaderGlow from "@/components/HeaderGlow";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 overflow-hidden border-b border-hairline bg-ink/80 backdrop-blur-md">
      <HeaderGlow />
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <TiltCard max={14} lift={10} className="rounded-lg">
          <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-paper">
            <span className="inline-block h-2 w-2 rounded-full bg-signal pulse-dot" aria-hidden="true" />
            StudioCreativ
          </Link>
        </TiltCard>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
          <Link href="/#offres" className="transition hover:text-paper">
            Formules
          </Link>
          <Link href="/realisations" className="transition hover:text-paper">
            Réalisations
          </Link>
          <Link href="/a-propos" className="transition hover:text-paper">
            À propos
          </Link>
          <Link href="/contact" className="transition hover:text-paper">
            Contact
          </Link>
        </nav>
        <TiltCard max={18} lift={14} className="rounded-full">
          <Link
            href="/contact"
            className="block rounded-full border border-signal/60 px-4 py-2 text-sm font-semibold text-signal transition-colors hover:bg-signal hover:text-ink"
          >
            Démarrer
          </Link>
        </TiltCard>
      </div>
    </header>
  );
}
