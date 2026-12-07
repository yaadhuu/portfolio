import type {Metadata} from "next";
import "@/components/proof/design.css";
import "./lab.css";
import {LabShell} from "@/components/lab/shell";
export const metadata: Metadata = {title:"Motion lab · Yadhu Krishna",description:"Fourteen motion studies for RESOLVE.",robots:{index:false,follow:false}};
export default function LabLayout({children}:{children:React.ReactNode}) {return <LabShell>{children}</LabShell>;}

