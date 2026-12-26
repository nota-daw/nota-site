import { Shot } from "../components/Shot";

// Both frames show what the models really returned for the demo song, not a mock-up.
export function AudioTools() {
  return (
    <section id="features">
      <div className="wrap stack">
        <div className="feat">
          <div className="txt">
            <h2>Split any song into four tracks</h2>
            <p>Right-click an audio clip and choose Separate stems. Drums, bass, vocals and the rest land on their own tracks, lined up with the original.</p>
            <p>The model is a one-time download. After that it runs on your computer, and no audio leaves it.</p>
          </div>
          <figure className="shot"><Shot src="shots/stems.avif" width={2400} height={1240} alt="Nota with an audio clip and its four stem tracks: Drums, Bass, Other and Vocals" /></figure>
        </div>
        <div className="feat flip">
          <div className="txt">
            <h2>Turn a recording into notes</h2>
            <p>Convert a melody or full chords to MIDI. The notes open in the piano roll on a new instrument track, ready to edit or to play with another sound.</p>
          </div>
          <figure className="shot"><Shot src="shots/midi.avif" width={2400} height={1520} alt="A Keys audio take above the MIDI clip made from it, open in the piano roll" /></figure>
        </div>
      </div>
    </section>
  );
}
