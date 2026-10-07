import type { Metadata } from "next";
import { ModulesPage } from "@/components/InnerPage";
export const metadata: Metadata = { title: "ERP Modules | OneERP", description: "Explore OneERP accounting, inventory, sales, purchasing, manufacturing, HR, project, helpdesk, e-commerce and reporting modules." };
export default function Modules() { return <ModulesPage />; }
