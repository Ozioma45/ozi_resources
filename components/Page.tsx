import { site } from "@/data/site";
import { BackToTop } from "./BackToTop";
import { CommandLibrary } from "./CommandLibrary";
import { RelatedGuides } from "./guides/RelatedGuides";
import { Hero } from "./Hero";
import { SiteFooter } from "./SiteFooter";
import { SiteNav } from "./SiteNav";

export function Page() {
  return (
    <div id="top">
      <a href="#library" className="skip">Skip to the command library</a>
      <SiteNav label="Command Guide" cta={{ href: "#library", long: "Browse commands", short: "Commands" }} extra={{ href: "/guides", text: "All guides" }} />
      <main>
        <Hero />
        <div id="library" className="wrap library">
          <div className="intro">
            <h2>The Command Library</h2>
            <p>The commands worth knowing, what they do, and when to use them.</p>
          </div>
          <CommandLibrary />
          <p className="checked">
            Checked against the official Claude Code documentation on {site.lastChecked}. Commands can
            vary by version, plan, and platform. Type / in your session to see what you have, and run{" "}
            <code>claude --version</code> in your terminal to check your version.
          </p>
        </div>
        <RelatedGuides id="claude-code-commands" />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
