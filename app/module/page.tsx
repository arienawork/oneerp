import type { Metadata } from "next";
import { ModulesPage } from "@/components/InnerPage";

export const metadata: Metadata = { title: "ERP Modules | OneERP", description: "Explore OneERP business modules." };
export default function Module() { return <ModulesPage />; }
