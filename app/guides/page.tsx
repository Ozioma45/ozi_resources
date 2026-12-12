import { LibraryPage } from "@/components/guides/LibraryPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${site.libraryName}: Practical Guides`,
  description: site.libraryDescription,
  path: "/guides",
});

export default function GuidesPage() {
  return <LibraryPage />;
}
