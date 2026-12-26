import { useEffect, useRef, useState } from "react";
import { Seg } from "../../components/Seg";
import { Shot } from "../../components/Shot";
import { COUNTS, DEVICES, type Device } from "../../lib/counts";

// Device cards rendered headlessly from the app at 2x, in Studio Dark and Studio Light.
const CATEGORIES = ["All", "Instruments", "Audio effects", "MIDI effects", "Racks"];
const file = (d: Device) => `devices/${d.name.toLowerCase().replaceAll(" ", "-")}.avif`;
const tag = (d: Device) => (d.isNew ? "New" : d.unreleased ? "Next release" : null);

export function DeviceGallery() {
  const [cat, setCat] = useState(0);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(() => DEVICES.find((d) => d.name === "Fusion")!);
  const list = useRef<HTMLDivElement>(null);

  const q = query.trim().toLowerCase();
  const shown = DEVICES.filter((d) => (!cat || d.category === CATEGORIES[cat]) && `${d.name} ${d.kind} ${d.text}`.toLowerCase().includes(q));
  const dev = shown.includes(picked) || !shown.length ? picked : shown[0];

  // Keep the picked device in sight when the filter changes, scrolling the list only.
  useEffect(() => {
    const el = list.current, on = el?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (el && on) el.scrollTop = on.offsetTop - el.offsetTop - 80;
  }, [cat, q]);

  return (
    <section id="devices" className="band">
      <div className="wrap">
        <div className="head"><div><h2>{COUNTS.devices} devices, all included</h2><p className="lead">Each one draws what it does. Pick a device to see its card.</p></div></div>
        <div className="tools">
          <Seg label="Device type" items={CATEGORIES} value={cat} onPick={setCat} />
          <input type="search" placeholder="Find a device" aria-label="Find a device" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="gallery">
          <div className="list" ref={list}>
            {shown.map((d) => (
              <button key={d.name} type="button" aria-pressed={d === dev} onClick={() => setPicked(d)}>{d.name}{tag(d) && <small>{tag(d)}</small>}</button>
            ))}
            {!shown.length && <p>No device matches that.</p>}
          </div>
          <div className="stage">
            <figure><Shot src={file(dev)} alt={`Nota ${dev.name} device card`} /></figure>
            <div className="devtxt">
              <h3>Nota {dev.name} <small>{[dev.kind, tag(dev)].filter(Boolean).join(" · ")}</small></h3>
              <p>{dev.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
