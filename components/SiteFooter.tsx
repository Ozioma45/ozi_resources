import { site } from "@/data/site";

export function SiteFooter({
  title = site.libraryName,
  note = site.libraryDescription,
  disclaimer = "Independent resource. Not affiliated with or endorsed by Anthropic or any tool mentioned.",
}: { title?: string; note?: string; disclaimer?: string }) {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <p className="footer-title">{title}</p>
          <p>{note}</p>
        </div>
        <div className="footer-by">
          <p>Created by {site.creator}</p>
          {site.social.url ? (
            <a href={site.social.url} target="_blank" rel="noreferrer">{site.social.label}</a>
          ) : (
            <p>{site.social.label}</p>
          )}
        </div>
        {disclaimer && <p className="disclaimer">{disclaimer}</p>}
      </div>
    </footer>
  );
}
