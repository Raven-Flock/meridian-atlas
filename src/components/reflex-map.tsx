import type { KeyboardEvent } from "react";
import {
  shapeCenter,
  type ReflexSide,
  type ReflexView,
  type ReflexZone,
  type ZoneShape,
} from "@/data/reflexology";
import { cn } from "@/lib/cn";

const VIEWBOX = {
  foot: { w: 240, h: 440 },
  hand: { w: 240, h: 400 },
} as const;

export function ReflexMap({
  view,
  side,
  zones,
  selectedId,
  studied,
  dimmed,
  onSelect,
}: {
  view: ReflexView;
  side: ReflexSide;
  zones: ReflexZone[];
  selectedId: string | null;
  studied: ReadonlySet<string>;
  dimmed: ReadonlySet<string>;
  onSelect: (id: string) => void;
}) {
  const box = VIEWBOX[view];
  const mirrored = side === "left";
  const label =
    view === "foot"
      ? `${side === "left" ? "Left" : "Right"} foot, sole facing you. Zones are educational reflexes.`
      : `${side === "left" ? "Left" : "Right"} hand, palm facing you. Zones are educational reflexes.`;

  return (
    <svg viewBox={`0 0 ${box.w} ${box.h}`} className="mx-auto w-full max-w-xs text-paper" role="group" aria-label={label}>
      <g transform={mirrored ? `translate(${box.w} 0) scale(-1 1)` : undefined}>
        {view === "foot" ? <FootPlate /> : <HandPlate />}
        {zones.map((zone) => (
          <ZoneShapeButton
            key={zone.id}
            zone={zone}
            selected={zone.id === selectedId}
            dimmed={dimmed.has(zone.id)}
            studied={studied.has(zone.id)}
            onSelect={onSelect}
          />
        ))}
      </g>
    </svg>
  );
}

function FootPlate() {
  return (
    <image
      href={`${import.meta.env.BASE_URL}reflex/sole.jpg`}
      x="0"
      y="0"
      width={VIEWBOX.foot.w}
      height={VIEWBOX.foot.h}
      preserveAspectRatio="xMidYMid meet"
      pointerEvents="none"
    />
  );
}

function HandPlate() {
  return (
    <image
      href={`${import.meta.env.BASE_URL}reflex/palm.jpg`}
      x="0"
      y="0"
      width={VIEWBOX.hand.w}
      height={VIEWBOX.hand.h}
      preserveAspectRatio="xMidYMid meet"
      pointerEvents="none"
    />
  );
}

function ZoneShapeButton({
  zone,
  selected,
  dimmed,
  studied,
  onSelect,
}: {
  zone: ReflexZone;
  selected: boolean;
  dimmed: boolean;
  studied: boolean;
  onSelect: (id: string) => void;
}) {
  const className = cn(
    "stroke-[1.35]",
    selected ? "fill-earth stroke-paper stroke-2" : dimmed ? "fill-transparent stroke-paper/25" : "fill-earth/15 stroke-earth",
  );
  const center = shapeCenter(zone.shape);
  const label = `${zone.name}. ${zone.organs.join(", ")}.${studied ? " Marked studied." : ""}`;

  function onKeyDown(event: KeyboardEvent<SVGGElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(zone.id);
    }
  }

  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={label}
      className="cursor-pointer outline-none"
      onClick={() => onSelect(zone.id)}
      onKeyDown={onKeyDown}
    >
      <ShapeFigure shape={zone.shape} className={className} />
      {studied ? <circle cx={center.x} cy={center.y} r="3.5" className="fill-paper" pointerEvents="none" /> : null}
    </g>
  );
}

function ShapeFigure({ shape, className }: { shape: ZoneShape; className: string }) {
  if (shape.type === "ellipse") {
    return <ellipse cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} className={className} />;
  }
  if (shape.type === "roundrect") {
    return <rect x={shape.x} y={shape.y} width={shape.width} height={shape.height} rx={shape.rx} className={className} />;
  }
  if (shape.type === "path") {
    return <path d={shape.d} className={className} fillRule="evenodd" />;
  }
  return (
    <g>
      {shape.shapes.map((child, index) => (
        <ShapeFigure key={index} shape={child} className={className} />
      ))}
    </g>
  );
}
