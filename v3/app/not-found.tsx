import Link from "next/link";
import {HomeShell} from "@/components/home/shell";
import "@/components/proof/design.css";
import "./home.css";
import "./pages.css";

// "This page lost its E." The E tips and falls, as in the opening (CSS only; still under reduced motion).
export default function NotFound() {
  return <HomeShell scene="page" chapterList={["404"]}>
    <article className="pg nf" aria-labelledby="nf-title" data-chapter="0">
      <p className="nf-word" aria-hidden="true">Y<span className="nf-e">E</span>ADHU</p>
      <h1 id="nf-title">This page lost its E.</h1>
      <p><small>404 · page not found</small></p>
      <p className="pg-links"><Link href="/">Back to the home page →</Link></p>
    </article>
  </HomeShell>;
}
