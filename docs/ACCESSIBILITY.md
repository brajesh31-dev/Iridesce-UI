# Accessibility and compatibility

Components include native keyboard affordances and accessible names under the canvas. Refer to each component guide for its key bindings, event contracts and form support. Test your own labels, error messages and focus order before shipping a form.

WebGL2 is required for the intended visuals. Supply a native equivalent when graphics are unavailable. The white background is part of the visual design. The simulation does not currently honor `prefers-reduced-motion`; offer a non-animated alternative where motion can block access. Chromium coverage does not establish screen-reader compatibility, Safari/Firefox parity or WCAG conformance.

## Choose the version a person can use

| Task | Film control | Native alternative |
| --- | --- | --- |
| Set a continuous value | Slider or Dial | Labeled range with value text; use a number input if exact entry matters. |
| Confirm an irreversible action | Hold to send | A clearly labeled button with an explicit confirmation step. Do not make holding the only path. |
| Pick a command or option | Bubble menu or Floating actions | A native select for one value, or a list of ordinary buttons for commands. |
| Refresh a feed | Pull to refresh | A labeled Refresh button that shows progress and errors. |
| Review or dismiss messages | Notifications | A list with named Dismiss buttons and a separate status region when an announcement is needed. |
| Edit groups or tags | Tags | Named add/remove buttons, with distinct controls to move an item if order matters. |

Keep one authoritative value in the host. Do not place two controls with the same form name in the submitted form to imitate a fallback. Test the tab order and reset behavior of the actual form before release.

## Mount the film only when it helps

The package does not yet implement reduced-motion handling inside its simulation. Turning audio off does not disable motion. Choose the native path before creating a film element when reduced motion is requested, when WebGL2 initialization fails, or when a person chooses to avoid effects. Retain the native value if the renderer stops or the effects preference changes.

```mermaid
flowchart LR
    Native[Native control usable on arrival] --> Preference{Film effects allowed?}
    Preference -->|No or uncertain| Native
    Preference -->|Yes and graphics available| Film[Offer film control]
    Film --> Host[Commit one value in host state]
    Film -->|Renderer failure or effects turned off| Native
    Native --> Host
```

### Minimal no-effects entry point

This provides a working fallback before any script loads. If your page adds a film option later, keep the fallback's label and exact range, and keep the form's value in one place. The button deliberately does not require a drag or long press.

```html
<form>
  <label for="volume">Volume</label>
  <input id="volume" name="volume" type="range" min="0" max="100" value="40">
  <button type="submit">Save volume</button>
</form>
```

## Manual check before release

1. With touch and mouse unused, Tab to a labeled control, make a change, submit or cancel, then confirm where focus moves.
2. Reload with reduced motion enabled. Verify that the no-effects path is usable on arrival, not only after a running animation finishes.
3. Block WebGL in a test browser. Check that the native controls still submit once and that the fallback does not announce a failure repeatedly.
4. Mute sound and verify each state change can be understood without an audio cue. Do not infer a screen-reader claim from a status region or keyboard pass.
5. Check contrast against the actual white surface, and verify that the canvas and instructions fit at mobile widths and increased browser zoom.
6. To report a failed check, include the component, viewport, input method, exact action, expected focus/state, and a short synthetic fixture. Avoid posting private application recordings or form values.

See [compatibility](COMPATIBILITY.md), [testing](TESTING.md), and [the interaction design](DESIGN.md).
