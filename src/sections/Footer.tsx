import { EXT, LINKS } from "../lib/links";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>Nota · free, open-source DAW · AGPL-3.0</span>
        <span className="grow" />
        <a href={LINKS.manual} {...EXT}>Manual</a>
        <a href={LINKS.repo} {...EXT}>GitHub</a>
        <a href={LINKS.discord} {...EXT}>Discord</a>
        <a href={LINKS.youtube} {...EXT}>YouTube</a>
        <a href="#support">Support</a>
      </div>
    </footer>
  );
}
