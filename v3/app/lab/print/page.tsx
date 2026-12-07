import {MoveSheet} from "@/components/lab/move-sheet";
import Link from "next/link";
import {mediaSlot} from "@/lib/lab-media";
import {Photo} from "@/components/lab/photo";
export default function Print(){return <MoveSheet className="print-detail"><div data-lift-image className="lab-frame is-diagram"><Photo asset={mediaSlot("trueflood/shot-01.png")} alt="TrueFlood system diagram: ESP32, MQTT, Flask and SQLite, rules, alerts" priority/></div><div className="print-info"><div><small>R14 / PAGE LIFT</small><h1 data-rise>TrueFlood.</h1></div><Link href="/lab#r14" data-lift-link>Back to the lab ↙</Link></div></MoveSheet>;}

