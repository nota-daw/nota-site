import { useState } from "react";
import { Seg } from "../components/Seg";
import { Shot } from "../components/Shot";
import { EXT, LINKS } from "../lib/links";

// The Generate audio panel as it is with a model installed, before anything is generated.
const KINDS = [
  { label: "Loop", text: "Pick from 107 genres, or describe the drums in your own words." },
  { label: "Melody", text: "Choose an instrument, its character and how it plays. The notes are checked against the project's key." },
  { label: "Vocal", text: "Write the lyrics and choose the voice. Keep the voice alone, or the backing music with it." },
];

function Generate() {
  const [i, setI] = useState(0);
  const { label, text } = KINDS[i];
  return (
    <div className="feat" id="generate">
      <div className="txt">
        <h2>Describe a part, and Nota makes it</h2>
        <p>Ask for a drum loop, a melody or a sung vocal. An AI model makes up to four variations, and Nota cuts them to whole bars and fits them to your tempo.</p>
        <Seg label="What to generate" items={KINDS.map((k) => k.label)} value={i} onPick={setI} />
        <p>{text}</p>
        <p>The first variation lands on a track. Listen to the others in time with the song, then swap one in or drag it anywhere.</p>
        <p className="dim">The model is an optional download of about 6 GB: V1 Flash by <a href={LINKS.aceMusic} {...EXT}>ACE Music</a>, on its own terms, needs 8 GB of graphics memory. ACE-Step 1.5, under the MIT license, needs 12 GB. Both run on your computer, on Apple silicon Macs and 64-bit Intel or AMD PCs, and your words and music stay there.</p>
      </div>
      <figure className="shot"><Shot src={`shots/generate-${label.toLowerCase()}.avif`} width={2400} height={1560} alt={`The Generate audio panel beside the arrangement, set to ${label}`} /></figure>
    </div>
  );
}

// The stems and midi frames show what the models really returned for the demo song, not a mock-up.
export function AudioTools() {
  return (
    <section id="features">
      <div className="wrap stack">
        <Generate />
        <div className="feat flip">
          <div className="txt">
            <h2>Split any song into four tracks</h2>
            <p>Right-click an audio clip and choose Separate stems. Drums, bass, vocals and the rest land on their own tracks, lined up with the original.</p>
            <p>The model is a one-time download. After that it runs on your computer, and no audio leaves it.</p>
          </div>
          <figure className="shot"><Shot src="shots/stems.avif" width={2400} height={1240} alt="Nota with an audio clip and its four stem tracks: Drums, Bass, Other and Vocals" /></figure>
        </div>
        <div className="feat">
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
