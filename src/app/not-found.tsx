import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { NotFoundContent } from "@/components/sections/not-found-content";

/**
 * For addresses that match no page. This sits outside (site), so it brings its own header and
 * footer. A page inside (site) that calls notFound() uses (site)/not-found.tsx instead.
 */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <NotFoundContent />
      </main>
      <SiteFooter />
    </>
  );
}
