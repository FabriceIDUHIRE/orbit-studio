# Orbit Studio

Website for Orbit Studio, a launch studio in Kigali that takes startups from idea to liftoff: brand, product and launch websites.

Six pages (Home, Work, About, Studio, Services, Contact) with scroll-driven motion, eight case studies that each open into their own layout, and orange page-wipe transitions.

## Structure

```
site/     The finished website (static HTML, CSS, JS). This is what gets deployed.
parts/    Source pieces the site is generated from.
```

## Edit and rebuild

Edit files in `parts/`, then regenerate the site:

```bash
python3 parts/build.py
```

Preview locally:

```bash
cd site && python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Hosted on Vercel as a static site with `site` as the output directory. No build step is needed.

---

Orbit Studio is currently a concept. Names, projects, quotes and numbers on the site are sample content.
