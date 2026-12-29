export default function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`mb-12 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-indigo-600">{eyebrow}</p>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-500">{description}</p>}
    </div>
  );
}
