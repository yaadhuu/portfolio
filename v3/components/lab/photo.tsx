import Image from "next/image";
import type {LabAsset} from "@/lib/lab-media";
export function Photo({asset,alt="",priority=false}:{asset:LabAsset;alt?:string;priority?:boolean}) {
  return <><Image src={asset.src} alt={alt} fill sizes={asset.slot.includes("thumb-") ? "(max-width:680px) 145px, 320px" : "(max-width:680px) 100vw, 90vw"} priority={priority} draggable={false}/>
    {asset.missing ? <small className="media-stamp">STAND-IN · {asset.slot}</small> :
    asset.temporary && process.env.NODE_ENV === "development" ? <small className="media-stamp">TEMP</small> : null}</>;
}

