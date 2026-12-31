import { useState } from "react";
import { Seg } from "../components/Seg";
import { Shot } from "../components/Shot";
import { useShot } from "../lib/theme";

const EDITORS = [
  { label: "Patch", src: "patch", width: 2200, height: 1206 },
  { label: "Code", src: "code", width: 1800, height: 960 },
  { label: "Card", src: "customcard", width: 2200, height: 1206 },
  { label: "Tool patch", src: "toolpatch", width: 1920, height: 1280 },
];

// Nota Remote's own screens, from the phone page connected to the app.
const SCREENS = [
  ["Macros", "Eight knobs and the LED display of the device you are on."],
  ["Pads", "Sixteen pads, with note repeat."],
  ["Keys", "A keyboard, a scale grid or chords."],
  ["XY", "One finger on two controls, or tilt the phone."],
  ["Mixer", "Faders, pan, mute, solo and arm."],
  ["Scenes", "Launch clips and whole scenes."],
];

function BuildYourOwn() {
  const [i, setI] = useState(0);
  const e = EDITORS[i];
  return (
    <div className="feat wide">
      <div className="txt">
        <h2>Build the device you're missing</h2>
        <p>Draw an effect, a MIDI effect or an instrument as boxes and wires, or write it as a short script. It runs inside the engine with automation and MIDI Learn, and Apply swaps the new version in while you play.</p>
      </div>
      <div>
        <Seg label="Editor" items={EDITORS.map((x) => x.label)} value={i} onPick={setI} />
        <figure className="shot"><Shot src={`shots/${e.src}.avif`} width={e.width} height={e.height} alt={`Nota's device editor, ${e.label}`} /></figure>
      </div>
    </div>
  );
}

function Remote() {
  const [i, setI] = useState(0);
  const shot = useShot();
  const name = SCREENS[i][0];
  return (
    <div className="feat phones">
      <div className="txt">
        <h2>Your phone is a controller</h2>
        <p>Scan a QR code and play. Nota serves the controller over your own network, so there is nothing to install.</p>
        <div className="screens" role="group" aria-label="Remote screens">
          {SCREENS.map(([n, text], k) => <button key={n} type="button" aria-pressed={k === i} onClick={() => setI(k)}><b>{n}</b><span>{text}</span></button>)}
        </div>
      </div>
      <figure className="phone"><img src={shot(`remote/${name.toLowerCase()}.avif`)} width={780} height={1688} loading="lazy" decoding="async" alt={`Nota Remote, the ${name} screen`} /></figure>
    </div>
  );
}

export function More() {
  return (
    <section>
      <div className="wrap stack">
        <BuildYourOwn />
        <Remote />
        <div className="feat flip small">
          <div className="txt">
            <h2>Go back to any save</h2>
            <p>Every save is a version, described by what it changed. Go back to one, open it as a copy, or save on top of it to start a branch.</p>
            <p>Versions share their audio, so each one costs only what it adds.</p>
          </div>
          <figure className="shot narrow"><Shot src="shots/history.avif" width={602} height={500} alt="The History tab: a tree of seven versions with a branch" /></figure>
        </div>
        <div className="feat">
          <div className="txt">
            <h2>Ask for help, or hand over the busywork</h2>
            <p>The Assistant answers from the manual and can show you where a control is. Connect a model and it can work in the project too, one undo step at a time.</p>
            <p>Nota is also an MCP server for Claude and other clients. It is off until you turn it on, and reachable only from your own computer.</p>
          </div>
          <figure className="shot"><Shot src="shots/assistant.avif" width={2200} height={1375} alt="The Assistant panel beside the arrangement, explaining how to retry a take" /></figure>
        </div>
        <div className="feat flip">
          <div className="txt">
            <h2>More sounds, one click away</h2>
            <p>Install open-source plug-ins, sample packs, AI models and colour themes from Settings. Every download is checked before it is unpacked.</p>
            <p>Your own VST3, VST2, CLAP and LV2 plug-ins work too, and Audio Units on macOS.</p>
          </div>
          <figure className="shot"><Shot src="shots/downloads.avif" width={1760} height={1280} alt="Settings, Downloads: the plug-in registry with Install buttons" /></figure>
        </div>
      </div>
    </section>
  );
}
