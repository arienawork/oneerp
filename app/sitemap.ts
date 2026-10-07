import type { MetadataRoute } from "next";
import { solutionRecords } from "@/lib/siteData";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://oneerp.com.my"; return ["", "/solutions", "/modules", "/about", "/contact", ...solutionRecords.map((solution) => solution.path)].map((path) => ({ url: `${base}${path}`, lastModified: new Date("2026-10-05"), changeFrequency: "monthly", priority: path === "" ? 1 : 0.8 })); }
