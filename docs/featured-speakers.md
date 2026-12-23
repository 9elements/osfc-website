# Featured speakers on the homepage

The homepage shows featured speakers between "About OSFC" and "Organized by". The list lives in one file: `src/data/featuredSpeakers.ts`. Only speakers with `published: true` are shown.

While no speaker is published, the section is hidden on the published site. The dev server (`npm run dev`) shows one grey placeholder card instead, so the layout can be reviewed. Production builds never show it.

## Add a speaker

1. Save the portrait in `src/assets/images/featured-speakers/`, e.g. `jane-doe.jpg`. Portraits are cropped to 4:5 (portrait format) from the top edge, so use a photo at least 800 × 1000 pixels with the face horizontally centered and a little space above the head. Only use photos the speaker has agreed to.
2. Open `src/data/featuredSpeakers.ts`, import the portrait at the top and add an entry to `featuredSpeakers`:

   ```ts
   import janeDoe from "@/assets/images/featured-speakers/jane-doe.jpg";

   export const featuredSpeakers: FeaturedSpeaker[] = [
     {
       published: false, // true once the speaker is announced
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

3. Run `npm run dev` and check `http://localhost:4321/`. The speaker appears once the entry has `published: true`; until then you see the placeholder card. To preview the card before the announcement, set `published: true` locally and change it back before committing.

## Show or hide a speaker

Once the speaker is publicly announced, change this line in their entry in `src/data/featuredSpeakers.ts`, then commit and deploy:

```diff
- published: false,
+ published: true,
```

The section appears on the homepage with the first published speaker. An entry without `published` counts as unpublished.

To hide a speaker again, change it back to `published: false`, commit and deploy. The entry and portrait stay in the project. If no other speaker is published, the whole section disappears from the published site.

**Unpublished speakers are only hidden on the website, not in the repository.** Their name, links and portrait are left out of the build (`src/utils/build-scripts/remove-unpublished-portraits.ts` removes the image file), but the GitHub repository is public. Anything pushed there, on any branch, can be read by everyone. If a name must stay secret, push the entry and portrait only when the speaker is announced.

## Layout

Speakers appear in the order of the list. Cards keep the same size: up to three per row on wide screens, two on tablets, one on phones. Each row is centered.
