import { createFileRoute, Link } from "@tanstack/react-router";
import { emptyPointFilters, POINTS } from "@/data/catalog";
import { KINDS } from "@/data/labels";

export const Route = createFileRoute("/categories")({
  component: CategoriesPage,
});

const NOTES: Record<string, string> = {
  source: "Yuan-source points sit near the wrist or ankle. Teaching says they show the state of that channel’s organ.",
  luo: "Luo-connecting points are where a channel is said to link with its pair.",
  "xi-cleft": "Xi-cleft points are the acute points in the textbook set — where qi and blood are said to gather.",
  "front-mu": "Front-mu points lie on the torso and are paired, in study, with the back-shu of the same organ.",
  "back-shu": "Back-shu points lie on the inner bladder line, level with the organ they are named for.",
  "five-shu": "Jing-well, ying-spring, shu-stream, jing-river, and he-sea. The five transport points from fingertip or toe to elbow or knee.",
  command: "Four command points in the usual memory verse: abdomen ST36, back BL40, head and nape LU7, face and mouth LI4.",
  extra: "Points outside the 361, including WHO extras and the Hong series.",
  opening: "The eight opening points of the extraordinary vessels, each with a coupled point.",
  influential: "The eight influential points: qi, blood, sinew, marrow, bone, vessel, fu, and zang.",
  window: "The Window of Heaven points, taught as gates between the head and the body.",
};

function CategoriesPage() {
  return (
    <main>
      <p className="text-sm text-earth">Categories</p>
      <h1 className="mt-1 font-serif text-4xl">How points are grouped</h1>
      <p className="mt-2 text-base leading-relaxed text-muted">
        Yuan, luo, xi, five transport, front-mu, back-shu, command, opening, influential, and the windows. Counts are what this atlas has tagged.
      </p>
      <div className="mt-5 grid gap-3">
        {KINDS.map((kind) => {
          const count = POINTS.filter((point) => point.kinds.includes(kind.id)).length;
          return (
            <Link
              key={kind.id}
              to="/points"
              search={{ ...emptyPointFilters, kind: kind.id }}
              className="block rounded-2xl bg-panel px-4 py-4 shadow-card"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-serif text-2xl">{kind.label}</h2>
                <span className="text-sm text-earth">{count}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{NOTES[kind.id] ?? kind.label}</p>
            </Link>
          );
        })}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Link to="/points" search={{ ...emptyPointFilters, channel: "extra" }} className="rounded-2xl bg-panel px-4 py-4 shadow-card">
          <h2 className="font-serif text-2xl">WHO extras</h2>
          <p className="mt-1 text-sm text-muted">The 48 standardized extras, plus Anmian and Jianqian marked non-standard.</p>
        </Link>
        <Link to="/points" search={{ ...emptyPointFilters, channel: "hong" }} className="rounded-2xl bg-panel px-4 py-4 shadow-card">
          <h2 className="font-serif text-2xl">Hong points</h2>
          <p className="mt-1 text-sm text-muted">HP1–HP20 from the CEIMEC clinical series. Not part of the 361.</p>
        </Link>
      </div>
    </main>
  );
}
