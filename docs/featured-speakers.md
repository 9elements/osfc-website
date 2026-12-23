# Featured speakers on the homepage

The homepage shows featured speakers between "About OSFC" and "Organized by". The list lives in one file: `src/data/featuredSpeakers.ts`. The first confirmed speaker for 2027 is Bryan Cantrill; use his entry as a reference.

While the list is empty, the section is hidden on the published site. The dev server (`npm run dev`) shows one grey placeholder card instead, so the layout can be reviewed. Production builds never show it.

## Add a speaker

1. Save the portrait in `src/assets/images/featured-speakers/`, e.g. `jane-doe.jpg`. Portraits are cropped to 4:5 (portrait format) from the top edge, so use a photo at least 800 × 1000 pixels with the face horizontally centered and a little space above the head. Only use photos the speaker has agreed to.
2. Open `src/data/featuredSpeakers.ts`, import the portrait at the top and add an entry to `featuredSpeakers`:

   ```ts
   import janeDoe from "@/assets/images/featured-speakers/jane-doe.jpg";

   export const featuredSpeakers: FeaturedSpeaker[] = [
     {
       name: "Jane Doe",
       portrait: janeDoe,
       jobTitle: "Firmware Engineer",
       organization: "Example Corp",
       url: "https://example.com/jane", // optional, links the name
       linkedin: "https://www.linkedin.com/in/…", // optional, LinkedIn link
       previousTalk: "https://www.youtube.com/watch?v=…", // optional, "Watch a previous OSFC talk"
       bio: "…", // optional, not shown yet
     },
   ];
   ```

3. Run `npm run dev` and check `http://localhost:4321/`. The placeholder card disappears as soon as the list has an entry.

Speakers appear in the order of the list. Cards keep the same size: up to three per row on wide screens, two on tablets, one on phones. Each row is centered.
