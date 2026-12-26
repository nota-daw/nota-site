/** A segmented switch: one of a few labels is picked. */
export function Seg({ items, value, onPick, label, className = "" }: { items: string[]; value: number; onPick: (i: number) => void; label: string; className?: string }) {
  return (
    <div className={("seg " + className).trim()} role="group" aria-label={label}>
      {items.map((x, i) => <button key={x} type="button" aria-pressed={i === value} onClick={() => onPick(i)}>{x}</button>)}
    </div>
  );
}
