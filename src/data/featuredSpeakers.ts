import type { ImageMetadata } from "astro";
import bryanCantrill from "@/assets/images/featured-speakers/bryan-cantrill.jpeg";

export interface FeaturedSpeaker {
  /** Only speakers with `true` are shown; leave it `false` until they are announced */
  published?: boolean;
  name: string;
  /** Imported from src/assets/images/featured-speakers/, cropped to 4:5 from the top edge */
  portrait?: ImageMetadata;
  jobTitle: string;
  organization: string;
  /** Opens in a new tab from the speaker's name */
  url?: string;
  /** LinkedIn profile URL */
  linkedin?: string;
  /** Recording of a talk the speaker gave at an earlier OSFC */
  previousTalk?: string;
  /** Not shown yet; kept for a future speaker detail view */
  bio?: string;
}

/**
 * Featured speakers on the homepage, in display order. The section is hidden
 * while none of them is published. See docs/featured-speakers.md.
 */
export const featuredSpeakers: FeaturedSpeaker[] = [
  {
    published: true,
    name: "Bryan Cantrill",
    portrait: bryanCantrill,
    jobTitle: "Co-founder & CTO",
    organization: "Oxide Computer Company",
    linkedin: "https://www.linkedin.com/in/bryan-cantrill-b6a1/",
    previousTalk: "https://www.youtube.com/watch?v=nc2wpNt6by4",
  },
];

const placeholderSpeaker: FeaturedSpeaker = {
  name: "Speaker Name",
  jobTitle: "Job Title",
  organization: "Organization",
};

/**
 * The speakers to render. While none is published, the dev server shows one
 * neutral placeholder card for design review; production builds never do.
 */
export const getFeaturedSpeakers = (): FeaturedSpeaker[] => {
  const published = featuredSpeakers.filter((speaker) => speaker.published);
  return published.length > 0 || !import.meta.env.DEV
    ? published
    : [placeholderSpeaker];
};
