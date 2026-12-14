# Installation and distribution

## Use one control

Serve the control's standalone JavaScript file and include it with a classic script tag. For example, copy [slider.js](../slider/slider.js) and load it before using `<iridesce-slider label="Volume"></iridesce-slider>`. For the full collection, `iridesce-ui.js` imports the eight standalone files as browser modules; keep their relative paths intact.

Do not import the library on the server. Prefer a white background and offer native alternatives if WebGL2 or continuous animation is a problem for your audience.

## Channels

| Channel | How to use it |
| --- | --- |
| GitHub Pages | [Development gallery](https://brajesh31-dev.github.io/Iridesce-UI/gallery/) follows `main`. |
| GitHub Release | Use the [published release list](https://github.com/brajesh31-dev/Iridesce-UI/releases) for versioned ZIPs, tarballs and SHA-256 manifests. |
| Local npm-format archive | Install the exact downloaded `.tgz` with `npm install ./archive.tgz`; pnpm, Yarn and Bun also accept local tarballs. |
| GitHub Packages | The separately published scoped identity is `@brajesh31-dev/iridesce-ui`; [version 1.0.0 is published](https://github.com/brajesh31-dev/Iridesce-UI/pkgs/npm/iridesce-ui). Configure the scope to use `npm.pkg.github.com` and authenticate as required. |
| GitHub-backed jsDelivr | [Pinned v1.0.0 slider script](https://cdn.jsdelivr.net/gh/brajesh31-dev/Iridesce-UI@v1.0.0/slider/slider.js); this is a GitHub-backed URL, not an npm-backed URL. |
| shadcn file registry | Run `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/Iridesce-UI/r/slider.json` in a configured shadcn project. It copies the standalone script rather than adding a React dependency. |
| Public npm and npm-backed CDNs | The unscoped npmjs.com package is not currently published. The GitHub release tarball and GitHub Packages are separate install paths. |

For an offline or unauthenticated install, download `iridesce-ui-1.0.0.tgz` and `SHA256SUMS` from the [v1.0.0 release](https://github.com/brajesh31-dev/Iridesce-UI/releases/tag/v1.0.0). Compare the archive's SHA-256 to its line in the manifest, then run `npm install ./iridesce-ui-1.0.0.tgz`. Use the matching scoped tarball only if you want the scoped import name.

The checked-in manifest is private to prevent accidental publishing from a source checkout.
