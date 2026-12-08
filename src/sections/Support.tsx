import { useEffect, useRef, useState } from "react";
import bitcoinQr from "../assets/support/bitcoin.png";
import ethereumQr from "../assets/support/ethereum.png";
import moneroQr from "../assets/support/monero.png";

const wallets = [
  {
    name: "Monero (XMR)",
    address: "43tvUavQ1tzBG7CMwZ1mB3jgKGPoMW64JatuMZNwC6tDKg61Hz317n7RuYNSqqgmf6cvqYKZdnPtQVwk5V5kqmVMNf1kH8n",
    qr: moneroQr,
  },
  {
    name: "Bitcoin (BTC)",
    address: "bc1qk4ypaq4sxvpzx2ny7pk8ck7z2u7kgk983gw4ee",
    qr: bitcoinQr,
  },
  {
    name: "Ethereum (ETH)",
    address: "0x8be2EeB07045F73f8f95730e8a74Fb0210887768",
    qr: ethereumQr,
  },
];

function Wallet({ name, address, qr }: (typeof wallets)[number]) {
  const field = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus("manual");
    }
  }

  return (
    <li className="support-wallet">
      <img src={qr} width="98" height="98" alt={`QR code for ${name}`} />
      <div className="support-wallet-details">
        <label>
          {name}
          <input ref={field} type="text" value={address} readOnly spellCheck={false} />
        </label>
        <div className="support-copy">
          <button type="button" className="support-button" aria-label={`Copy ${name} address`} onClick={copy}>Copy</button>
          <span role="status">
            {status === "copied" && "Copied"}
            {status === "manual" && "Copy the selected address manually."}
          </span>
        </div>
      </div>
    </li>
  );
}

export function Support() {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [showCrypto, setShowCrypto] = useState(false);

  useEffect(() => {
    if (dialog.current?.open) heading.current?.focus();
  }, [showCrypto]);

  return (
    <>
      <button type="button" className="support-button nav-action" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        Donate
      </button>
      <dialog ref={dialog} className="support-dialog" aria-labelledby="support-title" onClose={() => setShowCrypto(false)}>
        <div className="support-heading">
          <h2 ref={heading} id="support-title" tabIndex={-1}>{showCrypto ? "Donate with crypto" : "Support Nota"}</h2>
          <form method="dialog">
            <button type="submit" className="support-button">Close</button>
          </form>
        </div>
        {showCrypto ? (
          <>
            <ul className="support-wallets">
              {wallets.map((wallet) => <Wallet key={wallet.name} {...wallet} />)}
            </ul>
            <button type="button" className="support-button" onClick={() => setShowCrypto(false)}>Back</button>
          </>
        ) : (
          <>
            <p>Donations help fund development and release testing.</p>
            <div className="support-methods">
              <a className="support-button" href="https://boosty.to/notadaw/donate">Boosty</a>
              <button type="button" className="support-button" onClick={() => setShowCrypto(true)}>Crypto</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
