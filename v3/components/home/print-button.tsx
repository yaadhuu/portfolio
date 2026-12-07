"use client";
export function PrintButton() {
  return <button type="button" className="pg-print" onClick={() => window.print()}>Print</button>;
}
