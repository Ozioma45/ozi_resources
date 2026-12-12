import { site } from "@/data/site";
import { publishedGuides } from "@/lib/guides";
import { SiteFooter } from "../SiteFooter";
import { SiteNav } from "../SiteNav";
import { ResourceCard } from "./ResourceCard";

export function LibraryPage() {
  const list = publishedGuides();
  return (
    <div id="top">
      <a href="#collection" className="skip">Skip to the guides</a>
      <SiteNav
        brand={site.libraryName}
        label="Guides"
        brandHref="/"
        cta={{ href: "#collection", long: "Browse guides", short: "Browse" }}
      />
      <main>
        <header className="g-lib-hero">
          <div className="wrap">
            <p className="eyebrow">Resource Library</p>
            <h1>Useful guides. Practical knowledge.</h1>
            <p className="lede">{site.libraryDescription}</p>
          </div>
        </header>
        <section id="collection" className="wrap g-collection" aria-labelledby="collection-heading">
          <div className="g-collection-head">
            <h2 id="collection-heading">All resources</h2>
            <p>{list.length} {list.length === 1 ? "guide" : "guides"}</p>
          </div>
          {list.length > 0 ? (
            <div className="g-grid">
              {list.map((g) => <ResourceCard key={g.id} guide={g} />)}
            </div>
          ) : (
            <p>No guides are published yet.</p>
          )}
        </section>
      </main>
      <SiteFooter title={site.libraryName} note="Practical guides to help you learn and work smarter." disclaimer="" />
    </div>
  );
}
