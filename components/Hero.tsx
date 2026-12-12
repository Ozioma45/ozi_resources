import { commands } from "@/data/commands";
import { site } from "@/data/site";
import { Breadcrumbs } from "./guides/Breadcrumbs";

export function Hero() {
  const featured = commands.filter((c) => c.featured);
  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div>
          <Breadcrumbs current="Claude Code Commands" />
          <p className="eyebrow">Developer Resource / 01</p>
          <h1>Get more out of Claude&nbsp;Code.</h1>
          <p className="lede">{site.description}</p>
          <ul className="meta">
            <li>{commands.length} commands</li>
            <li>Practical examples</li>
            <li>Beginner-friendly</li>
          </ul>
        </div>

        {/* Modelled on the menu that opens when you type "/" in Claude Code. */}
        <nav className="prompt" aria-label="Commands from the video">
          <div className="prompt-input" aria-hidden="true"><span>&gt;</span> /<i /></div>
          <ul>
            {featured.map((c) => (
              <li key={c.slug}>
                <a href={`#cmd-${c.slug}`}>
                  <code>{c.name}</code>
                  <span>{c.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <p>In Claude Code, type / to see your available commands.</p>
        </nav>
      </div>
    </div>
  );
}
