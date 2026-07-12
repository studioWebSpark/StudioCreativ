export default function GradientOrbs({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} overflow-hidden`} aria-hidden="true">
      <div
        className="orb orb-a -left-[10%] -top-[20%] h-[55%] w-[55%]"
        style={{ background: "radial-gradient(circle, rgba(217,119,87,0.55), transparent 70%)" }}
      />
      <div
        className="orb orb-b right-[-15%] top-[-10%] h-[60%] w-[60%]"
        style={{ background: "radial-gradient(circle, rgba(232,161,132,0.4), transparent 70%)" }}
      />
      <div
        className="orb orb-c bottom-[-25%] left-[20%] h-[50%] w-[50%]"
        style={{ background: "radial-gradient(circle, rgba(92,53,39,0.6), transparent 70%)" }}
      />
    </div>
  );
}
