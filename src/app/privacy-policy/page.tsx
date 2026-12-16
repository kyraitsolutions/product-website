import type { Metadata } from "next";

import { LegalDocument } from "@/components/sections/legal-document";
import { data } from "./data";

export const metadata: Metadata = {
  title: data.title,
  description: data.description,
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <LegalDocument data={data} />;
}
