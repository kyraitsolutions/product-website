import type { Metadata } from "next";

import { ProductPage } from "../_components/product-page";
import { data } from "./data";

export const metadata: Metadata = {
  title: data.seo.title,
  description: data.seo.description,
  alternates: { canonical: "/product/whatsapp-marketing" },
};

export default function Page() {
  return <ProductPage data={data} href="/product/whatsapp-marketing" />;
}
