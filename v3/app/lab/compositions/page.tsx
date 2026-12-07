import {mediaSlot} from "@/lib/lab-media";
import {Photo} from "@/components/lab/photo";
import "./stills.css";

const LINE = "Computer Science student building machine-learning systems.";
const FACTS = "B.Tech CSE · VIT-AP · 2023–2027 · Kerala, IN";
const WORK = ["Bliss", "TrueFlood", "FedSentry", "StudyMind AI", "Lyra", "Dithering Web"];

const options = [
  ["A", "Overprint", "KRISHNA in signal blue runs over the portrait. The line sits straight under the name, the largest text after it."],
  ["B", "Outer margin", "Ink ground. The portrait is a full-height right page; name, line and work index hold the left."],
  ["C", "Index", "The name on one line, then the line at reading size beside a wide crop. The project index sits on the first screen."],
] as const;

export default function Compositions() {
  const image = mediaSlot("me/portrait.jpg");
  const nav = <div className="still-nav"><b>Yadhu Krishna</b><span>Work · About · Resume · Contact</span></div>;
  const lede = <div className="still-lede"><p>{LINE}</p><small>{FACTS}</small></div>;
  const index = <small className="still-index">03 / Work · {WORK.join(" · ")}</small>;
  const photo = <div className="still-photo"><Photo asset={image} alt="Portrait slot, temporary stand-in"/></div>;
  const boards = {
    A: <>{nav}<div className="still-art"><strong className="n1">YADHU</strong>{photo}<strong className="n2">KRISHNA</strong><small className="still-chapter">01 / Intro</small></div>
      <div className="still-foot">{lede}<div className="still-side">{index}<span className="still-tag">Engineering is art.</span></div></div></>,
    B: <>{photo}{nav}<div className="still-art"><strong className="n1">YADHU</strong><strong className="n2">KRISHNA</strong></div>
      <div className="still-foot">{lede}{index}<span className="still-tag">Engineering is art.</span></div></>,
    C: <>{nav}<strong className="n1">YADHU KRISHNA</strong><div className="still-art">{lede}{photo}</div>
      <div className="still-foot">{index}<span className="still-tag">Engineering is art.</span></div></>,
  };
  return <main className="composition-list"><h1>Hero stills</h1>
    {options.map(([letter, name, note]) => <section key={letter} id={"option-" + letter}>
      <header><h2>{letter} / {name}</h2><p>{note}</p></header>
      <div className={"still still-" + letter}>{boards[letter]}</div>
    </section>)}
  </main>;
}
