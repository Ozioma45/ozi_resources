import Link from "next/link";
import { SiteNav } from "../SiteNav";
import { SiteFooter } from "../SiteFooter";
import { BackToTop } from "../BackToTop";
import { ResourceCard } from "../guides/ResourceCard";
import { publishedGuides } from "@/lib/guides";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

function Handle({ className }: { className?: string }) {
  const { url, label } = profile.social;
  return url ? (
    <a href={url} target="_blank" rel="noreferrer" className={className}>{label}</a>
  ) : (
    <span className={className}>{label}</span>
  );
}

export function HomePage() {
  const guides = publishedGuides().slice(0, 6);
  return (
    <>
      <SiteNav
        cta={{ href: "/guides", long: "Browse guides", short: "Guides" }}
        extra={{ href: "#about", text: "About" }}
      />
      <main id="top">
        <section className="home-hero">
          <div className="wrap">
            <p className="eyebrow">Guides by {profile.name}</p>
            <h1>
              Practical guides for people who want to <em>work smarter</em> with technology.
            </h1>
            <p className="lede">{site.libraryDescription}</p>
            <div className="home-actions">
              <Link href="/guides" className="btn btn-solid">Browse all guides</Link>
              <a href="#about" className="btn btn-ghost">Meet {profile.name.split(" ")[0]}</a>
            </div>
          </div>
        </section>

        <section id="about" className="home-about">
          <div className="wrap home-about-grid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="home-photo" src={profile.photo.src} alt={profile.photo.alt} width={profile.photo.width} height={profile.photo.height} />
            <div>
              <p className="eyebrow">About</p>
              <h2>Hi, I&apos;m {profile.name}.</h2>
              <p>
                I&apos;m a self-taught full-stack developer. I build modern, functional web solutions from front to back,
                and I love what I do.
              </p>
              <p>
                I share guides here that go with my short videos, so you can go from watching to doing.
                Each one is written in plain English and kept practical.
              </p>
              <ul className="home-tags" aria-label="Skills">
                {profile.skills.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <p className="home-about-links">
                <a href={profile.portfolioUrl} target="_blank" rel="noreferrer">See my portfolio</a>
                <Handle className="home-handle" />
              </p>
            </div>
          </div>
        </section>

        <section className="home-band" aria-label="Topics covered">
          <div className="wrap">
            <ul>{profile.topics.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        <section id="guides" className="home-guides">
          <div className="wrap">
            <div className="g-collection-head">
              <h2>Recent guides</h2>
              <Link href="/guides" className="home-viewall">View all guides</Link>
            </div>
            <div className="g-grid">
              {guides.map((g) => <ResourceCard key={g.slug} guide={g} />)}
            </div>
          </div>
        </section>

        <section className="home-cta">
          <div className="wrap home-cta-grid">
            <div className="home-card home-card-dark">
              <h2>Follow {profile.social.label}</h2>
              <p>New videos and the guides that go with them. Follow along so you don&apos;t miss the next one.</p>
              {profile.social.url ? (
                <a href={profile.social.url} target="_blank" rel="noreferrer" className="btn btn-accent">Follow {profile.social.label}</a>
              ) : (
                <p className="home-card-handle">{profile.social.label}</p>
              )}
            </div>
            <div className="home-card">
              <h2>Have a project in mind?</h2>
              <p>I&apos;m available for freelance web projects. Take a look at my work or send me a message.</p>
              <div className="home-actions">
                <a href={profile.portfolioUrl} target="_blank" rel="noreferrer" className="btn btn-solid">View portfolio</a>
                <a href={`mailto:${profile.email}`} className="btn btn-ghost">Email me</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <BackToTop />
    </>
  );
}
