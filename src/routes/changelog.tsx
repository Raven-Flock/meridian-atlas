import { createFileRoute } from "@tanstack/react-router";
import { CHANGELOG } from "@/data/changelog";
import { POINTS } from "@/data/catalog";

export const Route = createFileRoute("/changelog")({
  component: ChangelogPage,
});

function ChangelogPage() {
  const classical = POINTS.filter((point) => point.standard === "classical").length;
  const extras = POINTS.filter((point) => point.standard === "who-extra").length;
  const hong = POINTS.filter((point) => point.standard === "hong").length;
  const custom = POINTS.filter((point) => point.standard === "nonstandard").length;
  return (
    <main>
      <p className="text-sm text-earth">Changelog</p>
      <h1 className="mt-1 font-serif text-4xl">What this edition changed</h1>
      <p className="mt-2 text-base leading-relaxed text-muted">
        {POINTS.length} points in the field guide: {classical} classical, {extras} WHO extras, {hong} Hong points, {custom} non-standard.
      </p>
      <div className="mt-5 grid gap-3">
        {CHANGELOG.map((item) => (
          <article key={item.id} className="rounded-2xl bg-panel px-4 py-4 shadow-card">
            <h2 className="font-serif text-2xl">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-faint">
        Locations and depths follow the acupuntura.com atlas where a page was checked, and standard textbook lines elsewhere. Nothing here is a needling instruction.
      </p>
    </main>
  );
}
