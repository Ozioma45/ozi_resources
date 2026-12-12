import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { site } from "@/data/site";

export default function NotFound() {
  return (
    <>
      <SiteNav brand={site.libraryName} label="Guides" brandHref="/" cta={{ href: "/guides", long: "All guides", short: "All guides" }} />
      <main className="wrap g-missing">
        <h1>That page isn’t here.</h1>
        <p>The link may be mistyped, or the guide may have moved.</p>
        <p><Link href="/guides">Browse all guides</Link></p>
      </main>
    </>
  );
}
