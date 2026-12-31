import { useEffect, useRef } from "react";
import { EXT, LINKS } from "../lib/links";
import { META, type BuildKey } from "../lib/release";

const STEPS: Record<string, string[]> = {
  Windows: ["Open the installer you just downloaded.", "If Windows warns about an unknown app, choose More info, then Run anyway.", "Start Nota and pick your audio device in Settings."],
  macOS: ["Open the .dmg and drag Nota to Applications.", "macOS blocks the first launch, because Nota has no paid Apple certificate yet. Allow it in System Settings, Privacy & Security.", "Start Nota and pick your audio device in Settings."],
  RPM: ["Install it with your package manager, for example sudo dnf install ./Nota-*.rpm.", "Start Nota from the app menu, or run nota-daw.", "Pick your audio device in Settings. New versions come as a new RPM."],
  Linux: ["Make the AppImage executable.", "Run it. There is nothing to install.", "Pick your audio device in Settings."],
};

/** What to do with the file that is downloading, and a short ask for support. */
export function Thanks({ build, onClose }: { build: BuildKey | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (build) ref.current?.showModal(); else ref.current?.close(); }, [build]);
  const os = build && META[build].os;
  const steps = build && STEPS[build.startsWith("rpm") ? "RPM" : META[build].os];
  return (
    <dialog id="thanks" ref={ref} aria-labelledby="thanks-title" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      {steps && (
        <>
          <h2 id="thanks-title">Nota for {os} is downloading</h2>
          <ol>{steps.map((s) => <li key={s}>{s}</li>)}</ol>
          <div className="ask">
            <h3>Nota is free, and stays free</h3>
            <p>If you can, help pay for the next release.</p>
            <div className="row">
              <a className="btn main" href={LINKS.donateOnce} {...EXT}>Donate once</a>
              <a className="btn quiet" href={LINKS.donateMonthly} {...EXT}>$3.90 a month</a>
            </div>
          </div>
          <div className="row end">
            <a className="btn quiet" href={LINKS.manual} {...EXT}>Read the manual</a>
            <button className="btn quiet" type="button" onClick={onClose} autoFocus>Close</button>
          </div>
        </>
      )}
    </dialog>
  );
}
