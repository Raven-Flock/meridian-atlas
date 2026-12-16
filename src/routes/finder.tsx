import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PointCard } from "@/components/pieces";
import { COMPLAINTS } from "@/data/complaints";
import { getPoint } from "@/data/catalog";

export const Route = createFileRoute("/finder")({
  component: FinderPage,
});

function FinderPage() {
  const [id, setId] = useState(COMPLAINTS[0]?.id ?? "");
  const complaint = COMPLAINTS.find((item) => item.id === id) ?? COMPLAINTS[0];
  const primary = complaint ? complaint.primary.map((pid) => getPoint(pid)).filter((p) => p != null) : [];
  const support = complaint ? complaint.support.map((pid) => getPoint(pid)).filter((p) => p != null) : [];

  return (
    <main>
      <p className="text-sm text-earth">Symptom finder</p>
      <h1 className="mt-1 font-serif text-4xl">From a complaint to a point</h1>
      <p className="mt-2 text-base leading-relaxed text-muted">
        Primary names are the ones textbooks mention first. Supporting names sit nearby in the same lesson. This is not a protocol, and it is not a diagnosis.
      </p>
      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
        {COMPLAINTS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setId(item.id)}
            className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-3 text-sm ${item.id === complaint?.id ? "bg-paper text-ink" : "bg-panel text-muted"}`}
          >
            {item.title}
          </button>
        ))}
      </div>
      {complaint ? (
        <>
          <p className="mt-4 text-base leading-relaxed text-paper">{complaint.plain}</p>
          <h2 className="mt-6 font-serif text-2xl">Primary</h2>
          <div className="mt-2 grid gap-3">
            {primary.map((point) => (
              <PointCard key={point.id} point={point} />
            ))}
          </div>
          <h2 className="mt-6 font-serif text-2xl">Supporting</h2>
          <div className="mt-2 grid gap-3">
            {support.map((point) => (
              <PointCard key={point.id} point={point} />
            ))}
          </div>
          <p className="mt-4 text-sm text-faint">
            Missing a name? It may use an older id. Open{" "}
            <Link to="/points" className="text-earth">
              all points
            </Link>{" "}
            and search the code.
          </p>
        </>
      ) : null}
    </main>
  );
}
