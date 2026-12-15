# Verification

| Gate | How | What it covers |
| --- | --- | --- |
| Generated files | `npm test` | Bundles and generated component docs rebuilt from source match the tracked files. |
| Documentation | `node tools/check-docs.mjs` | Local paths and Markdown headings across the docs and component guides, not external availability. |
| Hosted registry | `python3 tools/check-registry.py` | All eight shadcn file installs via the registry fixtures. |
| Local behavior | Serve via Python, then run `IRIDESCE_TEST_DPR=1 CHROME=/path/to/chromium npm run test:browser`. | Browser input/state and the simulated visual runtime. |
| Deployment | Review the [Pages run](https://github.com/brajesh31-dev/Iridesce-UI/actions/workflows/pages.yml), open the gallery and fetch a registry entry. | Current public site, not a new GitHub release or public npm record. |

For a useful report, record commit or tag, component path, input method, viewport, browser/GPU mode, and whether the issue affects state, visuals, or both. Test cancel separately from success. When performance matters, compare one mounted control with the target layout, keeping resolution and input constant. Do not infer physical GPU or assistive-technology coverage from headless software tests.
