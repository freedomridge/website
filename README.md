# freedomridge.dev

The landing page for [Freedom Ridge](https://github.com/freedomridge/freedomridge): what it
is, a link to the live demo at https://freedomridge.app, how to run your own, and how to get
in touch. It is two static pages (`index.html` and `followers.html`, with `styles.css` and `site.js`) served by GitHub Pages.

## Preview locally

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Files

- `index.html`, `styles.css`: the page.
- `followers.html`: how one Freedom Ridge server follows datasets on another, linked from the page.
- `site.js`: the header on both pages: the menu on narrow screens, and the chapter you're reading marked in it.
- `assets/`: the logo, favicons and `og.png`, the link-preview image (a frame of the overview clip recorded on 2026-11-26).
- `media/`: the six clips (H.264 MP4, muted) and a poster frame for each.
- `fonts/`: Geist and Geist Mono, under the SIL Open Font License (`fonts/OFL.txt`).
- `CNAME`: tells GitHub Pages to serve this site at `freedomridge.dev`.
- `.nojekyll`: serve the files as they are, without Jekyll.

## Clips

Six short looping clips: one overview (Open Images: a photo ticked in the grid lights up in the
embeddings plot, a lasso there fills the grid, a scroll runs through the results, and one opens in the
sample view) and one per feature (iNaturalist map, COCO embeddings, Open Images similarity search, Open
Images patch search, COCO object search and outlines). The overview was recorded on 2026-12-18 and the
COCO object search on 2026-12-19 (version 3.2.0), the others on 2026-11-12 (version 2.11.0), each as a
guest on https://freedomridge.app, so they show what a visitor gets, at the demo's real speed, with only
the public demo datasets on screen.

A clip plays only while it is on screen, and each has a pause button. With reduced motion
turned on, none starts by itself and each shows the browser's controls instead.

The puffin photo uploaded in the search clip is iNaturalist photo 36597 by Melissa
McMasters (CC BY 4.0); the page credits it under the tour.

## Publishing

Publish once https://github.com/freedomridge/freedomridge is public and https://freedomridge.app
serves the demo; until then, the page's main links lead nowhere.

1. Create a public repository `freedomridge/website` and push this folder to its `main` branch.
2. In the repository, open **Settings → Pages**. Set **Source** to *Deploy from a branch*,
   branch `main`, folder `/ (root)`. The custom domain fills in from `CNAME`.
3. In the organization, open **Settings → Pages → Add a domain** and verify `freedomridge.dev`.
   This takes one TXT record at Porkbun, and stops anyone else's GitHub Pages site from claiming the domain.
4. At Porkbun, in the DNS records for `freedomridge.dev`:
   - delete the parking records (the `ALIAS` for the bare domain and the `CNAME` records pointing at `pixie.porkbun.com`);
   - add four `A` records for the bare domain: `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153` and `185.199.111.153`;
   - add four `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`,
     `2606:50c0:8002::153` and `2606:50c0:8003::153`;
   - add a `CNAME` for `www` pointing at `freedomridge.github.io`;
   - leave the `MX` and `TXT` records alone: they run the `richard@freedomridge.dev` forwarding.
5. Once GitHub has issued the certificate (up to an hour), tick **Enforce HTTPS** under
   **Settings → Pages**.
