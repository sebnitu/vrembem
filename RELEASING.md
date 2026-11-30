# Releasing

Vrembem is released monthly from the `next` branch.

## Branch flow

- Feature, fix and dependency PRs target `next` (default branch, squash merge)
- Hotfix PRs target `main` directly

## Monthly release

1. Open a PR from `next` into `main` and merge it with a merge commit (no squash). Include the version in the PR title (for example `Release v7.0.0`) and the `Release Preview` workflow will comment the draft changelog entry on the PR so you can review it before merging.

2. Run the **Prepare Release** workflow ([Actions → Prepare Release → Run workflow](https://github.com/sebnitu/vrembem/actions/workflows/prepare-release.yml)) from `main`. The version is read from the title of the merged release PR, so leave the **version** input blank. Enter one only for a release without a release PR, such as a hotfix (a version that conflicts with an unreleased release PR title fails the run).

   It is a dry run by default, so run it once to confirm the checks pass and preview the changelog entry, then run it again with **dry-run** unchecked. Check **force-publish** to bump all packages instead of only the ones with changes.

   The workflow builds, lints and tests `main`, then runs `npm run release`, which:

   - Checks that you are on an up to date `main`, the tag doesn't exist yet and the version is higher than the current one
   - Adds the new version to `CHANGELOG.md` and commits it (`npm run changelog`)
   - Bumps the version, tags and pushes using `lerna version <version> --yes`

Pushing the tag triggers `.github/workflows/release.yml`, which:

- Publishes to NPM
- Creates the GitHub release from the matching `## <version>` section in `CHANGELOG.md`
- Merges `main` back into `next`

If the sync job fails (merge conflict), sync manually:

```sh
git checkout next && git merge main && git push
```

## Releasing locally

The workflow is the preferred path, but the same script can run locally as a fallback (requires push access to `main`, or a bypass of its ruleset):

```sh
git checkout main && git pull
npm run sink
npm run release -- <version> --dry-run
npm run release -- <version>
```

`npm run release` accepts `--dry-run` and `--force-publish`. To only add the changelog entry, run `npm run changelog -- <version>` (also supports `--dry-run` and `--commit`). Authentication uses `GITHUB_AUTH` if set, otherwise the GitHub CLI token (`gh auth token`). If you see "Bad credentials", unset or update a stale `GITHUB_AUTH` ([create a token](https://github.com/settings/tokens)).

If the script fails after the changelog commit, discard it with `git reset --hard origin/main` before trying again.

## Release setup

The Prepare Release workflow pushes with the `SYNC_DEPLOY_KEY` deploy key rather than `GITHUB_TOKEN`, because pushes made with `GITHUB_TOKEN` don't trigger the tag-based Release workflow. The key must have write access and be a bypass actor on the rulesets for both `main` and `next`.

## Prereleases

Prereleases use a hyphenated version such as `7.1.0-beta.0`. Release them from `main` like any other release (run Prepare Release with the version, or enter it in the release PR title). The Release workflow detects the hyphen and publishes to the `next` dist-tag instead of `latest`, and marks the GitHub release as a prerelease. The changelog for the stable release that follows includes everything since the last stable tag, so changes from earlier prereleases are not lost.

The Release workflow refuses tags that are not on `main` or that don't match the version in `lerna.json`.

## Canary from next (optional)

To publish the current state of `next` for testing, run **Actions → Release → Run workflow** with **Use workflow from** set to `next`. This builds, lints and tests, then publishes a canary version (for example `7.1.0-next.0+abc1234`) to the `next` dist-tag without tagging or committing. Install it with `npm install vrembem@next`.

Canaries run from the Release workflow because NPM trusted publishing is bound to that workflow file. Publishing locally isn't possible without a token.

## Fixing issues with Lerna

1. Run `npx lerna repair`
2. Run `npx lerna clean`
3. Delete `node_modules` and `package-lock.json`
4. Run `npm install`

## Changelog labels

Changelog entries are grouped by the labels on merged PRs (see the tags table in [CHANGELOG.md](./CHANGELOG.md) and `lerna.json`). PRs without a label (and commits made directly to a branch) are not included, so label PRs before releasing. The `Labels` workflow fails PRs into `next` and `main` that are missing a `PR: *` label (or `dep` for dependency updates).
