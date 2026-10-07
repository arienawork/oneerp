import type { Metadata } from "next";
import { ContactPage } from "@/components/InnerPage";
export const metadata: Metadata = { title: "Contact OneERP | ERP Enquiries", description: "Contact OneERP to discuss your business processes, ERP requirements and implementation needs." };
export default function Contact() { return <ContactPage />; }
