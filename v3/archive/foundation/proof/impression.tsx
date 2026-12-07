"use client";

import Image from "next/image";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { usePress } from "./press-room";
import styles from "./impression.module.css";

const subscribe = () => () => {};
const client = () => true;
const server = () => false;

type Props = {
  title: string; caption: string; alt: string; credit: string; proof: string; plate: string;
  width: number; height: number; id: string; initialColour?: boolean; priority?: boolean;
  compact?: {proof: string; plate: string};
};

export function Impression({title, caption, alt, credit, proof, plate, width, height, id, initialColour = false, priority = false, compact}: Props) {
  const press = usePress();
  const frame = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [colour, setColour] = useState(initialColour);
  const hydrated = useSyncExternalStore(subscribe, client, server);
  const description = useId();
  function toggle() {
    if (frame.current && image.current && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      press?.current?.reveal(frame.current, image.current, Number(colour), Number(!colour));
    }
    setColour(!colour);
  }
  return <figure id={id} className={styles.figure}>
    <div ref={frame} id={description} className={styles.frame} data-colour={colour} style={{aspectRatio: width + " / " + height}}>
      <picture>
        {compact && <source media="(max-width: 680px)" srcSet={compact.proof}/>}
        <Image ref={image} src={proof} alt={alt} width={width} height={height} unoptimized loading={priority ? "eager" : "lazy"}/>
      </picture>
      <picture className={styles.plate}>
        {compact && <source media="(max-width: 680px)" srcSet={compact.plate}/>}
        <Image src={plate} alt="" width={width} height={height} unoptimized loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"}/>
      </picture>
    </div>
    <figcaption className={styles.caption}>
      <span className={styles.credit}>{credit}</span>
      <h2>{title}</h2>
      <p>{caption}</p>
      <button type="button" aria-controls={description} hidden={!hydrated} onClick={toggle}>
        <span aria-hidden="true" className={styles.swatch} data-colour={!colour}/>
        {colour ? "Show dither" : "Show colour"}
      </button>
      <span role="status" className="sr-only">{hydrated && title + (colour ? ", full-colour proof." : ", dithered plate.")}</span>
    </figcaption>
  </figure>;
}

