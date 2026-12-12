import Link from "next/link";

export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav aria-label="Breadcrumb" className="g-crumbs">
      <ol>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/guides">Guides</Link></li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
