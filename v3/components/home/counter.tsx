// R10: each digit is a 0–9 column that rolls to its value when an ancestor gets .is-counted.
export function Counter({value}: {value: string}) {
  return <span className="counter"><span className="sr-only">{value}</span>
    {Array.from(value, (ch, i) => /\d/.test(ch)
      ? <span key={i} className="digit" aria-hidden="true"><span style={{"--d": ch, "--i": i} as React.CSSProperties}>{"0123456789".split("").map(n => <b key={n}>{n}</b>)}</span></span>
      : <span key={i} aria-hidden="true">{ch}</span>)}
  </span>;
}
