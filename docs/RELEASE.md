# Release checklist

1. Confirm the original-code license and permission to redistribute non-code material. Carry the license and notices into the download, and do not treat artwork as MIT unless it is explicitly licensed that way.
2. Require successful verification, CodeQL and Pages runs on the exact main commit and zero open CodeQL alerts. Verify the live gallery and inspect current open pull requests.
3. Build and checksum the browser ZIP, source ZIP, scoped and unscoped tarballs, and combined archive. Install the unscoped tarball locally to check every export.
4. Publish with the gated release workflow. It will not overwrite an existing tag. Download the published files again, check SHA-256, then validate integrity and an authenticated install of the scoped GitHub package.
5. Verify GitHub-backed CDN bytes against the tagged files. Publish to npmjs.com only when authorized registry access and the name/version are verified. Confirm npmjs.com and each npm-backed CDN separately.

Fix failures on a new commit rather than bypassing gates or mutating released tags.
