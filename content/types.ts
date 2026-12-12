import type { ReactNode } from "react";

export type GuideSection = {
  /** Used for the link, e.g. #seo-vs-aeo */
  id: string;
  title: string;
  /** Shorter label for the table of contents. */
  nav: string;
  body: ReactNode;
};

export type GuideContent = {
  /** One or two sentences under the title. */
  standfirst: string;
  /** Opening block before section 1, e.g. a summary. */
  intro?: ReactNode;
  sections: GuideSection[];
  /** Links shown under "Sources" at the end. */
  sources?: { label: string; url: string }[];
  /** e.g. "30 November 2026" */
  lastChecked?: string;
};
