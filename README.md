# MAGDARAME
### A Photographic Journey into the Kapampangan Holy Week Flagellation Rites

**Prepared for JPaul Manzanilla — Presented by Ruston Ocampo Banal Jr.**

> **Disclaimer.** This website and its content present the point of view of Ruston Ocampo Banal Jr. as a visual ethnographer documenting the Magdarame in his province. It is shared to help the visiting Thai photographers develop their own concepts and proposals, and is not prescriptive material.
Pampanga, Philippines

A static cultural-orientation, research-archive and fieldwork site for JPaul Manzanilla and the visiting Thai photographers. Plain HTML, CSS and JavaScript. No build step, no backend. External: Google Fonts, Leaflet 1.9.4 (unpkg) with OpenStreetMap / Esri tiles for the route map, and the Vimeo player iframe.

## Files

```
index.html      page structure and the long-form essays
styles.css      all styling (charcoal / ivory / earth / crimson; Fraunces, IBM Plex Mono, Cinzel)
script.js       rendering, archive search and filters, location tabs, lightbox, itinerary planner
data.js         ALL editable content: sources, photos, glossary, stories, archive, places, churches, activities
vercel.json     static hosting config (clean URLs, image caching)
images/         web-sized photographs (max 2000 px, JPEG q80)
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
# or
python3 -m http.server 8000
```

## Deploy on Vercel

1. Push this folder to a GitHub repository (or run `npx vercel` inside it).
2. In Vercel: **Add New → Project → Import** the repository.
3. Framework preset: **Other**. Build command: none. Output directory: `.` (root).
4. Deploy. Every push to the main branch redeploys.

## Updating content (no rebuild needed)

Everything editable is in `data.js`. Each record has a `basis` field that controls its evidence label:

| basis | label shown | use for |
|---|---|---|
| `published` | Published | articles and documented sources |
| `oral` | Oral history | a devotee's account as reported |
| `ethnographic` | Ethnographic | your own field observation or exhibition text |
| `interpretive` | Interpretive | theoretical readings (e.g. the agrarian/Marxist frame) |
| `placeholder` | To confirm | anything not yet supplied or verified |

### Add a source / research article
Add an entry to `MAG.sources` (give it a `short` label such as `"GMA 2020"`), then add an `MAG.archive` item pointing to it with `src`. Inline citations in `index.html` use `<span class="cite" data-src="yourId"></span>`.

### Replace or add a photograph
1. Resize to about 2000 px on the long side and save into `images/`.
2. Add or edit an entry in `MAG.photos` (`src`, `alt`, `caption`, `credit`, `location`, `year`, `basis`, `note`).
3. Place it in the page with `<figure class="ph" data-photo="key"></figure>`, or attach it to a story with `photo: "key"`.
To change the hero, edit the `<img>` inside `<section class="hero">` and the `og:image` meta tag.

### Add an oral history
Add to `MAG.stories`. Only publish names the person has agreed to (or that were already published with consent).

### Update the itinerary
Edit `MAG.activities`. `loc` must match a location id (`sf`, `bac`, `por`); `status` is `confirmed`, `tentative`, `suggested` or `permission`. Link a church visit with `church: "c-id"`. Once times are confirmed with organisers, replace the `when` text and set `status: "confirmed"`.

### Edit the route map
`MAG.route` in `data.js` holds the stops (`ll: [lat, lng]`), context points and the route line. Replace approximate coordinates with exact ones when available.

### Edit food stops
`MAG.food` in `data.js` lists the in-between food stops (LIMBUN route plus The Original Razon's, Basisang, Apag Marangle, Conching's, Mongkok). Each day in the planner has **+ Food stop here** menus between activities. Add hours once confirmed; Mongkok's menu and hours are still to be added.

### Add a location or church
Add to `MAG.locations` or to `MAG.churches` (`link: "direct"` for churches tied to documented rites, `"context"` otherwise).

## Itinerary planner

Add, remove, reorder and move activities between Day 1–3; filter by location; tick churches to add their visits. The plan is saved in the visitor's browser (localStorage). Print outputs only the itinerary. JSON download and plain-text copy are included.

## Items still to supply or verify

- Exhibition date and installation photographs for **COMPASYUN**.
- Year and town for `crossing.jpg`.
- Individual testimonies from the Sta. Cruz, Porac documentation.
- Holy Week 2027 ritual schedules (Holy Week runs 21–28 March 2027; Good Friday 26 March).
- Photographs of each church.
- Definitions for Pasyon, Penitensya, Pamamaku, Magdadamulag.
- Year of the San Gabriel Church (Bacolor) crucifixion photo.
- Exact coordinates of Westville Homes Subdivision and San Pedro, San Fernando (currently traced approximately).
- Review of the Thai orientation text by a native speaker.

## Sources cited

- Banal, R. "28 years of thanksgiving and penance." GMA News Online, 2 Apr 2015.
- Banal, R. "Crucified Senakulo actor takes beer to fight wound infection." GMA News Online, 25 Mar 2016.
- Banal, R. "A 55-year-old woman collapses after prayerful crucifixion." GMA News Online, 30 Mar 2018.
- Banal, R. "56-year-old woman cries out in pain when nailed to cross on Good Friday." GMA News Online, 20 Apr 2019.
- Hasegawa Tolentino, G. (Gi Ya) / TheFilmAcademy of Pampanga. *Migratory Magdarame* (2018), shot in Sta. Cruz, Porac. Vimeo 803238069.
- Banal, R. Jr. Photo, penitent nailed to a cross before San Gabriel Church, Bacolor. GMA News (gmane.ws/PbhXdk).
- Banal, R. Jr. Photo, magdarame on the way to Cutud, San Fernando, Maundy Thursday 17 Apr 2014. GMA News (gmane.ws/1l6c0gI).
- Google Maps route: Westville Homes Subdivision → Porac Church → San Pedro, San Fernando (maps.app.goo.gl/twsySMR3fRXN4WTJ8).
- Banal, R. O. Jr. *COMPASYUN* exhibition statement, Bulwagan ng Dangal, UP Diliman.
- Banal, R. *LIMBUN* (limbun.netlify.app) — design reference.
- Wikipedia, "San Fernando Cathedral (Pampanga)"; Manila Bulletin, 21 Aug 2023.
- Wikipedia, "Saint Catherine of Alexandria Parish Church (Porac)"; Ocampo, J. V., Dominus Est, 5 Oct 2022.

© Ruston Ocampo Banal Jr. Photographs may not be reused without permission.
