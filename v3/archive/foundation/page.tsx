import type { Metadata } from "next";
import { Impression } from "./proof/impression";
import { PressRoom } from "./proof/press-room";
import "@/components/proof/design.css";
import "./sheet.css";

export const metadata: Metadata = {
  title: "Proof sheet · Yadhu Krishna",
  description: "Two type studies in dither and full colour.",
  robots: {index: false, follow: false},
};

export default function Foundation() {
  return <PressRoom>
    <main className="press-design proof-sheet" id="top">
      <header className="sheet-mast"><span>Yadhu Krishna</span><a href="#reading">Small type <span aria-hidden="true">↓</span></a></header>
      <div className="sheet-title">
        <h1>Proof sheet</h1>
        <p>Compare the printed dot with the colour underneath.</p>
      </div>
      <Impression id="letterpress" title="The loose E" credit="Letterpress study · Illustration"
        caption="Look at the ink along the middle arm. In the plate, its worn edge survives as a handful of dots."
        alt="A single inked wooden E resting at an angle on paper." priority
        compact={{proof: "/studies/letterpress-small.webp", plate: "/studies/letterpress-small.plate.png"}}
        proof="/studies/letterpress.webp" plate="/studies/letterpress.plate.png" width={1200} height={800}/>
      <Impression id="reading" title="At reading size" credit="Type study · Source Sans 3"
        caption="Follow the line about a printed dot. The smaller the letters, the more the dither competes with their edges."
        alt="Type specimen reading: A printed dot has two states. A page of dots can describe the soft edge of a shadow."
        compact={{proof: "/studies/reading-small.webp", plate: "/studies/reading-small.plate.png"}}
        proof="/studies/reading.webp" plate="/studies/reading.plate.png" width={1200} height={660} initialColour/>
      <a className="sheet-return" href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </main>
  </PressRoom>;
}

