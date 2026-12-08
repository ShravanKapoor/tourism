# Thrill Tourism

Thrill Tourism helps trekkers find Himalayan trails in Himachal Pradesh and contact local hosts and guides directly, with no commission fees. It is plain HTML, CSS and JavaScript, with no build step.

Status: beta. Everything runs in the browser; there is no backend yet.

## Features

- Hero with a layered mountain scene that moves with scrolling and the pointer
- Trek finder: search, difficulty, number of days, month, region, sorting and saved favourites
- Altitude chart comparing every trek's high point against the 2,500 m altitude-sickness line
- Season planner showing which treks are usually open in each month
- Trek match: three questions that suggest a trek
- Trek details: route, best months, altitude advice and a packing checklist that remembers what you've ticked
- Map of each trailhead, and "Near me" to sort treks by distance (needs https or localhost)
- Trail notes on altitude sickness, weather, packing, leave-no-trace and permits
- Animations use [Motion](https://motion.dev) and turn off for visitors who prefer reduced motion

Trek facts (altitudes, distances, days, seasons) are approximate. Edit the `TREKS` list at the top of `Thrill Tourism/script.js` to add or change a trek; every section updates from it.

## Structure

- `Thrill Tourism/index.html`: the landing page
- `Thrill Tourism/style.css`: all styles
- `Thrill Tourism/script.js`: trek data and all interactive behaviour
- `Thrill Tourism/image.jpg`: logo
- `Thrill Tourism/images/`: photo used behind the hosts section (Unsplash). Trek cards draw their own mountain artwork.
- `index.html`: redirects to the landing page, so the site also works from the repo root (for example on GitHub Pages)

## Run locally

Open `Thrill Tourism/index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/.
