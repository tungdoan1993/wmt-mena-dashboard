# Deploy and rollback

How this dashboard is published, and how to undo a bad publish. This is the
current process (GitHub Pages from `main`). `BUILD.md` describes the retired
single-file `rebuild.py` upload. Do not use that path.

Reviewed against `main` at `faa9c5c` (4 Dec 2026).

## What publishes the site

GitHub Pages, legacy build, source branch `main`, source path `/`.

- The custom domain is `report.wecopyconsultant.ae` (`CNAME` in the repo root, and the Pages custom-domain setting). HTTPS is enforced. `https://tungdoan1993.github.io/wmt-mena-dashboard/` redirects to that domain.
- `.nojekyll` (empty file at the repo root) tells GitHub not to run Jekyll, so hashed files under `assets/` are served as-is.
- A push or merge to `main` rebuilds the site. The rebuild usually finishes within a couple of minutes. Pages status should return to `built`.
- `_headers` is kept in the repo for a possible move off GitHub Pages. GitHub Pages does not apply it.

Two publish paths land on that same branch. They touch different files.

## Daily data publish

Numbers live only in `data/`. Follow `AGENTS.md` for which file gets which market.

1. Branch from current `main`.
2. Change only the data files for the month you are publishing (`data/revenue/*`, `data/payouts.json`, `data/marketing.json`, `data/expenses/YYYY-MM.json`, `data/manifest.json`). Leave every other month as it is.
3. Do not edit `index.html`, `assets/`, `wmt/`, `wg/`, `hq-accounting/`, or `CNAME`.
4. From a clean checkout, run the validator against a checkout of the `main` you are about to replace:

   ```
   node tools/validate.js <path to a checkout of current main>
   ```

   Success is the line `OK to publish.` The validator fails if a file is missing or malformed, if Syria or Iran rows land in the HubSpot file, if the CRM file is empty, if a market file holds another market's country, or if any month's revenue, payouts, or expenses dropped. A real correction that lowers a month has to be stated in the pull request; do not silence the check.
5. Open a pull request. In the body, name the file, the month, and the new monthly total and deal or payout count for each file you changed.
6. Merge to `main`. Pages rebuilds from `/`.

## UI release

The interface is built outside this repo and delivered as a dist archive (a `tar.gz` of the Pages root). Recent releases: v2 cutover (`364b84d`, backup `backup/v1-pre-cutover`), v2.1 (`b0d0d83`, backup `backup/v2.0-pre-v2.1`), v2.2 (`faa9c5c`, backup `backup/v2.1-pre-v2.2`). Each of those commits has a single parent. v2.2 is a squash of pull request 131.

1. Record the archive's sha256 in the pull request and check it before unpacking (`sha256sum` must match the value that shipped with the archive).
2. Before merging, point a backup branch at current `main`:

   ```
   backup/<version-now>-pre-<version-next>
   ```

   Example: `backup/v2.1-pre-v2.2` is `main` as it was before v2.2. Push that branch and leave it. It is the known-good tree, not a place to commit new work.
3. Copy the UI surface only: `index.html`, `wmt/`, `wg/`, `hq-accounting/`, `assets/`, and the small root files that belong to the shell (`favicon.svg`, `robots.txt` when the build changed them). Leave `data/`, `CNAME`, `tools/`, and `AGENTS.md` untouched. A dist archive may contain a `data/` snapshot and may omit `CNAME`. Do not copy that snapshot over the live data, and do not delete `CNAME`.
4. Squash-merge so the release is one commit with a single parent. The parent must be the `main` tip the backup branch points at (plus any data commits you intentionally included). A merge commit with two parents makes a later revert harder.
5. In the pull request, list the hashed asset filenames the new HTML references, so a reviewer can see that every `src` and `href` has a file in `assets/`.

## Verification checklist

Run this after every data publish and every UI release, once Pages reports `built`.

- [ ] `node tools/validate.js <previous main>` printed `OK to publish.` before the merge.
- [ ] These routes return HTTP 200 and HTML: `/`, `/wmt/`, `/wg/`, `/hq-accounting/`.
- [ ] Every stylesheet and script named by those HTML files returns HTTP 200. The hashed names in the HTML match the files just merged, not the previous release.
- [ ] `CNAME` is still exactly `report.wecopyconsultant.ae`, and the Pages custom domain matches it. The github.io URL still redirects to that name.
- [ ] `data/manifest.json` returns HTTP 200 JSON, and the "Data as of" value matches the manifest you merged.
- [ ] For a UI release, `git diff` against the backup branch shows no changes under `data/` or `CNAME` unless a data publish was merged on purpose in the same window.

## Rollback

Do this with a pull request. Do not force-push `main`.

**Revert the bad commit.** `git revert <sha>` on a branch, then open a pull request into `main`. This is the right tool when a data publish landed after the UI commit you want to undo: the revert restores that commit's files and leaves later data commits in place. A squash release with a single parent reverts cleanly.

**Restore the backup branch.** Open a pull request that puts the UI paths back to the tree of `backup/<version-now>-pre-<version-next>` (for example `backup/v2.1-pre-v2.2`). Use this when the revert is messy. Do not reset `main` to that branch if any data commit landed after the backup tip — that reset would drop those months. Restore `index.html`, `wmt/`, `wg/`, `hq-accounting/`, and `assets/` from the backup, and keep the later `data/` commits.

After the rollback merges:

- Wait until Pages status is `built` again.
- Re-run the checklist above. The HTML script and stylesheet names must be the restored ones, and `CNAME` must be unchanged.
- Confirm the custom domain, not only the github.io URL (that URL only redirects).
