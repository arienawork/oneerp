import type { Metadata } from "next";
import { SolutionsOverview } from "@/components/InnerPage";

export const metadata: Metadata = { title: "ERP Solutions by Industry | OneERP", description: "Explore OneERP solutions for manufacturing, distribution, retail, agriculture, education, healthcare and nonprofit teams." };
export default function SolutionsPage() { return <SolutionsOverview />; }
