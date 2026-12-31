import { Shot } from "../components/Shot";
import { EXT, LINKS } from "../lib/links";

// The highlights of one release, written by hand: update them together with the version.
export function WhatsNew() {
  return (
    <section id="new">
      <div className="wrap">
        <div className="head"><h2>New in 0.65</h2><a className="more" href={LINKS.releases + "/latest"} {...EXT}>Full release notes</a></div>
        <div className="two">
          <article className="card">
            <figure><Shot src="shots/controller.avif" width={2800} height={780} alt="The on-screen controller: transport keys, a device display, knobs, pads and a keyboard" /></figure>
            <h3>A controller on the screen</h3>
            <p>Keys, pads, wheels and eight knobs that follow the device you are on. Play it with the mouse, a touch screen or the computer keyboard.</p>
          </article>
          <article className="card">
            <figure><Shot src="devices/transient.avif" width={1400} height={520} alt="Nota Transient device card" /></figure>
            <h3>Nota Transient</h3>
            <p>Make a hit sharper or softer and its tail longer or shorter, with no threshold to set. It works the same on quiet and loud sounds.</p>
          </article>
        </div>
        <ul className="facts">
          <li><b><a href="#generate">Generate audio</a></b>Loops, melodies and vocals from a description, made on your own computer.</li>
          <li><b>More plug-ins</b>CLAP and LV2 on every system, and ARA2 for VST3 pitch and timing editors.</li>
          <li><b>1,300 new presets</b>A preset panel with search and categories, and a star for the ones you like.</li>
          <li><b>Tracks you can turn off</b>A deactivated track uses no processor time, and its plug-ins leave memory.</li>
        </ul>
      </div>
    </section>
  );
}
