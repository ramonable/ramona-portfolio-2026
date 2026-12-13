# Ramona Sartipi — Product Designer

[View the portfolio](https://ramonable.github.io/ramona-portfolio-2026/?view=pages)

GitHub Pages publishes the root of the `main` branch. Push the updated source and generated files together to publish changes.

## Preview locally

Open `index.html` or serve this directory with `python3 -m http.server 4173 --bind 127.0.0.1`. The same static files work at a site root and under a subfolder. The gallery uses WebGL 2. Browsers without it display a linked project grid.

## Update a project

1. Edit the matching entry in `work.js`. The array controls the order. Keep the slug to preserve the link.
2. Replace its transparent 4:3 cover in `assets/covers/` if needed. The covers illustrate the work. The screen viewer, walkthrough and Assist Me demo use separate files.
3. Run `node build.cjs` to regenerate the HTML, share metadata and offline textures. This step needs only Node.js.

To change the cover artwork itself, edit `tools/artwork.cjs`. With Playwright, Chrome and cwebp available, run `node tools/artwork.cjs conversation-builder` to render that cover or `node tools/artwork.cjs badge` to refresh the badge after editing the bio. Omit the argument to render everything. Then run `node build.cjs`.

## How it works

- `start.js` loads the interactive view. Only file previews load `assets/offline.js` to supply images to WebGL.
- `intro.js` draws the greeting. The supplied portfolio mirror provided the animation bundle, fonts and gallery styles. The adapted bundle in `assets/gallery.js` uses the profile, projects and résumé from `work.js`.
- `media.js` contains the screen viewer, Assist Me player and sample interactions for event triggers and trace navigation. Both examples use simulated data.
- `styles.css` contains additions to the compiled `gallery.css`. The standalone Assist Me demo lives in `projects/assist-me/demo/`.
