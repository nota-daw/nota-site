import { Shot } from "../components/Shot";
import { EXT, LINKS } from "../lib/links";

// The highlights of one release, written by hand: update them together with the version.
export function WhatsNew() {
  return (
    <section id="new">
      <div className="wrap">
        <div className="head"><h2>New in 0.64</h2><a className="more" href={LINKS.releases + "/latest"} {...EXT}>Full release notes</a></div>
        <div className="two">
          <article className="card">
            <figure><Shot src="devices/fusion.avif" width={1400} height={520} alt="Nota Fusion device card" /></figure>
            <h3>Nota Fusion</h3>
            <p>Morph one track into another: a pad into a bass, a voice into a synth. Fifteen algorithms on one two-way pad.</p>
          </article>
          <article className="card">
            <figure><Shot src="devices/shifter.avif" width={1400} height={520} alt="Nota Shifter device card" /></figure>
            <h3>Nota Shifter</h3>
            <p>Pitch shift, frequency shift and ring modulation, with a synced feedback delay. Play it from a MIDI track.</p>
          </article>
        </div>
        <ul className="facts">
          <li><b>Clip envelopes</b>Move, stretch, scale and tilt several points together, or drop in a ramp, sine or ADSR shape.</li>
          <li><b>Automation you can find</b>Right-click any knob for its lane, and see what is automated and what you have overridden.</li>
          <li><b>SoundFonts</b>Every .sf2 and .sfz file in your folders is an instrument in Nota Mosaic.</li>
          <li><b>Time-stretch by hand</b>Alt-drag the edge of an audio clip to stretch it without changing its pitch.</li>
        </ul>
      </div>
    </section>
  );
}
