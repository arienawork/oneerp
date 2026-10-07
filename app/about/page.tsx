import type { Metadata } from "next";
import { AboutPage } from "@/components/InnerPage";
export const metadata: Metadata = { title: "About OneERP | Integrated ERP Software", description: "Learn how OneERP helps organisations connect business information and implement practical ERP workflows." };
export default function About() { return <AboutPage />; }
