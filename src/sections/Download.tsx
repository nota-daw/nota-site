import { EXT, LINKS } from "../lib/links";
import { META, type BuildKey, type Release } from "../lib/release";

const SYSTEMS: { os: string; needs: string; builds: BuildKey[] }[] = [
  { os: "Windows", needs: "Windows 10 and 11", builds: ["win", "winArm"] },
  { os: "macOS", needs: "macOS 12 or newer", builds: ["macArm", "macIntel"] },
  { os: "Linux", needs: "AppImage for any system with glibc 2.28 or newer. RPM for Fedora, RHEL and openSUSE, where you install each new version yourself", builds: ["linux", "linuxArm", "rpm", "rpmArm"] },
];

export function Download({ release, onDownload }: { release: Release; onDownload: (key: BuildKey) => void }) {
  const { version, date, osKey, dl } = release;
  const released = date && new Date(date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  const mine = META[osKey].os;
  // The visitor's system comes first.
  const systems = [...SYSTEMS].sort((a, b) => Number(b.os === mine) - Number(a.os === mine));
  return (
    <section id="download">
      <div className="wrap">
        <div className="head">
          <div><h2>Get Nota {version}</h2><p className="lead">{released && `Released ${released}. `}Nota updates itself after the first install.</p></div>
          <a className="more" href={LINKS.releases} {...EXT}>All releases</a>
        </div>
        <div className="os">
          {systems.map((s) => (
            <article key={s.os} className={s.os === mine ? "mine" : undefined}>
              <h3>{s.os}</h3>
              <p>{s.needs}{s.os === mine && ". This is your system."}</p>
              {s.builds.map((k) => (
                <a key={k} className={"btn " + (k === osKey ? "main" : "quiet")} href={dl(k).href} onClick={() => onDownload(k)}>{META[k].arch}<small>{dl(k).size}</small></a>
              ))}
            </article>
          ))}
        </div>
        {/* The model's license asks for this link on the page Nota is downloaded from: keep it in view and no smaller (nota-daw/nota#1527). */}
        <p className="credit">From version 0.65, Nota can make loops, melodies and vocals from a description, with an optional model by <a href={LINKS.aceMusic} {...EXT}>ACE Music</a>.</p>
      </div>
    </section>
  );
}
