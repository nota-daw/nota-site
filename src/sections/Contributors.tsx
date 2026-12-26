import { GITHUB } from "../lib/github";
import { EXT, LINKS } from "../lib/links";

// Everyone with commits across the nota-daw repositories, from the build-time GitHub snapshot.
// Coding assistants credited as co-authors are not people, so they are left out.
const HIDDEN = new Set(["claude"]);
const people = GITHUB.contributors.filter((c) => !HIDDEN.has((c.login ?? c.name).toLowerCase()));

export function Contributors() {
  return (
    <section id="contributors">
      <div className="wrap">
        <div className="head"><h2>Made by the people who use it</h2><a className="more" href={LINKS.contributors} {...EXT}>All contributors</a></div>
        <div className="people">
          {people.map((p) => p.url
            ? <a key={p.name} href={p.url} {...EXT}>{p.avatar && <img src={p.avatar + (p.avatar.includes("?") ? "&" : "?") + "s=72"} alt="" width={36} height={36} loading="lazy" />}{p.name}</a>
            : <span key={p.name}>{p.name}</span>)}
        </div>
      </div>
    </section>
  );
}
