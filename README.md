<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/iridesce-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/iridesce-light.svg" />
  <img alt="Iridesce UI · Soap-film browser controls by Brajesh Kumar" src="docs/assets/iridesce-light.svg" width="100%" />
</picture>

[![Live demo](https://img.shields.io/badge/Live%20demo-5666A3?style=flat-square)](https://brajesh31-dev.github.io/Iridesce-UI/gallery/) [![Release v1.0.0](https://img.shields.io/badge/Release%20v1.0.0-34304D?style=flat-square&logo=github)](https://github.com/brajesh31-dev/Iridesce-UI/releases/tag/v1.0.0) [![GitHub Packages](https://img.shields.io/badge/GitHub%20Packages-33445B?style=flat-square&logo=github)](https://github.com/brajesh31-dev/Iridesce-UI/pkgs/npm/iridesce-ui) [![Original code: MIT](https://img.shields.io/badge/Original%20code%3A%20MIT-46554E?style=flat-square)](LICENSE)


[Live gallery](https://brajesh31-dev.github.io/Iridesce-UI/gallery/) · [Components](#components) · [Quick start](#quick-start) · [Documentation](docs/README.md) · [Releases](https://github.com/brajesh31-dev/Iridesce-UI/releases)

</div>

# Iridesce UI

Eight browser-native controls by [Brajesh Kumar](https://github.com/brajesh31-dev). WebGL2 shaders draw the interference colors of a thin soap film, while a small fluid simulation makes the controls stir, stretch, and pop. The controls are built for a white background. They use Web Audio synthesis rather than bundled recordings.

![The eight Iridesce UI controls](gallery/title.jpg)

## 🧭 Contents

- [Components](#components)
- [Quick start](#quick-start)
- [From gesture to event](#from-gesture-to-event)
- [No-effects and native fallback guide](docs/ACCESSIBILITY.md#choose-the-version-a-person-can-use)
- [Develop locally](#develop-locally)
- [Documentation](#documentation)
- [License and asset notices](#license-and-asset-notices)

## Components

| Control | Element | Interaction |
| --- | --- | --- |
| [Slider](slider/) | `iridesce-slider` | Drag a film-filled track or step with the arrow keys. |
| [Dial](dial/) | `iridesce-dial` | Swirl the film around a rotary value control. |
| [Hold to send](hold-button/) | `iridesce-hold-button` | Hold until a bubble pops to confirm. Early release cancels. |
| [Bubble menu](menu/) | `iridesce-menu` | Pick an option and watch the film move between choices. |
| [Floating actions](fab/) | `iridesce-fab` | Open a hub that buds into smaller action bubbles. |
| [Notifications](notifications/) | `iridesce-notifications` | Dismiss a bubble in a stack or push a new notification. |
| [Pull to refresh](pull-refresh/) | `iridesce-pull-refresh` | Stretch a membrane to refresh a feed. |
| [Tags](tags/) | `iridesce-tags` | Group or separate bubbles representing tags. |

## Quick start

Copy a single component script and serve it with your page over HTTP. No runtime framework is needed.

~~~html
<script src="./slider/slider.js" defer></script>
<iridesce-slider label="Volume" name="volume" value="40"></iridesce-slider>
~~~

For the entire library in a browser entry point, import `./iridesce-ui.js` as a module. In SSR apps, load it on the client only. Use a white rendering surface and keep the number of simultaneously mounted WebGL controls small. See the [installation and distribution guide](docs/INSTALLATION.md) for handling assets and release channels.

## From gesture to event

![Four Iridesce interaction layers: input, state, thin film, host event](docs/assets/film-lifecycle.svg)

| Start with | What it gets you |
| --- | --- |
| [A single slider](slider/) | A quick way to verify labeled input and where the host receives a value. |
| [The hold button](hold-button/) | The relationship between a held gesture, cancellation and confirmation. |
| [The eight-control gallery](https://brajesh31-dev.github.io/Iridesce-UI/gallery/) | A survey of the original art and choreography before choosing a control for your app. |

The film communicates state visually, but the host should rely on the documented event or value. Keep a native alternative when the interaction is essential and WebGL or motion prevents someone from using the stylized control. See [Interaction design](docs/DESIGN.md) and [compatibility](docs/COMPATIBILITY.md).

## Develop locally

Use Node.js 22 or newer. After editing `core.js`, `src/`, or `tools/spec.mjs`, regenerate the bundles and docs.

~~~sh
node tools/build.mjs
node tools/docs.mjs
npm test
python3 -m http.server 8000
~~~

Open [the local gallery](http://localhost:8000/gallery/), then run `npm run test:browser` in another terminal with Chromium installed. Set `CHROME` to an alternate executable if needed.

## Documentation

| Need | Guide |
| --- | --- |
| Choose a setup | [Documentation hub](docs/README.md) · [Installation and distribution](docs/INSTALLATION.md) |
| Understand the original system | [Architecture](docs/ARCHITECTURE.md) · [Interaction design](docs/DESIGN.md) |
| Verify motion, accessibility and hosting | [Accessibility](docs/ACCESSIBILITY.md) · [Compatibility](docs/COMPATIBILITY.md) · [Testing](docs/TESTING.md) |
| Maintain and distribute it | [Release checklist](docs/RELEASE.md) · [Contributing](CONTRIBUTING.md) · [Checklist coverage](docs/PROJECT-CHECKLIST.md) |
| Get help and handle data responsibly | [Privacy](docs/PRIVACY.md) · [Support](SUPPORT.md) · [Code of conduct](CODE_OF_CONDUCT.md) |

Use the [security policy](SECURITY.md) for suspected vulnerabilities.

## License and asset notices

The [MIT license](LICENSE) applies to Brajesh Kumar’s original code. The gallery preview and generated concept images are included separately; see [asset notices](NOTICE.md).
