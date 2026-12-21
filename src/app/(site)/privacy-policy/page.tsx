import type { Metadata } from "next";

import { LegalDocument } from "@/components/sections/legal-document";
import { pageMetadata } from "@/lib/seo";
import { data } from "./data";

export const metadata: Metadata = pageMetadata({ title: data.title, description: data.description, path: "/privacy-policy" });

export default function Page() {
  return <LegalDocument data={data} />;
}
