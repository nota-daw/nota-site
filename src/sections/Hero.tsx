import { useState } from "react";
import { Seg } from "../components/Seg";
import { Shot } from "../components/Shot";
import { COUNTS } from "../lib/counts";
import { EXT, LINKS } from "../lib/links";
import { META, type BuildKey, type Release } from "../lib/release";

const VIEWS = [
  { label: "Arrangement", src: "hero", height: 1500, text: "The song on a timeline: sections, clips and groups, with the selected track’s devices open below." },
  { label: "Session", src: "session", height: 1500, text: "Launch clips and scenes in time with each other, record new ones into empty slots, and copy the result to the Arrangement." },
  { label: "Modular", src: "modular", height: 1500, text: "The track as a signal graph. Drag a cable from an LFO to any knob to make it move." },
  { label: "Mixer", src: "mixer", height: 1059, text: "Sends, routing, devices and faders for every track. Dock it under any view or float it in its own window." },
  { label: "Piano roll", src: "pianoroll", height: 1500, text: "Draw, quantize and transpose notes, with lanes for velocity, bend, pressure, slide and any CC." },
  { label: "Automation", src: "automation", height: 1500, text: "Draw any parameter over the clips it plays with, tempo included." },
];

export function Hero({ release, onDownload }: { release: Release; onDownload: (key: BuildKey) => void }) {
  const { version, osKey, dl } = release;
  const [view, setView] = useState(0);
  const v = VIEWS[view], build = dl(osKey), { os, arch, label } = META[osKey];
  // A Mac's chip and an ARM PC are guesses worth showing; 64-bit goes without saying.
  const detail = [os === "macOS" || arch === "ARM64" ? arch : "", version, build.size].filter(Boolean).join(" · ");
  const [a, b] = ["Windows", "macOS", "Linux"].filter((x) => x !== os);
  return (
    <header id="top" className="wrap hero">
      <h1>The free DAW for macOS, Windows and Linux.</h1>
      <p className="lead">Record, arrange, play live and mix with <b>{COUNTS.instruments}</b> instruments and <b>{COUNTS.audioEffects}</b> audio effects built in. Open source, with no account, no paid tier and nothing to unlock.</p>
      <div className="row">
        <a className="btn main big" href={build.href} onClick={() => onDownload(osKey)}>{label} <small>{detail}</small></a>
        <a className="btn quiet big" href={LINKS.demo} {...EXT}>
          <svg viewBox="0 0 24 24" className="fill" aria-hidden="true"><path d="M8 5.5v13l11-6.500z" /></svg>Watch the demo <small>1:45</small>
        </a>
      </div>
      <p className="dim">Also for <a href="#download">{a}</a> and <a href="#download">{b}</a></p>
      <Seg className="views" label="Nota's views" items={VIEWS.map((x) => x.label)} value={view} onPick={setView} />
      <figure className="shot"><Shot src={`shots/${v.src}.avif`} width={2400} height={v.height} alt={`Nota, ${v.label}`} eager /></figure>
      <p className="cap">{v.text}</p>
    </header>
  );
}
