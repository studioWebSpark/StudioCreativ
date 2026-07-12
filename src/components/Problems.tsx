import TiltCard from "@/components/TiltCard";

const problems = [
  {
    icon: "🔍",
    title: "Votre site est vieux ou inexistant ?",
    body: "80% des clients cherchent un artisan sur Google avant d'appeler. Sans site, vous n'existez pas.",
  },
  {
    icon: "⚠️",
    title: "WordPress vous fait peur ?",
    body: "Mises à jour, plugins qui cassent, hackers… un site mal géré peut faire plus de mal que bien.",
  },
  {
    icon: "💸",
    title: "Les agences sont trop chères ?",
    body: "Devis à 3 000€, délais de 2 mois, et vous êtes livré à vous-même après. Il y a mieux.",
  },
];

export default function Problems() {
  return (
    <section className="border-b border-hairline">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-3">
          {problems.map((p) => (
            <TiltCard key={p.title} max={5} className="bg-ink p-8">
              <span className="text-2xl">{p.icon}</span>
              <h3 className="mt-4 font-display text-lg font-semibold text-paper">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </TiltCard>
          ))}
        </div>
        <p className="mt-10 text-center font-display text-xl text-paper sm:text-2xl">
          StudioCreativ, c&apos;est simple&nbsp;: je crée, j&apos;héberge, je maintiens.{" "}
          <span className="text-blueprint-soft">Vous ne touchez à rien.</span>
        </p>
      </div>
    </section>
  );
}
