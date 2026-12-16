import { createFileRoute, Link } from "@tanstack/react-router";
import { emptyPointFilters } from "@/data/catalog";

export const Route = createFileRoute("/map")({
  component: MapPage,
});

const FRONT = [
  { id: "head-face", label: "Head", top: "8%", left: "38%", width: "24%", height: "10%" },
  { id: "neck", label: "Neck", top: "18%", left: "42%", width: "16%", height: "5%" },
  { id: "chest", label: "Chest", top: "24%", left: "34%", width: "32%", height: "12%" },
  { id: "abdomen", label: "Abdomen", top: "37%", left: "34%", width: "32%", height: "12%" },
  { id: "shoulder-arm", label: "Arm", top: "26%", left: "12%", width: "18%", height: "22%" },
  { id: "hand", label: "Hand", top: "48%", left: "8%", width: "16%", height: "10%" },
  { id: "hip-leg", label: "Leg", top: "52%", left: "34%", width: "32%", height: "22%" },
  { id: "foot", label: "Foot", top: "78%", left: "36%", width: "28%", height: "10%" },
] as const;

const BACK = [
  { id: "head-face", label: "Head", top: "7%", left: "38%", width: "24%", height: "10%" },
  { id: "neck", label: "Nape", top: "17%", left: "40%", width: "20%", height: "6%" },
  { id: "back", label: "Back", top: "24%", left: "32%", width: "36%", height: "24%" },
  { id: "shoulder-arm", label: "Shoulder", top: "22%", left: "14%", width: "16%", height: "14%" },
  { id: "hip-leg", label: "Hip & leg", top: "50%", left: "32%", width: "36%", height: "24%" },
  { id: "foot", label: "Heel", top: "78%", left: "36%", width: "28%", height: "8%" },
] as const;

function Plate({
  src,
  title,
  spots,
}: {
  src: string;
  title: string;
  spots: readonly { id: string; label: string; top: string; left: string; width: string; height: string }[];
}) {
  return (
    <figure className="overflow-hidden rounded-3xl bg-panel shadow-card">
      <figcaption className="px-4 pt-4 font-serif text-2xl">{title}</figcaption>
      <div className="relative mx-4 mt-3 mb-4">
        <img src={src} alt="" className="w-full rounded-2xl object-cover" />
        {spots.map((spot) => (
          <Link
            key={`${title}-${spot.label}`}
            to="/points"
            search={{ ...emptyPointFilters, region: spot.id }}
            className="absolute flex min-h-11 items-center justify-center rounded-full bg-ink/80 px-2 text-center text-xs text-paper ring-1 ring-earth/70"
            style={{ top: spot.top, left: spot.left, width: spot.width, height: spot.height }}
          >
            {spot.label}
          </Link>
        ))}
      </div>
    </figure>
  );
}

function MapPage() {
  const base = import.meta.env.BASE_URL;
  return (
    <main>
      <p className="text-sm text-earth">Body map</p>
      <h1 className="mt-1 font-serif text-4xl">Front and back</h1>
      <p className="mt-2 text-base leading-relaxed text-muted">
        Photographs, not a drawing. Tap a region to open the points that sit there. Dots on a point page are the finer chart.
      </p>
      <div className="mt-5 grid gap-4">
        <Plate src={`${base}atlas/body-front.jpg`} title="Front" spots={FRONT} />
        <Plate src={`${base}atlas/body-back.jpg`} title="Back" spots={BACK} />
      </div>
    </main>
  );
}
