import type { Release } from "../lib/release";

// From the vendors' public pages, checked on CHECKED. "No" means those pages do not mention it.
// Check the rows again when a rival or Nota ships something listed here.
const CHECKED = "December 26 to 31, 2026";
const Y = "Yes", N = "No";
const RIVALS = ["Ableton Live 12", "Logic Pro 13", "Bitwig Studio 6", "FL Studio 2026"];
const ROWS: [feature: string, ...cells: string[]][] = [
  ["Price", "Free", "$99 – $749", "$199.99, or $12.99 a month", "$99 – $399", "From $99"],
  ["macOS", Y, Y, "Apple silicon only", Y, Y],
  ["Windows", Y, Y, N, Y, Y],
  ["Linux", Y, N, N, Y, N],
  ["Open source", Y, N, N, N, N],
  ["Stem separation", "4 stems", "4 stems, in Suite", "11 parts", "6 stems, in 6.2 beta", "4 stems, 6 in All Plugins"],
  ["Audio to MIDI", "Yes, with chords", "Standard and Suite", "Best with single notes", "Slices only", "With NewTone"],
  ["Audio from a description", "Loops, melodies, vocals", N, N, N, N],
  ["Version history in the project", "Tree with branches", N, "Alternatives and backups", N, "Cloud backups"],
  ["AI assistant", "Yes, with your own model", N, "Beta, by subscription", N, Y],
  ["Built-in MCP server", Y, N, N, N, N],
  ["Build your own devices", "Patch or code", "Max for Live, in Suite", "MIDI scripts", "The Grid, in Studio", "Patcher"],
  ["Phone remote", "Any phone, in the browser", N, "iPhone and iPad", N, "iOS and Android"],
  ["Plug-in formats", "VST3, VST2, AU, CLAP, LV2", "VST3, VST2, AU", "AU", "CLAP, VST3, VST2", "VST3, VST2, AU, CLAP"],
];

export function Compare({ release }: { release: Release }) {
  const nota = "Nota " + release.version.split(".").slice(0, 2).join(".");
  return (
    <section id="compare">
      <div className="wrap">
        <div className="head"><h2>How Nota compares</h2></div>
        <div className="scroll" tabIndex={0} role="region" aria-label="Comparison table">
          <table>
            <thead><tr><td />{[nota, ...RIVALS].map((x) => <th key={x} scope="col">{x}</th>)}</tr></thead>
            <tbody>
              {ROWS.map(([feature, ...cells]) => (
                <tr key={feature}><th scope="row">{feature}</th>{cells.map((c, i) => <td key={i} className={c === N ? "no" : undefined}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="dim">From the vendors' public pages, checked {CHECKED}. Regular US prices for the cheapest and most complete editions, without seasonal sales. "No" means the vendor's pages do not mention it. Live 13 and Bitwig Studio 6.2 are in public beta and due in early 2027.</p>
      </div>
    </section>
  );
}
