import { Page } from "@/components/Page";
import { getGuide } from "@/lib/guides";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const guide = getGuide("claude-code-commands")!;

export const metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/guides/claude-code-commands",
  image: guide.ogImage,
});

export default function CommandLibraryPage() {
  return <Page />;
}
