# Iridesce UI

Eight standalone WebGL2 controls by [Brajesh Kumar](https://github.com/brajesh31-dev). Each uses a fluid simulation to draw the colours of a thin soap film.

[Open the gallery](https://brajesh31-dev.github.io/iridesce-ui/gallery/) · [Source](https://github.com/brajesh31-dev/iridesce-ui) · [Design notes](making-of/README.md)

![The eight Iridesce UI controls](gallery/title.jpg)

## Use a control

Copy the component script into your project and load it as a classic script. Place the control on a white background.

```html
<script src="./slider/slider.js" defer></script>
<iridesce-slider label="Volume" value="40"></iridesce-slider>
```

Read the component guides for [slider](slider/README.md), [dial](dial/README.md), [hold button](hold-button/README.md), [menu](menu/README.md), [floating action button](fab/README.md), [notifications](notifications/README.md), [pull to refresh](pull-refresh/README.md) and [tags](tags/README.md).

The controls share a clock and sound engine. Set `window.IridesceUI.sound = false` after loading a script to mute them all.

## Develop locally

Use Node.js 22 or newer. Edit `core.js`, `src/` and `tools/spec.mjs`, then regenerate the bundles and documentation.

```sh
node tools/build.mjs
node tools/docs.mjs
python -m http.server 8000
```

Open [the local gallery](http://localhost:8000/gallery/). In another terminal, run `node tools/test.mjs`. Set the `CHROME` environment variable to your Chrome executable if Chromium is unavailable on PATH.

## Publish

Select GitHub Actions as the Pages source in repository settings. Push the regenerated files to `main` or run the Pages workflow manually. The workflow checks generated files and publishes to [Iridesce UI](https://brajesh31-dev.github.io/iridesce-ui/).
