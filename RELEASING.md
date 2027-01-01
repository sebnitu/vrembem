# Releasing

Vrembem is released monthly from the `next` branch. You open the release PR, and merging it does the rest.

```mermaid
flowchart LR
  A[PRs merged into next] --> B[You open the release PR<br/>next → main]
  B -->|merge| C[Release workflow]
  C --> D[Changelog, version bump, tag]
  D --> E[npm publish]
  E --> F[GitHub release]
  F --> G[Merge main into next]
```

## Branch flow

- Feature, fix and dependency PRs target `next` (default branch, squash merge)
- Hotfix PRs target `main` directly (see [Hotfixes](#hotfixes))

## Monthly release

1. **Open the release PR** from `next` into `main`, titled `Release v<version>` (for example `Release v7.1.0`). Choose the version by the highest label of the PRs being released: `PR: breaking` is a major bump, `PR: feat` a minor bump and anything else a patch. Only packages with changes are bumped by default. Add the `Release: force-publish` label to bump every package instead (the preview in the description shows which mode is active).

2. **Review the PR.** The `Release Preview` workflow writes the draft changelog entry into the PR description and refreshes it whenever new PRs are merged into `next` or the title changes. It only replaces its own block (between `<!-- release-preview:start -->` and `<!-- release-preview:end -->`), so anything else you write in the description is kept. Two checks must pass before merging:
   - `release-title` fails unless the title is exactly `Release v<version>`, the version is higher than the current one and its tag doesn't exist yet.
   - `build` runs the build, lint, package checks and tests.

3. **Merge with a merge commit** (no squash). This starts the `Release` workflow, which runs these jobs in order:

   - `prepare` reads the version from the PR title and validates it
   - `verify` builds, lints and tests `main`
   - `release` adds the changelog entry, bumps the version, tags and pushes to `main` (`npm run release`)
   - `publish` publishes the packages to NPM (prereleases use the `next` dist-tag)
   - `github-release` creates the GitHub release from the matching `## <version>` section in `CHANGELOG.md`
   - `sync-next.yml` triggers automatically on the push to `main` and merges `main` back into `next` (opening a PR if there are conflicts)

4. **Check the result.** Confirm the run is green and the release shows up on [GitHub](https://github.com/sebnitu/vrembem/releases) and [NPM](https://www.npmjs.com/package/vrembem). The tag pushed by the `release` job also triggers the `Deploy` workflow, which deploys the docs once per stable release (prereleases don't deploy). To redeploy after a docs-only change on `main`, run **Actions → Deploy → Run workflow** from `main`.

If `sync-next.yml` fails (merge conflict), sync manually:

```sh
git checkout next && git merge main && git push
```

## Changelog

`scripts/changelog.mjs` writes the entry for each release. It collects the PRs merged since the last stable tag and groups them by label, then by the packages each PR touched. Only PRs with a `PR: *` label are included, and the `Labels` workflow requires one on every PR into `next` and `main`. The labels and their headings are in the tags table at the top of [CHANGELOG.md](./CHANGELOG.md) (the script keeps the same list in `sections`).

- A PR with more than one label is listed under the highest one in the table.
- `PR: dep` is for dependency updates and is not listed.
- Commits pushed straight to a branch are listed when they start with a conventional type (`fix:`, `feat:`, `docs:`, `refactor:`, `test:`, `chore:`), and a `!` (for example `feat!:`) marks them as breaking. `chore(release)` and `chore(deps)` commits are skipped.
- A release with nothing to list gets a "No notable changes." entry.

Preview an entry locally (requires the GitHub CLI, authenticated with `gh auth login`):

```sh
npm run changelog -- v7.1.0 --dry-run
```

Use `--from <ref>` and `--to <ref>` to preview a different range, and `--commit` to also commit the change to `CHANGELOG.md`.

## Hotfixes

Merging a hotfix PR into `main` doesn't release it. The fix is released with the next monthly release. To release it right away, run **Actions → Release → Run workflow** from `main` with the **version** input (for example `7.0.1`). It runs the same jobs as a merged release PR. Check **force-publish** to bump all packages instead of only the ones with changes.

## Prereleases

Prereleases use a hyphenated version such as `Release v7.1.0-beta.0`. The `publish` job publishes them to the `next` dist-tag instead of `latest`, and the GitHub release is marked as a prerelease. The changelog for the stable release that follows includes everything since the last stable tag, so changes from earlier prereleases are not lost.

## Canary from next

To publish the current state of `next` for testing, run **Actions → Release → Run workflow** with **Use workflow from** set to `next` and leave **version** blank. This builds, lints and tests, then publishes a canary version (for example `7.1.0-next.0+abc1234`) to the `next` dist-tag without tagging or committing. Install it with `npm install vrembem@next`.

## Release setup

The automation depends on these repository settings:

- **Deploy key.** The `SYNC_DEPLOY_KEY` secret holds a write deploy key, which must be a bypass actor on the rulesets for both `main` and `next`. The `release` job uses it to push the changelog and version commits to `main`, and `sync-next.yml` uses it to push to `next`. Because deploy key pushes trigger `on: push` workflows, the release push to `main` automatically triggers `sync-next.yml`.
- **NPM trusted publishing.** Each published package has a trusted publisher pointing at the `release.yml` workflow. Don't rename the workflow file without updating NPM.
- **Required checks.** The `main` ruleset requires `build`, `changelog-label` and `release-title`. The title and label checks are skipped (and pass) for PRs they don't apply to.
- **Labels.** The `PR: *` labels above must exist in the repository, and Dependabot applies `PR: dep` to its PRs.

Releasing locally is a fallback for when the workflow can't be used. It requires the admin role (bypass on the rulesets) and `gh auth login`:

```sh
git checkout main && git pull
npm run release -- <version> --dry-run
npm run release -- <version>
```

This updates the changelog, bumps the version, tags and pushes, but it doesn't publish. Publishing requires the workflow (NPM trusted publishing).

## Recovering from a failed release

Re-run failed jobs from the Release run in GitHub Actions. Every job is safe to repeat.

- **`prepare` failed.** Nothing changed. The title was invalid or the tag already exists. Release with the correct version by running the workflow manually from `main` (see [Hotfixes](#hotfixes)).
- **`verify` failed.** Nothing changed. Fix the cause on `main` with a hotfix PR, then re-run the failed jobs. The jobs check out the latest `main`.
- **`release` failed before pushing.** Re-run the failed jobs. If it already pushed the tag, the job skips itself.
- **`publish` failed partway.** `lerna publish from-package` only publishes versions that aren't on NPM yet, so re-running continues where it stopped.
- **`github-release` failed.** Re-run the failed jobs. If you created the release by hand, delete it first.
- **A bad version was published.** Don't unpublish. Run `npm deprecate "vrembem@<version>" "<reason>"` (repeat for the affected `@vrembem/*` packages) and release a fixed patch.

## Fixing issues with Lerna

1. Run `npx lerna repair`
2. Run `npx lerna clean`
3. Delete `node_modules` and `package-lock.json`
4. Run `npm install`
