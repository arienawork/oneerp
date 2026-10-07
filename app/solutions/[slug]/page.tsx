import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionPage } from "@/components/InnerPage";
import { solutionBySlug, solutionRecords } from "@/lib/siteData";

export function generateStaticParams() { return solutionRecords.map((solution) => ({ slug: solution.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const solution = solutionBySlug(slug); return solution ? { title: `${solution.title} | OneERP`, description: solution.description } : { title: "Solution not found | OneERP" }; }
export default async function IndustrySolutionPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const solution = solutionBySlug(slug); if (!solution) notFound(); return <SolutionPage solution={solution} />; }
