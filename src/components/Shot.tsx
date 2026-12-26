import { createContext, useContext, useEffect, useRef } from "react";
import { useShot } from "../lib/theme";

export type Zoomed = { src: string; alt: string };
export const ZoomContext = createContext<(z: Zoomed) => void>(() => {});

type Props = { src: string; alt: string; width?: number; height?: number; eager?: boolean };

/** An app screenshot in the site theme; a click opens it large. `src` is a path under public/. */
export function Shot({ src, alt, width, height, eager }: Props) {
  const url = useShot()(src);
  const zoom = useContext(ZoomContext);
  return (
    <button type="button" className="enlarge" title="Enlarge" onClick={() => zoom({ src: url, alt })}>
      <img src={url} alt={alt} width={width} height={height} decoding="async" loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} />
    </button>
  );
}

/** The large view behind every Shot. Closes on a click or Escape. */
export function ZoomDialog({ shot, onClose }: { shot: Zoomed | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (shot) ref.current?.showModal(); else ref.current?.close(); }, [shot]);
  return (
    <dialog id="zoom" ref={ref} aria-label="Screenshot" onClose={onClose} onClick={onClose}>
      {shot && <img src={shot.src} alt={shot.alt} />}
    </dialog>
  );
}
