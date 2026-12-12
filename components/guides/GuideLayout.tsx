import Link from "next/link";
import type { GuideContent } from "@/content/types";
import type { Guide } from "@/data/guides";
import { site } from "@/data/site";
import { formatDate } from "@/lib/guides";
import { BackToTop } from "../BackToTop";
import { SiteFooter } from "../SiteFooter";
import { SiteNav } from "../SiteNav";
import { Breadcrumbs } from "./Breadcrumbs";
import { RelatedGuides } from "./RelatedGuides";
import { TableOfContents } from "./TableOfContents";

/** The reusable page for every content-file guide. */
export function GuideLayout({ guide, content }: { guide: Guide; content: GuideContent }) {
  const { sections } = content;
  return (
    <div id="top">
      <a href="#article" className="skip">Skip to the guide</a>
      <SiteNav
        brand={site.libraryName}
        label={guide.type}
        brandHref="/"
        cta={{ href: "/guides", long: "All guides", short: "All guides" }}
      />
      <main>
        <header className="g-hero">
          <div className="wrap">
            <Breadcrumbs current={guide.shortTitle} />
            <h1>{guide.title}</h1>
            <p className="g-standfirst">{content.standfirst}</p>
            <ul className="meta">
              <li>{guide.type}</li>
              <li>{guide.category}</li>
              <li>Published <time dateTime={guide.datePublished}>{formatDate(guide.datePublished)}</time></li>
            </ul>
          </div>
        </header>

        <div className="wrap g-body">
          {sections.length > 3 && <TableOfContents items={sections.map(({ id, nav }) => ({ id, nav }))} />}
          <article id="article" className="g-article">
            {content.intro}
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-heading`} className="g-section">
                <p className="g-step">Section {i + 1} of {sections.length}</p>
                <h2 id={`${s.id}-heading`}>{s.title}</h2>
                {s.body}
              </section>
            ))}
            {content.sources && (
              <details className="g-sources">
                <summary>Sources{content.lastChecked ? ` (checked ${content.lastChecked})` : ""}</summary>
                <ul>
                  {content.sources.map((s) => (
                    <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label}</a></li>
                  ))}
                </ul>
              </details>
            )}
            <p className="g-back"><Link href="/guides">Back to all guides</Link></p>
          </article>
        </div>
        <RelatedGuides id={guide.id} />
      </main>
      <SiteFooter title={site.libraryName} note="Practical guides to help you learn and work smarter." disclaimer="" />
      <BackToTop />
    </div>
  );
}
