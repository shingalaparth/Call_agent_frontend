# Voice Agents Frontend

## Release workflow

### Main (production)
1. Create a changeset on your feature branch:
   - `bunx --package @changesets/cli changeset add`
2. Commit code + `.changeset/*.md`, open a PR to `main`, and merge it.
3. `.github/workflows/release.yml` opens the `changeset-release/main` PR.
4. Merge the release PR.
5. `.github/workflows/release-tag.yml` creates a GitHub Release with tag
   `voice-agents@vX.Y.Z` (normal release).
6. `.github/workflows/build.yaml` runs on the published release and deploys
   to production.

### Staging (pre-release)
1. Merge any PR into the `staging` branch.
2. `.github/workflows/release-staging.yml` opens a `staging-release` PR that
   bumps the patch version.
3. Merge the `staging-release` PR.
4. `.github/workflows/release-tag.yml` creates a GitHub prerelease tag
   `voice-agents@vX.Y.Z-staging`.
5. `.github/workflows/build.yaml` runs on the prerelease and deploys to staging.

## Notes
- This repo does not publish to npm (`private: true`).
- Set a repo secret named `RELEASE_TOKEN` with a PAT that has `repo` and
  `workflow` scopes. This token is used to create releases.
