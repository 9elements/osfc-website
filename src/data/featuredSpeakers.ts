import type { ImageMetadata } from "astro";
import bryanCantrill from "@/assets/images/featured-speakers/bryan-cantrill.jpeg";

export interface FeaturedSpeaker {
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
 * while this list is empty. See docs/featured-speakers.md.
 */
export const featuredSpeakers: FeaturedSpeaker[] = [
  {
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
 * The speakers to render. While the list is empty, the dev server shows one
 * neutral placeholder card for design review; production builds never do.
 */
export const getFeaturedSpeakers = (): FeaturedSpeaker[] =>
  featuredSpeakers.length > 0 || !import.meta.env.DEV
    ? featuredSpeakers
    : [placeholderSpeaker];
