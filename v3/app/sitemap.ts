import type {MetadataRoute} from "next";
import {siteUrl} from "@/lib/site";
import {projects} from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/resume", ...projects.map(p => `/work/${p.slug}`)].map(path => ({url: siteUrl + path}));
}
