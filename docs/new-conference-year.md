# Adding a new conference year and archiving the old one

This guide is for anyone who needs to update osfc.io for a new conference, no frontend experience needed. **Most of it happens in one file:** `src/utils/pretalx/years.js` (the aftermovie has its own list, see Part 2). Navigation, talk pages, the archive and the homepage's year and buttons update themselves from it. The homepage artwork and texts are year-specific and are changed by hand, see Part 3.

The examples use **2027** as the new year. Replace it with the year you're setting up.

## The two settings that matter

Both live in `src/utils/pretalx/years.js`.

| Setting                | What it does                                                                                                                                                                                                                                                                                                                                                             |
| :--------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `currentYear` (bottom) | Every year **below** it counts as archived. It is also the year in the homepage headings ("About OSFC 2027") and the sponsorship text, and decides which sponsors the homepage shows. If the newest year in the list is below `currentYear`, the navigation and the homepage button link to its archive. If it equals `currentYear`, they point to its schedule instead. |
| `live` (on each year)  | `true`: every build downloads the year fresh from Pretalx. `false`: the build uses the saved copy in `src/data/pretalx/<year>.json`.                                                                                                                                                                                                                                     |

## What you need

- Node.js 22.22 or newer, then `npm install` once in the project folder.
- A `.env` file in the project folder with the Pretalx API token (ask the team, never commit it):
  ```sh
  TALKS_OSFC_TOKEN=...
  ```
- The **published** schedule of the new year in Pretalx. Before Pretalx publishes it, the download fails. Add the year only after that.

---

## Part 1: Announce the new conference

Do this once the schedule of the new year is published in Pretalx.

### 1. Add the year

Open `src/utils/pretalx/years.js`. Copy the last entry in the `years` list, paste it below, and change these fields:

| Field            | Example                                                           | Where to find it                                      |
| :--------------- | :---------------------------------------------------------------- | :---------------------------------------------------- |
| `year`           | `2027`                                                            |                                                       |
| `live`           | `true`                                                            | Keeps the site in sync while the program changes.     |
| `event`          | `"osfc-2027"`                                                     | The part after `talks.osfc.io/` in the Pretalx URL.   |
| `scheduleExport` | `"https://talks.osfc.io/osfc-2027/schedule/export/schedule.json"` | Same slug as `event`.                                 |
| `venue.name`     | `"Venue name"`                                                    |                                                       |
| `venue.address`  | street, postal code, city, country                                | `addressCountry` is the two-letter code, e.g. `"DE"`. |
| `venue.mapsUrl`  | `"https://maps.app.goo.gl/…"`                                     | Google Maps → Share → Copy link.                      |
| `venue.mapImage` | `"netherlands.png"`                                               | Not shown anymore; keep the copied value.             |

Leave all other fields exactly as copied.

