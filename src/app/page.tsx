const swatches = [
  { name: "brand-900", className: "bg-brand-900 text-white" },
  { name: "brand-800", className: "bg-brand-800 text-white" },
  { name: "brand-600", className: "bg-brand-600 text-white" },
  { name: "brand-100", className: "bg-brand-100 text-brand-900" },
  { name: "surface", className: "bg-surface text-foreground border border-brand-100" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-10">
      <h1 className="text-4xl font-bold text-brand-900">InsightOS</h1>
      <p className="mt-2 text-muted">
        Design token check (temporary page). Heading is Manrope, this text is
        Inter.
      </p>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {swatches.map((s) => (
          <div key={s.name} className={`rounded-lg p-4 text-sm ${s.className}`}>
            {s.name}
          </div>
        ))}
      </div>
    </main>
  );
}