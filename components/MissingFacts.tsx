/**
 * Marks facts that management still has to supply. Shown in previews and
 * development only, so visitors to the live site never see a gap.
 */
export default function MissingFacts({ items }: { items: string[] }) {
  const isVisible =
    process.env.VERCEL_ENV === "preview" ||
    process.env.NODE_ENV === "development";
  if (!isVisible) return null;

  return (
    <div className="mt-8 border-2 border-dashed border-amber-500 bg-amber-50 p-4 text-[15px] text-slate-900">
      <p className="font-semibold">
        Placeholder: needed from management (hidden on the live site)
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
