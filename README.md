# Thrill Tourism

Thrill Tourism helps trekkers find Himalayan trails across India, Pakistan, Nepal, Bhutan and Tibet and contact local hosts and guides directly, with no commission fees. It is plain HTML, CSS and JavaScript, with no build step.

Status: beta. Everything runs in the browser; there is no backend yet.

## Features

- Hero with a layered mountain scene that moves with scrolling and the pointer
- 130 treks in fourteen regions: Jammu & Kashmir, Ladakh, Zanskar, Himachal Pradesh, Spiti, Uttarakhand, Sikkim & Darjeeling, Arunachal Pradesh, Nepal, Bhutan, Gilgit-Baltistan, Khyber Pakhtunkhwa, Azad Kashmir and Tibet
- Trek finder: search, difficulty, number of days, month, region, sorting and saved favourites
- Trail map ([Leaflet](https://leafletjs.com) with OpenTopoMap terrain or OpenStreetMap streets): a pin for every trek, region buttons that zoom in, and pins and list that follow the finder's filters. If Leaflet can't load, a simplified drawn map is shown instead
- Altitude chart comparing every trek's high point against the 2,500 m altitude-sickness line, with a tab for each region
- Season planner showing which treks are usually open in each month
- Trek match: four questions that suggest a trek
- Trek details: route, best months, altitude advice, permit notes for the region and a packing checklist that remembers what you've ticked
- "Near me" to sort treks by distance and show you on the map (needs https or localhost)
- Trail notes on altitude sickness, weather, packing, leave-no-trace and permits
- Animations use [Motion](https://motion.dev) and turn off for visitors who prefer reduced motion

Trek facts (altitudes, distances, days, seasons, coordinates) and permit rules are approximate and change over time, so check them before you rely on them. Edit the `TREKS` list at the top of `Thrill Tourism/script.js` to add or change a trek; every section updates from it. Each region's treks sit in an `inArea(...)` block, and the permit note for each region is in `AREAS` just below.

## Structure

- `Thrill Tourism/index.html`: the landing page
- `Thrill Tourism/style.css`: all styles
- `Thrill Tourism/script.js`: trek data and all interactive behaviour
- `Thrill Tourism/images/`: the logo (`logo.svg`, and `logo-reversed.svg` for dark backgrounds), site icons (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`) and the photo behind the hosts section (Unsplash). Trek cards draw their own mountain artwork. The logo source is the "Thrill Tourism Logo" Figma file.
- `index.html`: redirects to the landing page, so the site also works from the repo root (for example on GitHub Pages)

## Run locally

Open `Thrill Tourism/index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/.
