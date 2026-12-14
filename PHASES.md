# Iridesce UI release phases

Complete each phase before promoting the next. Keep `main` as the permanent branch. Preserve any existing tag or published file; fixes get a new candidate or version.

| Phase | Work | Evidence needed |
| --- | --- | --- |
| 1. Inventory and rights | Verify the source has eight controls, identify runtime and documentation assets, confirm code license and redistribution scope. | Reviewed source list, license file, and asset notice. |
| 2. Source and behavior | Regenerate standalone scripts and docs; validate touch, keyboard, forms, canceled input, and fallback limits. Restrict the optional capture tool to documented actions. | Passing generated-file checks and Chromium browser regression. |
| 3. Pages and integrations | Publish the development gallery, validate the public URL, check the registry payloads, and confirm browser import and local package exports. | Exact-SHA Pages deployment; eight checked shadcn installs; archive consumer checks. |
| 4. Security and release | Confirm no open CodeQL findings on `main`, verify resident branch and PR state; publish the versioned archives and scoped package. | Passed workflows for the release SHA, published tag, matching checksums, and authenticated package install. |
| 5. Distribution follow-up | Verify the tag-backed CDN; publish to npm only after account access, name, and artifact checks. Independently check npm-backed CDNs. | Public evidence per channel or a clearly recorded blocker. |

See [the release checklist](docs/RELEASE.md), [Actions](https://github.com/brajesh31-dev/Iridesce-UI/actions), and [published releases](https://github.com/brajesh31-dev/Iridesce-UI/releases).
