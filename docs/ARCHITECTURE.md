# Architecture

The canonical sources are `core.js`, `src/sound.js`, the component engines and their custom-element adapters. A repository-wide animation clock renders visible components; each has its own WebGL2 context. A CPU fluid grid models thickness and movement, a fragment shader renders thin-film color and contour, and 2D canvas handles labels and other visual details. Native controls underneath the drawings provide keyboard and accessibility semantics.

- `src/engines/`: fluid simulation, rendering, hit tests and visual state.
- `src/elements/`: element registration, input events, attributes and form wiring.
- `tools/spec.mjs`: component names, examples and registry metadata.
- `tools/build.mjs` and `tools/docs.mjs`: regenerate standalone bundles and per-component docs. Edit source rather than generated copies.
- `tools/test.mjs`: browser checks of actual touch, keyboard and component behavior.
- `skills/iridesce-ui/`: optional local design workflow; not required at runtime.

## Runtime flow

```mermaid
flowchart LR
    User["Pointer or keyboard intent"] --> Adapter["Native control and custom-element adapter"]
    Adapter --> State["Owned value, selection or action state"]
    State --> Scene["Component fluid grid and shader"]
    Clock["Shared visible-component clock"] --> Scene
    Scene --> Pixel["WebGL2 film with 2D detail"]
    State --> Host["Documented browser event to consuming app"]
    State --> Sound["Optional synthesized audio"]
```

Keep form state and draw state distinct. The browser clock drives visuals, but the host event communicates semantic state. For a change that touches graphics, check user intent, keyboard behavior and cancellation independently of the appearance. For a package change, verify that all copied standalone scripts still include their own runtime and that the umbrella import preserves relative paths. Use [Design](DESIGN.md), [Installation](INSTALLATION.md), and [Testing](TESTING.md) to choose the right verification.
