# Browser and host compatibility

Iridesce is a browser-oriented, WebGL2 visual component library. Use it over HTTP in a client-side entry point, not by instantiating components in a server-rendered process. Each component uses a drawing context. Avoid mounting a large gallery of simultaneously animated controls just to use one form field.

| Concern | What to do |
| --- | --- |
| Graphics support is absent or limited | Use a labeled native control when the action is essential. Test the real browser/device combination; Chromium checks do not certify other browsers. |
| Scripting or graphic policies differ by host | Serve the documented standalone file and verify its relative path. Test source-copy installs independently from a bundled entry or scoped tarball. |
| Motion is unsuitable | The current simulation does not implement a full reduced-motion mode. Provide a non-animated host fallback instead of relying on OS settings alone. |
| The host theme is dark | Use a light rendering surface for the control and verify labels/focus in your actual layout. |
| Audio is unavailable | Treat synthesized sounds as supplemental, not as the means of reporting state. |

See [Installation](INSTALLATION.md) for each channel, [Accessibility](ACCESSIBILITY.md) for semantic controls, and [Testing](TESTING.md) to record what actually passed.
