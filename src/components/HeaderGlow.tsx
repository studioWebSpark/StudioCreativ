export default function HeaderGlow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="orb orb-a absolute -left-10 -top-24 h-40 w-40 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(217,119,87,0.6), transparent 70%)", filter: "blur(28px)" }}
      />
      <div
        className="orb orb-b absolute left-1/3 -top-28 h-44 w-44 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(232,161,132,0.4), transparent 70%)", filter: "blur(32px)" }}
      />
      <div
        className="orb orb-c absolute right-10 -top-20 h-36 w-36 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(240,180,140,0.5), transparent 70%)", filter: "blur(26px)" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(217,119,87,0.5), transparent)",
          backgroundSize: "200% 100%",
          animation: "shimmer 6s linear infinite",
        }}
      />
    </div>
  );
}