Then set the old year to `live: false` (it's finished), and check that `currentYear` at the bottom of the file is the new year:

```js
export const currentYear = 2027;
```

The venue is used for the schema.org event data of the schedule and archive pages. The homepage doesn't read it: its About text and Oscar artwork are set by hand (Part 3).

### 2. Check it locally

```sh
npm run dev
```

Open `http://localhost:4321/`. The navigation now says "Schedule 2027", and the button in the homepage's "Our Mission" card says "See the 2027 schedule".

If the start fails:

| Message                        | Cause and fix                                                                 |
| :----------------------------- | :---------------------------------------------------------------------------- |
| `Missing TALKS_OSFC_TOKEN`     | The token isn't in `.env`.                                                    |
| `404 … schedule.json`          | The schedule isn't published in Pretalx yet, or `event` is misspelled.        |
| `two talks share the URL slug` | Two talks (or speakers) have the same title (or name). Rename one in Pretalx. |

### 3. Publish

1. Commit and push. Netlify deploys automatically.
2. In Netlify, check **Site configuration → Environment variables** for `TALKS_OSFC_TOKEN`. Add it once if it's missing; live years need it.

When the program changes in Pretalx, update the site with **Deploys → Trigger deploy → Deploy site** in Netlify.

---

## Part 2: Archive the conference afterwards

Do this once the recordings are linked in Pretalx.

### 1. Save the final data

```sh
npm run pretalx:sync -- 2027
```

You should see a line like `✅ 2027: 35 talks, 30 speakers, …`.

### 2. Switch to archive mode

In `src/utils/pretalx/years.js`:

- set the 2027 entry to `live: false`
- move `currentYear` forward: `export const currentYear = 2028;`

The homepage's "Our Mission" button now says "Explore past talks" and links to the 2027 archive, and so does the navigation. The homepage headings and sponsorship text switch to 2028; update its artwork and texts as described in Part 3.

### 3. Update the recap page (optional)

The recap page `/info/` (`src/content/pages/info.md`) summarizes the past conference. Update its text. The homepage doesn't link to it at the moment.

### 4. Add the aftermovie

Once the aftermovie is on Vimeo, add it to the end of the list in `src/data/aftermovies.ts`:

```ts
{ year: 2027, vimeoId: "123456789" },
```

The ID is the number at the end of the Vimeo URL. The "Aftermovies" link in the navigation and `/aftermovies/` now point to it.

### 5. Publish

Commit and push.

---

## Part 3: The homepage

The homepage is `src/pages/index.astro`, styled by `src/styles/pages/home.css`. Its sections, from top to bottom:

| Section           | Content                                                       | Source                                                         |
| :---------------- | :------------------------------------------------------------ | :------------------------------------------------------------- |
| Hero              | The year's logo with the dates, the animated circuit lines    | `src/assets/svg/osfc-2027-logo.svg`                            |
| About OSFC 2027   | Text card and Oscar artwork                                   | Text in `index.astro`, artwork `src/assets/svg/oscar-2027.svg` |
| Featured Speakers | Portrait cards, hidden while none is published                | `src/data/featuredSpeakers.ts`                                 |
| Organized by      | Organizer tiles                                               | `src/content/organizers/`                                      |
| Our Mission       | Mission text with the schedule or archive button              | `index.astro`, button from `years.js`                          |
| Projects          | Project tiles                                                 | `src/content/projects/`, order in `src/data/order.ts`          |
| Sponsored by      | Sponsors of `currentYear`, a "YOU?" tile and a call to action | `src/content/sponsors/`                                        |
| Newsletter        | Link to the Mailchimp signup                                  | `src/components/Newsletter/`, URL in `src/data/site.ts`        |

### Year-specific hero logo, Oscar artwork and About text

These change by hand for each conference:

1. **Hero logo:** a designer delivers an SVG with the year and dates, e.g. `src/assets/svg/osfc-2028-logo.svg`. Change the `Logo` import in `index.astro` and the hidden text next to it (`OSFC 2028 – Open Source Firmware Conference, <dates>`), which screen readers announce instead of the image.
2. **Oscar artwork:** the SVG includes its own tile, border and shadow, e.g. `src/assets/svg/oscar-2028.svg`. Change the `oscar` import and its `alt` text in `index.astro`.
3. **About text:** the two paragraphs in the About card of `index.astro` (dates, location, where to follow news). The heading takes the year from `currentYear`.

Keep the files of past years; nothing else uses them, but they document past conferences.

### Featured speakers

The cards use `src/components/FeaturedSpeakerCard/`; the list is `featuredSpeakers` in `src/data/featuredSpeakers.ts`. Each entry has `name`, `portrait`, `jobTitle` and `organization`, and optionally `url` (links the name), `linkedin`, `previousTalk` (YouTube recording) and `bio` (not shown yet). Portraits go into `src/assets/images/featured-speakers/` and are cropped to 4:5.

Step by step, with an example: [featured-speakers.md](featured-speakers.md).

**Publishing:** an entry appears only with `published: true`. Keep `published: false` until the speaker is announced. This hides them on the website, but not in the public GitHub repository.

**Placeholder:** while no speaker is published, `npm run dev` shows one grey "Speaker Name" card so the layout can be reviewed. Production builds (`npm run build`, Netlify) never render it and leave the whole section out. The placeholder disappears as soon as a speaker is published.

### Organized by

The tiles come from `src/content/organizers/`. The 9elements tile shows the general 9elements logo and links to the 9elements Cyber Security website (`https://9esec.io/`). This is intentional; keep both.

### Sponsored by

The homepage shows the sponsors whose content file lists `currentYear` under `years`, alphabetically, followed by a dashed "YOU?" tile (not clickable) and the call to action "Your logo could be here." with a "Get in touch" button to `mailto:info@osfc.io`. The "YOU?" tile is the regular diamond tile component (`src/components/RhombImage/`) with its `text` option.

To add a confirmed sponsor:

1. Save the logo in `src/assets/images/sponsors/`.
2. Copy a file in `src/content/sponsors/` (e.g. `amd.md`), set `name`, `image`, `link`, the tier in `sponsor` (`gold`, `silver` or `bronze`) and the logo `size`, and add the year:
   ```yaml
   years: [2027]
   ```
   For a returning sponsor, add the year to its existing file, e.g. `years: [2025, 2027]`.

Sponsors without the current year keep their page under `/sponsors/…`; they're only left off the homepage.

### Still to come for 2027

- **OSFC 2027 information page:** not built yet. The About card has a commented spot for a "More about OSFC 2027" button; add the button once the page exists.
- **More featured speakers:** the first one is published. Add others, or hide one with `published: false`, as described above.

---

## Local development without `TALKS_OSFC_TOKEN`

Years with `live: true` are downloaded from Pretalx during `npm run dev` and `npm run build`, which needs `TALKS_OSFC_TOKEN`. Without the token, the start fails with `Missing TALKS_OSFC_TOKEN`.

Temporary workaround: set that year to `live: false` in `src/utils/pretalx/years.js` on your machine. The site then uses the saved copy in `src/data/pretalx/<year>.json`, which may be slightly older than Pretalx.

**Never commit this change.** Netlify must keep fetching live data. Before committing, leave `years.js` out (unselect it in GitHub Desktop, or restore it with `git restore src/utils/pretalx/years.js`) and check that it doesn't appear in the commit. Set it back to `live: false` afterwards to continue working locally.

---

## Good to know

- **Removed talks and speakers don't break links.** If a talk is canceled or renamed in Pretalx, its old URL redirects to the year's talk list automatically.
- **Only scheduled talks get pages.** Talks that are confirmed in Pretalx but not in the published schedule (placeholders, members-only sessions) are left out on purpose.
- **Updating an old year** (e.g. a recording was added later): run `npm run pretalx:sync -- 2025`, then commit the changed file. Years up to 2025 live on pretalx.com and need `PRETALX_TOKEN` in `.env` as well.
- **Never commit `.env`.** It's ignored by git already; keep it that way.
