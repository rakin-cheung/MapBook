[繁體中文](README.md) | **English**

# MapBook: Zero-Dependency Layered Interactive Atlas (HTML + SVG)

A pure static, zero-dependency layered interactive atlas and map engine (HTML + SVG, no MapLibre, Mapbox, or Three.js). Open `index.html` directly in any browser (`file://` or any static web server) to explore.

---

## Screenshots

### Atlas Catalog (`index.html`)
Organized into **Real World** and **Fictional Worlds**. Click once to preview summary stats, click again to fly into the map, and switch between 7 visual skins from the bottom bar (persisted across pages).

![Atlas Catalog](docs/images/catalog.png)

### World Overview (`places/world/`)
Covers 178 countries and territories with multi-year indicators (2010–2025), rankings, timeline scrubbing, and delta ("Change") choropleths. Countries marked with a gold star link directly to their detailed regional maps.

![World Overview](docs/images/world.png)

### Regional Map & Issue Lens (Example: `places/taiwan/`)
Switch strategy modes, issue lenses, and overlay layers (ports, airports, railways, roads, relief contours) on the left; inspect rankings, region cards, and side-by-side region comparison (`⇄ 對比`) on the right. All UI state syncs to the URL in real time.

![Taiwan Detailed Map](docs/images/taiwan.png)

### Fictional World Template: *Attack on Titan* Paradis Walls (`places/demo-fantasy/`)
Minimal runnable template demonstrating concentric ring polygons, custom line layers, and story-driven issue overlays (*Fall of Wall Maria, Year 845*).

| Faction Control & Wall Radii | Issue Lens (Year 845 Breach) |
|---|---|
| ![Paradis Concentric Walls](docs/images/aot-walls.png) | ![Year 845 Fall Issue](docs/images/aot-issue.png) |

---

## Using with AI Assistants

MapBook ships with structured AI collaboration guidelines and validation scripts. To ask an AI assistant (Claude, Gemini, Cursor, Antigravity, etc.) to create a new map, enrich data, or add layers:

1. **Point the AI to [`AGENTS.md`](AGENTS.md)** first (project rules, file layout, and definition of done).
2. **Describe your task**; the AI will follow the matching playbook in `docs/agents/` and the data schemas in [`contracts.md`](docs/agents/contracts.md):

| Task | Example Prompt | Playbook |
|---|---|---|
| Add a real country/region | "Add a map of Iceland with population, economy, and ports" | [`playbook-real-place.md`](docs/agents/playbook-real-place.md) + [`handbook-real-place-data.md`](docs/agents/handbook-real-place-data.md) |
| Add a fictional/novel world | "Draw the world map of <Title> with factions and march routes" | [`playbook-fictional.md`](docs/agents/playbook-fictional.md) |
| Add contours, rivers, or routes | "Add contour lines and major rivers to this map" | [`playbook-layers.md`](docs/agents/playbook-layers.md) |
| Add metrics, cards, or issues | "Add an energy mix metric and an issue card to this place" | [`playbook-data.md`](docs/agents/playbook-data.md) |
| Link into the world overview | "Connect this new place to the world map" | [`playbook-world.md`](docs/agents/playbook-world.md) |
| Optimize rendering performance | "Profile and optimize pan/zoom when roads are toggled on" | [`issue-line-layer-perf.md`](docs/agents/issue-line-layer-perf.md) |

3. **Run the verification scripts** after any edit:
   ```bash
   node tools/check-place.js <id>    # Validate schemas, coordinates, and sources (0 errors)
   node tools/build-catalog.js       # Rebuild js/catalog-data.js
   node tools/check-fresh.js <id>    # Check source years and update cadence
   ```

---

## Quick Start

No build step or frontend packages are required to view the maps (Node.js **22+** is only needed for `tools/` scripts):

```bash
# Option 1: Open index.html directly in your browser (works over file://)

# Option 2: Serve locally via any static HTTP server (recommended for full URL-state sharing)
npx serve .
# or Python:
python -m http.server 8080
```

Controls:
- **Pan / Zoom**: Drag with mouse, scroll wheel, or use Arrow keys / `WASD` to pan, `Q` / `E` to zoom, and `/` to search places.
- **Legend Filtering**: Hover a legend class to highlight matching regions; click to lock.
- **Compare Regions**: Select any region, click `⇄ 對比` in the card header, and click a second region to compare metrics and ranks side by side.

---

## Project Structure

```text
MapBook/
├─ index.html            Atlas catalog home (loads js/catalog.js and generated js/catalog-data.js)
├─ AGENTS.md             AI assistant workflow & acceptance checklist
├─ places/<id>/          One folder per map (config.js, geometry.js, indicators.js, metrics.js, issues.js, ...)
│   ├─ world/            World overview map (with multi-year timeline and fly-to camera)
│   └─ demo-fantasy/     Minimal fictional template (Paradis Island concentric walls)
├─ js/                   Shared engine (map-kit.js), catalog (atlas-home.js, catalog.js), skins (skins.js), icons (icons.js)
├─ css/                  Shared stylesheets (map-kit.css, skins.css, atlas-home.css)
├─ icons/                Map markers and UI icon sprites
├─ tools/                Node / Python validation, catalog, and site build scripts
├─ public/               Static hosting extras (about/, robots.txt, _headers)
├─ docs/                 AI playbooks, data contracts, screenshots, and publishing guide
└─ _archive/             Local backups and removed maps (excluded from public builds)
```

### CLI Tools (`tools/`)

| Command | Purpose |
|---|---|
| `node tools/check-place.js <id>` / `--all` | Validate map schemas, coordinates, and citations (read-only) |
| `node tools/build-catalog.js` | Scan `places/` and rebuild `js/catalog-data.js` and `index.html` links |
| `node tools/build-site.js [--site-url <URL>]` | Whitelist-copy public website assets into `dist/` |
| `node tools/remove-map.js <id> [--yes]` | Archive a map to `_archive/removed/` (supports `--restore <id>`) |
| `node tools/check-fresh.js [id...]` | Report outdated data sources based on cadence |
| `node tools/bench-interaction.js <id>` | Benchmark pan/zoom frame times using headless Edge/Chrome |

---

## Static Deployment

MapBook is a pure static site. Use `tools/build-site.js` to emit only public-safe files into `dist/`:

```bash
node tools/build-catalog.js
node tools/build-site.js --site-url "https://example.com"
```

- **GitHub Pages**: Includes [`.github/workflows/pages.yml`](.github/workflows/pages.yml). Set **Settings → Pages → Source** to **GitHub Actions** to build and deploy automatically on push to `main`.
- **Cloudflare Pages / Other Static Hosts**: Set Build command to `node tools/build-catalog.js && node tools/build-site.js` and Output directory to `dist` (see [`docs/publishing/README.md`](docs/publishing/README.md)).

---

## License, Data & Neutrality

- **Code License (MIT)**: [`LICENSE`](LICENSE) covers only the engine, tools, page skeletons, and catalog framework. Please retain attribution as noted in [`NOTICE.md`](NOTICE.md).
- **Map Data & Fictional Assets**: Statistical datasets, boundaries, and fictional world lore inside `places/` are not licensed by this project; real-world data remains under its upstream licenses, and fictional IP belongs to its respective rights holders.
- **Neutrality**: Place names and boundaries are presented solely for data visualization and do not represent political or legal positions (see [`.github/CONTRIBUTING.md`](.github/CONTRIBUTING.md)).
- **Feedback & Security**: Report data corrections or bugs via GitHub Issues; report security or privacy concerns privately per [`.github/SECURITY.md`](.github/SECURITY.md).
