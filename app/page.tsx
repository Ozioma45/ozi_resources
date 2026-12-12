import { HomePage } from "@/components/home/HomePage";
import { site } from "@/data/site";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${site.libraryName} | Guides by ${profile.name}`,
  description: site.libraryDescription,
  path: "/",
  image: "/og/home.png",
});

export default function Home() {
  return <HomePage />;
}
