# Releasing

Vrembem is released monthly from the `next` branch.

## Branch flow

- Feature, fix and dependency PRs target `next` (default branch, squash merge)
- Hotfix PRs target `main` directly

## Monthly release

1. Open a PR from `next` into `main` and merge it with a merge commit (no squash). Include the version in the PR title (for example `Release v7.0.0`) and the `Release Preview` workflow will comment the draft changelog entry on the PR so you can review it before merging.

2. Check out and update `main`:

   ```sh
   git checkout main && git pull
   ```

3. Verify the build, lint and tests pass:

   ```sh
   npm run sink
   ```

4. Add the new version to `CHANGELOG.md` and commit it:

   ```sh
   npm run changelog -- <version> --commit
   ```

   The script runs `lerna-changelog`, formats the output to match the existing entries and inserts it above the latest release. Use `--dry-run` to preview the entry without changing `CHANGELOG.md`, or omit `--commit` to review the changes before committing them yourself. Authentication uses `GITHUB_AUTH` if set, otherwise the GitHub CLI token (`gh auth token`). If you see "Bad credentials", unset or update a stale `GITHUB_AUTH` ([create a token](https://github.com/settings/tokens)).

5. Bump the version, tag and push:

   ```sh
   npx lerna version
   ```

   Use `--force-publish` to force a bump on all packages. This is only allowed on `main` and pushes the version commit and tag.

Pushing the tag triggers `.github/workflows/release.yml`, which:

- Publishes to NPM
- Creates the GitHub release from the matching `## <version>` section in `CHANGELOG.md`
- Merges `main` back into `next`

If the sync job fails (merge conflict), sync manually:

```sh
git checkout next && git merge main && git push
```

## Prerelease from next (optional)

```sh
npx lerna publish --canary --preid next --dist-tag next
```

## Fixing issues with Lerna

1. Run `npx lerna repair`
2. Run `npx lerna clean`
3. Delete `node_modules` and `package-lock.json`
4. Run `npm install`

## Changelog labels

Changelog entries are grouped by the labels on merged PRs (see the tags table in [CHANGELOG.md](./CHANGELOG.md) and `lerna.json`). PRs without a label (and commits made directly to a branch) are not included, so label PRs before releasing. The `Labels` workflow fails PRs into `next` and `main` that are missing a `PR: *` label (or `dep` for dependency updates).
