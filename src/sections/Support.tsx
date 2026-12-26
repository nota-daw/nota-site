import { useRef, useState } from "react";
import DONATE from "../data/donate.json";
import { Seg } from "../components/Seg";
import { EXT, LINKS } from "../lib/links";

// The QR codes are drawn from src/data/donate.json; the addresses are the ones in nota's README.
function Qr({ code, children }: { code: { size: number; path: string }; children: string }) {
  return (
    <div className="qr">
      <svg viewBox={`0 0 ${code.size} ${code.size}`} role="img" aria-label="QR code"><path d={code.path} /></svg>
      {children}
    </div>
  );
}

function Boosty({ price, per, text, action, href, code }: { price: string; per?: string; text: string; action: string; href: string; code: { size: number; path: string } }) {
  return (
    <div className="pay">
      <div className="do">
        <div className="price">{price}{per && <small> {per}</small>}</div>
        <p>{text}</p>
        <a className="btn main" href={href} {...EXT}>{action}</a>
      </div>
      <Qr code={code}>Or pay from your phone</Qr>
    </div>
  );
}

function Coin({ name, code }: { name: string; code: { address: string; size: number; path: string } }) {
  const [state, setState] = useState("Copy the address");
  const box = useRef<HTMLDivElement>(null);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code.address);
      setState("Copied");
    } catch {
      // No clipboard access: select it for the visitor to copy.
      if (box.current) getSelection()?.selectAllChildren(box.current);
      setState("Selected, now copy it");
    }
    setTimeout(() => setState("Copy the address"), 2000);
  };
  return (
    <div className="pay">
      <div className="do">
        <p>Send {name} to this address:</p>
        <div className="addr" ref={box}>{code.address}</div>
        <button className="btn main" type="button" onClick={copy} aria-live="polite">{state}</button>
      </div>
      <Qr code={code}>Scan with your wallet</Qr>
    </div>
  );
}

const WAYS = [
  { label: "Once", body: <Boosty price="Any amount" text="From $0.10, with a message to the team if you like. Boosty asks you to sign in first." action="Donate on Boosty" href={LINKS.donateOnce} code={DONATE.boosty} /> },
  { label: "Monthly", body: <Boosty price="$3.90" per="a month" text="Become a Nota Supporter. Steady support is what makes the next release easier to plan." action="Become a supporter" href={LINKS.donateMonthly} code={DONATE.monthly} /> },
  { label: "Bitcoin", body: <Coin key="btc" name="Bitcoin" code={DONATE.btc} /> },
  { label: "Monero", body: <Coin key="xmr" name="Monero" code={DONATE.xmr} /> },
  { label: "Ethereum", body: <Coin key="eth" name="Ethereum" code={DONATE.eth} /> },
];

export function Support() {
  const [way, setWay] = useState(0);
  return (
    <section id="support" className="band">
      <div className="wrap support">
        <div className="txt">
          <h2>Keep Nota free</h2>
          <p className="lead">Donations pay for development and for testing every release on macOS, Windows and Linux.</p>
          <p>Nothing in Nota is locked behind a donation, and nothing ever asks you for one while you work.</p>
          <h3>No money? This helps as much</h3>
          <ul className="ways">
            <li><a href={LINKS.repo} {...EXT}>Star Nota on GitHub</a></li>
            <li><a href={LINKS.newIssue} {...EXT}>Report a bug</a></li>
            <li><a href={LINKS.translations} {...EXT}>Translate the interface</a></li>
            <li><a href={LINKS.discord} {...EXT}>Share a track on Discord</a></li>
          </ul>
        </div>
        <div className="give">
          <Seg className="full" label="Way to donate" items={WAYS.map((w) => w.label)} value={way} onPick={setWay} />
          {WAYS[way].body}
        </div>
      </div>
    </section>
  );
}
