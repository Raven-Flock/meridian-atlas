import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { emptyPointFilters } from "@/data/catalog";
import { ELEMENT_TEXT, GENERATING, REGIONS } from "@/data/labels";
import type { ElementId, RegionId } from "@/data/types";
import { cn } from "@/lib/cn";

const POSITIONS: Record<ElementId, { x: number; y: number }> = {
  wood: { x: 120, y: 36 },
  fire: { x: 198, y: 92 },
  earth: { x: 168, y: 176 },
  metal: { x: 72, y: 176 },
  water: { x: 42, y: 92 },
};

export function ElementCycle({ highlight }: { highlight?: ElementId | null }) {
  const generating = GENERATING.map((id) => POSITIONS[id]);
  const genPath = generating.map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`).join(" ") + " Z";
  return (
    <svg viewBox="0 0 240 220" className="mx-auto w-full max-w-xs text-faint" role="img" aria-label="Five element cycle. Solid line generates. Dashed lines control.">
      <path d={genPath} fill="none" stroke="currentColor" strokeWidth="1.25" />
      <line x1="120" y1="36" x2="168" y2="176" stroke="var(--color-line)" strokeDasharray="3 3" />
      <line x1="198" y1="92" x2="72" y2="176" stroke="var(--color-line)" strokeDasharray="3 3" />
      <line x1="168" y1="176" x2="42" y2="92" stroke="var(--color-line)" strokeDasharray="3 3" />
      <line x1="72" y1="176" x2="120" y2="36" stroke="var(--color-line)" strokeDasharray="3 3" />
      <line x1="42" y1="92" x2="198" y2="92" stroke="var(--color-line)" strokeDasharray="3 3" />
      {(Object.keys(POSITIONS) as ElementId[]).map((id) => {
        const point = POSITIONS[id];
        const on = highlight === id;
        return (
          <g key={id}>
            <circle cx={point.x} cy={point.y} r={on ? 16 : 13} className={on ? "fill-panel" : "fill-ink"} stroke="currentColor" />
            <text x={point.x} y={point.y + 4} textAnchor="middle" fontSize="11" className={cn("fill-current font-sans", ELEMENT_TEXT[id])}>
              {id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

type Side = "front" | "back";

type Zone = { id: RegionId; side: Side; points: string };

/** Polygons traced on menu-front.jpg and menu-back.jpg. Later zones sit on top. */
const ZONES: Zone[] = [
  { id: "hip-leg", side: "front", points: "39,50 48,52 47,66 46,80 44.5,86 38.5,86 37.5,72 37.5,60" },
  { id: "hip-leg", side: "front", points: "52,52 61.5,50 62.5,60 61.5,72 60,86 54,86 53.5,80 53,66" },
  { id: "foot", side: "front", points: "36.2,86.5 47.2,86.5 47.6,91.8 44.8,94.2 36.2,94 35.2,90" },
  { id: "foot", side: "front", points: "53,86.5 64.2,86.8 66.2,92.2 62.5,94.4 55.5,94 52.6,91.2 52.6,88" },
  { id: "shoulder-arm", side: "front", points: "35.5,21 43,22.5 40.5,32 38,42 36.5,47.5 30,48.5 31.5,38 33,28" },
  { id: "shoulder-arm", side: "front", points: "57,22.5 65,21 67.5,28 69.5,40 70.5,47 63.5,48.5 62.5,38 60,28" },
  { id: "hand", side: "front", points: "28.2,47.5 37.4,46.4 37.6,55.8 29.4,56.4 27.4,50.5" },
  { id: "hand", side: "front", points: "62.6,46.4 72.2,47.6 72.8,53.2 70.2,56.2 62.8,55.2" },
  { id: "abdomen", side: "front", points: "41,36 59,36 60.5,44 61,50 57.5,52.5 42.5,52.5 39.5,50 40,44" },
  { id: "chest", side: "front", points: "41.5,22.5 58.5,22.5 60.5,30 59,36 41,36 39.5,30" },
  { id: "neck", side: "front", points: "46.5,16.2 53.5,16.2 53.2,21.5 46.8,21.5" },
  { id: "head-face", side: "front", points: "43.5,4.2 56.5,4.2 58.2,10 58,14.4 54.5,16.8 45.5,16.8 41.8,14.4 42,10" },
  { id: "ear", side: "front", points: "41.6,11.2 45.2,11.4 45.4,14.6 41.8,14.8" },
  { id: "ear", side: "front", points: "54.8,11.4 58.4,11.2 58.2,14.8 54.6,14.6" },
  { id: "hip-leg", side: "back", points: "38,50 49,51.5 48,68 45.5,84 43.5,86.5 37.5,86.5 36.5,72 36,58" },
  { id: "hip-leg", side: "back", points: "51,51.5 62,50 64,58 62,72 60.5,86.5 54.5,86.5 54,84 52,68" },
  { id: "foot", side: "back", points: "37.2,86.5 47.6,86.5 48,92 44,94.2 37.2,93.6 36.2,89" },
  { id: "foot", side: "back", points: "53.2,86.5 63.2,86.5 64.2,92.8 59,94.2 52.6,91.2 52.6,88" },
  { id: "shoulder-arm", side: "back", points: "34.5,21 43,22.5 39.5,34 36,44 34.5,48 29.5,48.5 31,38 32,27" },
  { id: "shoulder-arm", side: "back", points: "57,22.5 66,21 68.5,28 70.5,40 71,47.5 63.5,48.5 62.5,36 60,27" },
  { id: "hand", side: "back", points: "28.5,47.5 36.5,46.5 36.2,54.8 28.8,55" },
  { id: "hand", side: "back", points: "63,46.5 71.5,47.5 71.2,55 63.2,54.5" },
  { id: "back", side: "back", points: "38,22 62,22 63,30 61,38 62.5,50 37.5,50 39,38 37,30" },
  { id: "neck", side: "back", points: "46,16 54,16 54.5,21.2 45.5,21.2" },
  { id: "head-face", side: "back", points: "43.2,4.4 56.8,4.4 58.8,11 58,15.4 54,16.8 46,16.8 41.5,15 41,11" },
];

function clip(points: string) {
  const pairs = points.split(" ").map((pair) => {
    const [x, y] = pair.split(",");
    return `${x}% ${y}%`;
  });
  return `polygon(${pairs.join(", ")})`;
}

/** Map percent points into a 100×150 viewBox so the blur stays round on a 2:3 photo. */
function glowPoints(points: string) {
  return points
    .split(" ")
    .map((pair) => {
      const [x, y] = pair.split(",");
      return `${x},${(Number(y) * 1.5).toFixed(2)}`;
    })
    .join(" ");
}

export function BodyRegions({ active }: { active?: string }) {
  const [side, setSide] = useState<Side>(active === "back" ? "back" : "front");
  const [hot, setHot] = useState<RegionId | null>(null);
  const shown = hot ?? (active as RegionId | undefined) ?? null;
  const region = REGIONS.find((item) => item.id === shown);
  const visible = ZONES.filter((zone) => zone.side === side);

  return (
    <div>
      <div className="mb-3 flex gap-2" role="group" aria-label="Which side of the figure">
        {(["front", "back"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={side === value}
            onClick={() => {
              setSide(value);
              setHot(null);
            }}
            className={cn(
              "min-h-11 rounded-full px-4 text-sm",
              side === value ? "bg-paper font-semibold text-ink" : "bg-panel text-muted shadow-card",
            )}
          >
            {value === "front" ? "Front" : "Back"}
          </button>
        ))}
      </div>
      <div className="relative mx-auto w-full max-w-sm" role="group" aria-label={side === "front" ? "Front of the body" : "Back of the body"}>
        <img
          src={`${import.meta.env.BASE_URL}atlas/menu-${side}.jpg`}
          alt=""
          className="pointer-events-none w-full rounded-2xl shadow-card"
        />
        <svg viewBox="0 0 100 150" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <filter id="region-glow" x="-80%" y="-80%" width="260%" height="260%" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation="1.1" result="tight" />
              <feGaussianBlur stdDeviation="3.2" result="wide" />
              <feMerge>
                <feMergeNode in="wide" />
                <feMergeNode in="tight" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {visible.map((zone, index) =>
            shown === zone.id ? (
              <polygon
                key={`glow-${zone.side}-${zone.id}-${index}`}
                points={glowPoints(zone.points)}
                fill="rgba(255, 228, 186, 0.28)"
                stroke="#fff1d4"
                strokeWidth="1.35"
                strokeLinejoin="round"
                filter="url(#region-glow)"
              />
            ) : null,
          )}
        </svg>
        {visible.map((zone, index) => {
          const lit = shown === zone.id;
          const label = REGIONS.find((item) => item.id === zone.id)?.label ?? zone.id;
          return (
            <Link
              key={`${zone.side}-${zone.id}-${index}`}
              to="/points"
              search={{ ...emptyPointFilters, region: zone.id }}
              aria-label={label}
              onPointerEnter={() => setHot(zone.id)}
              onPointerDown={() => setHot(zone.id)}
              onPointerLeave={() => setHot((current) => (current === zone.id ? null : current))}
              onFocus={() => setHot(zone.id)}
              onBlur={() => setHot((current) => (current === zone.id ? null : current))}
              className="absolute inset-0"
              style={{
                clipPath: clip(zone.points),
                background: lit ? "rgba(255, 220, 170, 0.28)" : "transparent",
                mixBlendMode: lit ? "screen" : "normal",
                WebkitTapHighlightColor: "transparent",
              }}
            />
          );
        })}
      </div>
      <p className="mt-3 min-h-11 text-sm leading-relaxed text-muted" aria-live="polite">
        {region ? (
          <>
            <span className="text-paper">{region.label}.</span> {region.hint}
          </>
        ) : (
          "Press a region. It glows, then opens those points. Back shows the spine and the shoulder blades."
        )}
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {REGIONS.map((item) => {
          const on = active === item.id || hot === item.id;
          return (
            <Link
              key={item.id}
              to="/points"
              search={{ ...emptyPointFilters, region: item.id }}
              aria-current={active === item.id ? "page" : undefined}
              onPointerEnter={() => setHot(item.id)}
              onPointerLeave={() => setHot((current) => (current === item.id ? null : current))}
              onFocus={() => setHot(item.id)}
              onBlur={() => setHot((current) => (current === item.id ? null : current))}
              className={cn(
                "flex min-h-14 flex-col justify-center rounded-2xl px-3 py-2 shadow-card",
                on ? "bg-paper text-ink" : "bg-panel text-paper",
              )}
            >
              <span className="text-base">{item.label}</span>
              <span className={cn("text-sm", on ? "text-ink/70" : "text-muted")}>{item.hint}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
