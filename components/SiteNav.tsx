import Link from "next/link";
import { site } from "@/data/site";

type Props = {
  brand?: string;
  label?: string;
  brandHref?: string;
  cta?: { href: string; long: string; short: string };
  /** A secondary text link, hidden on phones. */
  extra?: { href: string; text: string };
};

export function SiteNav({
  brand = site.libraryName,
  label,
  brandHref = "/",
  cta = { href: "/guides", long: "Browse guides", short: "Guides" },
  extra,
}: Props) {
  // Same-page jumps stay plain links, so the browser fires its normal hash events.
  const Brand = brandHref.startsWith("#") ? "a" : Link;
  const Cta = cta.href.startsWith("#") ? "a" : Link;
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <div className="brand-group">
          <Brand id="brand" href={brandHref} className="brand">
            <span className="mark" aria-hidden="true">O<i /></span>
            <span className="brand-name">{brand}</span>
          </Brand>
          {label && <span className="nav-label">{label}</span>}
        </div>
        <div className="nav-actions">
          {extra && <Link href={extra.href} className="nav-link">{extra.text}</Link>}
          <Cta href={cta.href} className="nav-cta">
            <span className="max-sm:hidden">{cta.long}</span>
            <span className="sm:hidden">{cta.short}</span>
          </Cta>
        </div>
      </div>
    </header>
  );
}
