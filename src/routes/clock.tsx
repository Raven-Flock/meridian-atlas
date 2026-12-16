import { createFileRoute, Link } from "@tanstack/react-router";
import { CHANNELS } from "@/data/channels";
import { emptyPointFilters, pointsInChannel } from "@/data/catalog";

export const Route = createFileRoute("/clock")({
  component: ClockPage,
});

const FLOW = [
  { title: "Hand yin", text: "Lung, Heart, and Pericardium are taught as flowing from the chest out to the fingers." },
  { title: "Hand yang", text: "Large Intestine, Small Intestine, and San Jiao (TE) are taught as flowing from the fingers up to the face." },
  { title: "Foot yang", text: "Stomach, Bladder, and Gallbladder are taught as flowing from the face down to the feet." },
  { title: "Foot yin", text: "Spleen, Kidney, and Liver (LR) are taught as flowing from the feet up to the chest." },
];

function ClockPage() {
  const timed = CHANNELS.filter((channel) => channel.clock);
  return (
    <main>
      <p className="text-sm text-earth">Organ clock</p>
      <h1 className="mt-1 font-serif text-4xl">Twelve watches</h1>
      <p className="mt-2 text-base leading-relaxed text-muted">
        Ziwu liuzhu is a memory wheel: each channel is given a two-hour watch. It is not a diagnosis and not a reason to treat only at that hour.
      </p>
      <ol className="mt-5 grid gap-2">
        {timed.map((channel) => (
          <li key={channel.id}>
            <Link
              to="/points"
              search={{ ...emptyPointFilters, channel: channel.id }}
              className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-panel px-4 py-3 shadow-card"
            >
              <span>
                <span className="block font-serif text-xl">{channel.name}</span>
                <span className="text-sm text-muted">{channel.organ} · {pointsInChannel(channel.id).length} points</span>
              </span>
              <span className="text-sm text-earth">{channel.clock}</span>
            </Link>
          </li>
        ))}
      </ol>
      <section className="mt-8">
        <h2 className="font-serif text-2xl">How the qi is drawn</h2>
        <div className="mt-3 grid gap-3">
          {FLOW.map((item) => (
            <article key={item.title} className="rounded-2xl bg-panel px-4 py-3 shadow-card">
              <h3 className="font-serif text-xl">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-faint">
          Ren (CV) and Du (GV) are drawn on the midline and are not given a watch on this wheel. The five-phase pair sits on each channel page: Lung with Large Intestine, and so on.
        </p>
      </section>
    </main>
  );
}
