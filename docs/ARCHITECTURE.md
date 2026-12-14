# Architecture

The canonical sources are `core.js`, `src/sound.js`, the component engines and their custom-element adapters. A repository-wide animation clock renders visible components; each has its own WebGL2 context. A CPU fluid grid models thickness and movement, a fragment shader renders thin-film color and contour, and 2D canvas handles labels and other visual details. Native controls underneath the drawings provide keyboard and accessibility semantics.

- `src/engines/`: fluid simulation, rendering, hit tests and visual state.
- `src/elements/`: element registration, input events, attributes and form wiring.
- `tools/spec.mjs`: component names, examples and registry metadata.
- `tools/build.mjs` and `tools/docs.mjs`: regenerate standalone bundles and per-component docs. Edit source rather than generated copies.
- `tools/test.mjs`: browser checks of actual touch, keyboard and component behavior.
- `skills/iridesce-ui/`: optional local design workflow; not required at runtime.
