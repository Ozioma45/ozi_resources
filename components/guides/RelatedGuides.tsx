import Link from "next/link";
import { relatedGuides } from "@/lib/guides";
import { ResourceCard } from "./ResourceCard";

/** Recommendations come from the registry. Nothing is hardcoded per page. */
export function RelatedGuides({ id }: { id: string }) {
  const related = relatedGuides(id);
  return (
    <aside className="g-related" aria-labelledby="related-heading">
      <div className="wrap">
        <div className="g-related-head">
          <h2 id="related-heading">Explore other guides</h2>
          <Link href="/guides">View all guides</Link>
        </div>
        {related.length > 0 && (
          <div className="g-grid">
            {related.map((g) => <ResourceCard key={g.id} guide={g} />)}
          </div>
        )}
      </div>
    </aside>
  );
}
