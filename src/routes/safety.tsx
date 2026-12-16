import { createFileRoute, Link } from "@tanstack/react-router";
import { PointCard } from "@/components/pieces";
import { POINTS } from "@/data/catalog";
import { FLAG_LABEL } from "@/data/flags";
import type { CautionFlag } from "@/data/types";

export const Route = createFileRoute("/safety")({
  component: SafetyPage,
});

const ORDER: CautionFlag[] = ["medulla", "eye", "pneumothorax", "artery", "pregnancy", "fontanelle", "landmark", "perineum"];

function SafetyPage() {
  return (
    <main>
      <p className="text-sm text-earth">Safety filter</p>
      <h1 className="mt-1 font-serif text-4xl">Where the chart is careful</h1>
      <p className="mt-2 text-base leading-relaxed text-muted">
        Badges come from the atlas audit and from standard cautions: medulla, eye, lung, artery, pregnancy, fontanelle, landmarks, and the perineum. They are warnings for students, not permission to needle the other points.
      </p>
      {ORDER.map((flag) => {
        const points = POINTS.filter((point) => point.flags?.includes(flag));
        return (
          <section key={flag} className="mt-8">
            <h2 className="font-serif text-2xl">
              {FLAG_LABEL[flag]} <span className="text-base text-faint">{points.length}</span>
            </h2>
            <div className="mt-3 grid gap-3">
              {points.slice(0, 8).map((point) => (
                <PointCard key={point.id} point={point} />
              ))}
            </div>
            {points.length > 8 ? (
              <p className="mt-2 text-sm text-faint">Showing 8 of {points.length}. Search the point code for the rest.</p>
            ) : null}
          </section>
        );
      })}
      <p className="mt-6 text-sm">
        <Link to="/changelog" className="text-earth">
          What changed in this audit
        </Link>
      </p>
    </main>
  );
}
