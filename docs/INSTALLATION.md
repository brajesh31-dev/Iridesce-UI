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
| GitHub Packages | The separately published scoped identity is `@brajesh31-dev/iridesce-ui`; confirm a version exists before installing. |
| GitHub-backed jsDelivr | Pin the repository tag after checking the hosted file matches the released source. |
| shadcn file registry | Run `npx shadcn@4.24.1 add https://brajesh31-dev.github.io/Iridesce-UI/r/slider.json` in a configured shadcn project. It copies the standalone script rather than adding a React dependency. |
| Public npm and npm-backed CDNs | Separate channels; do not infer a public npm version from GitHub or Pages. |

The checked-in manifest is private to prevent accidental publishing from a source checkout.
