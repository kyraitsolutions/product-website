import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

import { ProductPage } from "../_components/product-page";
import { data } from "./data";

export const metadata: Metadata = pageMetadata({ title: data.seo.title, description: data.seo.description, path: "/product/careers-hiring" });

export default function Page() {
  return <ProductPage data={data} href="/product/careers-hiring" />;
}
