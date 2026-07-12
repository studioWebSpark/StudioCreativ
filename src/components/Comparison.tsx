type Cell = string | boolean;

const columns = ["StudioCreativ", "Agence", "WordPress", "Wix / low-cost"];

const rows: { label: string; values: Cell[] }[] = [
  { label: "Délai de livraison", values: ["7 jours", "4 à 8 semaines", "Variable (vous gérez)", "Immédiat (template)"] },
  { label: "Mise en ligne incluse", values: [true, true, false, true] },
  { label: "Nom de domaine inclus", values: [true, false, false, false] },
  { label: "SEO + Google Search Console", values: [true, false, false, false] },
  { label: "Propriété du site", values: [true, true, true, false] },
  { label: "Performance (Lighthouse)", values: ["97/100", "60–80/100", "40–65/100", "50–70/100"] },
  { label: "Sécurité", values: ["Excellente", "Variable", "Faible (plugins)", "Médiocre"] },
  { label: "Support réactif", values: ["Sous 24h", "Souvent externalisé", "Aucun", "Inexistant"] },
  { label: "Prix création", values: ["Dès 299€", "3 000€ à 8 000€", "0€ + votre temps", "0€ (abonnement caché)"] },
  { label: "Coût annuel réel", values: ["Dès 1 007€", "3 000€ à 10 000€+", "500€ à 2 000€", "150€ à 400€ (très limité)"] },
  { label: "Modifications incluses", values: [true, false, false, false] },
];

function Value({ value }: { value: Cell }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="text-blueprint-soft" aria-label="Oui">
        ✓
      </span>
    ) : (
      <span className="text-muted/50" aria-label="Non">
        —
      </span>
    );
  }
  return <span>{value}</span>;
}

export default function Comparison() {
  return (
    <section id="comparatif" className="border-b border-hairline bg-panel/40">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-signal">
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
            §04 — COMPARATIF
            <span className="h-px w-6 bg-signal/60" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Pourquoi StudioCreativ plutôt qu&apos;une autre solution ?
          </h2>
          <p className="mt-4 text-muted">
            On vous dit tout — avantages et inconvénients réels de chaque option.
          </p>
        </div>

        <div className="mt-12 overflow-x-auto rounded-sm border border-hairline">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline">
                <th className="p-4 font-mono text-xs uppercase tracking-widest text-muted">Critère</th>
                {columns.map((c, i) => (
                  <th
                    key={c}
                    className={`p-4 font-display text-sm font-semibold ${
                      i === 0 ? "text-signal" : "text-paper"
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={row.label} className={ri % 2 === 0 ? "bg-transparent" : "bg-ink/40"}>
                  <td className="p-4 text-muted">{row.label}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className={`p-4 ${i === 0 ? "font-medium text-paper" : "text-muted"}`}>
                      <Value value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
