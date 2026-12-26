import { LOGO } from "../lib/brand";
import { EXT, LINKS } from "../lib/links";
import type { Theme } from "../lib/theme";

export function Nav({ theme, onTheme }: { theme: Theme; onTheme: (t: Theme) => void }) {
  return (
    <nav className="nav">
      <div className="wrap">
        <a className="brand" href="#top"><img src={LOGO} alt="" width="26" height="26" />Nota</a>
        <div className="links">
          <a href="#new">What's new</a>
          <a href="#features">Features</a>
          <a href="#devices">Devices</a>
          <a href="#compare">Compare</a>
          <a href={LINKS.manual} {...EXT}>Manual</a>
          <a href={LINKS.discord} {...EXT}>Discord</a>
        </div>
        <span className="grow" />
        <button className="icon" type="button" aria-label="Switch between dark and light" onClick={() => onTheme(theme === "dark" ? "light" : "dark")}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
        </button>
        <a className="btn quiet" href="#support" aria-label="Support Nota">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" /></svg>
          <span>Support</span>
        </a>
        <a className="btn main" href="#download">Download</a>
      </div>
    </nav>
  );
}
