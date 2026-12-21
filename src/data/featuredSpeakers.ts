import type { ImageMetadata } from "astro";

export interface FeaturedSpeaker {
  name: string;
  /** Imported from src/assets/images/featured-speakers/, shown at 4:5 */
  portrait?: ImageMetadata;
  jobTitle: string;
  organization: string;
  /** Opens in a new tab from the speaker's name */
  url?: string;
  /** Not shown yet; kept for a future speaker detail view */
  bio?: string;
}

/**
 * Featured speakers on the homepage, in display order. The section is hidden
 * while this list is empty. See docs/featured-speakers.md.
 */
export const featuredSpeakers: FeaturedSpeaker[] = [];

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
