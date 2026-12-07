import type { Metadata } from "next";
import Lab from "@/components/lab/Lab";

export const metadata: Metadata = { title: "Lab — Yadhu Krishna", description: "A crystal you can turn, heat and melt." };

export default function LabPage() {
  return (
    <main>
      <Lab />
    </main>
  );
}
