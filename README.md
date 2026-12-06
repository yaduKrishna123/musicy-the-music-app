# Musicy website (static)

A standalone landing page for downloading the Musicy Android APK. It's plain HTML, CSS and JavaScript, so there's no build step and nothing to install.

## Run locally
Open `index.html` in a browser. To preview it the way it will look when hosted, run `python -m http.server` in this folder and go to http://localhost:8000.

## Change values: `config.js` (the only file to edit)
| Key | Meaning |
|---|---|
| `apkUrl` | Direct link to the `.apk` file. Every Download button uses it. |
| `versionName`, `apkSize`, `minAndroid` | Shown on the download card. Update them for each release. Leave a value as `""` to hide it. |
| `privacyUrl`, `termsUrl` | Leave as `""` until the privacy site is published. While empty, the footer shows the links greyed out and not clickable. |
| `contactEmail` | Shown in the footer. Until it's set, the footer says "email coming soon". |

The APK is hosted on an external server (Cloudflare R2). Some browsers ignore the `download` attribute for links to another site and just open the URL. Because the server sends `Content-Type: application/vnd.android.package-archive`, Android still downloads it as an APK.

## Screenshots still needed
Add phone screenshots in portrait (for example 1080×2340 PNG) to `assets/screenshots/`:
`home.png`, `library.png`, `player.png`, `albums.png`, `playlists.png`, `favorites.png`.
Then, in `index.html`, replace each `<figure class="shot placeholder">` with the `<img>` version shown in the HTML comment above it, and delete the "Screenshots coming soon" note.

## Hosting (GitHub Pages)
Upload the contents of `dist/` to the root of a public repo (or the same repo as the privacy site), then go to Settings › Pages, choose Deploy from branch, and pick `main` / root. Add an empty `.nojekyll` file if you add folders that start with `_`.
The `og:image` tag uses a relative path. For the preview image to show when the link is shared on social media, change it to the full URL once the site is live.

## Assets
- `assets/app-icon.png`: copied from `store-assets/icon-512.png`, which was rendered from the app's launcher icon.
- `assets/og-image.png`: copied from the 1024×500 Play feature graphic.
- The phone in the hero section is a CSS illustration, not a screenshot.
