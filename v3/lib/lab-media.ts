import {statSync} from "node:fs";
import path from "node:path";

export type LabAsset = {src:string; slot:string; temporary:boolean; missing:boolean};
export function mediaSlot(slot:string):LabAsset {
  const root = path.join(process.cwd(),"public/media");
  for(const prefix of ["","_temp/"]){
    const relative=prefix+slot;
    const stat=statSync(path.join(root,relative),{throwIfNoEntry:false});
    if(stat?.isFile())return {slot,src:"/media/"+relative+"?v="+Math.floor(stat.mtimeMs).toString(36),temporary:!!prefix,missing:false};
  }
  return {slot,src:"/studies/stand-in.svg",temporary:false,missing:true};
}

