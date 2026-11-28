# Juan Morales: Cybersecurity portfolio

Static portfolio site with three case studies (network IDS, Active Directory access management, LLM benchmark replication), experience, skills and a downloadable resume. No framework and no runtime dependencies. A small Node script generates the pages.

## Preview

Open `docs/index.html` in a browser.

## Publish on GitHub Pages

1. Put the contents of this folder at the root of the repository. Keep `docs/` at the repository root.
2. In the repository, open **Settings → Pages**. Set **Source** to **Deploy from a branch**, choose your branch (for example `main`) and **`/docs`**, then save.
3. Make the published URL match the one on the resume. The resume lists `https://jum22v.github.io/Portfolio/`, so the repository should be named `Portfolio`. If you use another name, update `SITE_URL` in `build.mjs` and the resume link, then rebuild.

## Edit and rebuild

| What | Where |
| --- | --- |
| Project case studies | `projects.mjs` |
| Experience, skills, credentials | `profile.mjs` |
| Homepage and page templates, `SITE_URL` | `build.mjs` |
| Styles, comparison graphic, fonts, images, resume PDF | `assets/` |

```sh
node build.mjs    # regenerates docs/ (Node.js 18+)
node verify.mjs   # checks pages, internal links, fragments and required files
```

Commit the source changes and the regenerated `docs/` together. `docs/` is generated and cleared on every build, so make edits in the source files, not in `docs/`.

## Notes

- To update the resume, replace `assets/Juan_Morales_Resume.pdf` and rebuild. Edit `profile.mjs` so the page text matches.
- The social preview image is `assets/og-image.png` (1200×630). Replace it if you change the headline.
- `sitemap.xml` is generated. A `robots.txt` is not included because crawlers only read it at the domain root, and a project site lives under `/Portfolio/`.
- Fonts (Inter and IBM Plex Mono) are self-hosted under `assets/fonts/` with their licenses.
- The traffic graphic encodes the number of distinct destination ports for two observed scenarios. It does not depict the speed or timing of packets.
