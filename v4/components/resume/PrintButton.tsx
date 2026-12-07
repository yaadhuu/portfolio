"use client";

// Saves the page as a PDF through the browser's print dialog.
export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="inline-flex min-h-11 items-center bg-ink px-5 text-[12px] uppercase tracking-[0.08em] text-paper hover:bg-accent print:hidden">
      Save as PDF
    </button>
  );
}
