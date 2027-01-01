import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { pageMetadata } from "@/lib/seo";
import { ProductPage } from "../_components/product-page";
import { getProduct, productSlugs } from "../_content";

/** Every product page is built as static HTML; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const data = getProduct(slug);
  if (!data) return {};
  return pageMetadata({ title: data.seo.title, description: data.seo.description, path: `/product/${slug}` });
}

export default async function Page({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const data = getProduct(slug);
  if (!data) notFound();
  return <ProductPage data={data} href={`/product/${slug}`} />;
}
