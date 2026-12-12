import Link from "next/link";
import type { Guide } from "@/data/guides";
import { guideHref } from "@/lib/guides";

function Cover({ guide }: { guide: Guide }) {
  const cover = guide.cover;
  if (cover && "image" in cover) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="g-cover" src={cover.image} alt={cover.alt} loading="lazy" />;
  }
  return (
    <div className="g-cover g-cover-text" aria-hidden="true">
      {(cover?.lines ?? [guide.shortTitle]).map((line) => <span key={line}>{line}</span>)}
    </div>
  );
}

export function ResourceCard({ guide, headingLevel: Heading = "h3" }: { guide: Guide; headingLevel?: "h2" | "h3" }) {
  return (
    <article className="g-card">
      <Cover guide={guide} />
      <div className="g-card-body">
        <p className="g-card-category">{guide.category}</p>
        <Heading>{guide.title}</Heading>
        <p className="g-card-text">{guide.description}</p>
        <div className="g-card-foot">
          <span className="g-type">{guide.type}</span>
          {/* The ::after on this link makes the whole card clickable. */}
          <Link href={guideHref(guide)} className="g-read">
            Read guide<span className="sr-only">: {guide.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
