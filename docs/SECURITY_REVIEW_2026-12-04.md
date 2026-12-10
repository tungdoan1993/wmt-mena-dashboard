# Security review — 4 December 2026

Review only. This change does not alter access, DNS, repo visibility, or any
published number. Do not treat a merge of this document as a fix.

Reviewed tree: `main` at `faa9c5c`. The site is GitHub Pages from `main` `/`,
custom domain `report.wecopyconsultant.ae`.

Because this repository is public, the notes below stay at the level of what
is wrong and what to do. They do not list data-file addresses or quote ledger
contents. Field counts from the file pass are in the review handoff, not here.

## Access

The repository is **public** (GitHub API: visibility `PUBLIC`). GitHub Pages
for this repo is public as well. The live site answers without a login, and
so does the repository on github.com.

`robots.txt` disallows all crawlers, and the HTML shells send
`noindex, nofollow`. A web search on this date did not surface the custom
domain. Those are requests to crawlers, not a lock. The public repository
still lists the project files to anyone who opens it. The site does not offer
a directory index; that does not hide a file whose path is known, and it does
not hide the git tree.

## Data

`data/` holds operational finance for the markets this dashboard covers:

- revenue, as month-by-country totals and deal counts
- trader and partner payouts, as month-by-country totals
- paid-ads spend, as monthly totals
- office ledger lines (expenses), including payroll categories and free-text descriptions and notes

The ledger is the sensitive part. Descriptions and notes are free text on
ordinary operating costs and on payroll and personal-transfer lines. This
pass found no email addresses in the data files. It did find payee-style
wording and bank-account-shaped values inside ledger text. Revenue, payout,
and ads files are aggregates: they have no name, email, or account field, and
they are still confidential commercial figures.

Publishing that tree from a public repo means the site and GitHub carry the
same files.

## Response headers

`_headers` at the repo root asks for `X-Robots-Tag`, `X-Content-Type-Options`,
and `Referrer-Policy`. GitHub Pages does not apply `_headers` (that file is a
Cloudflare Pages / Netlify convention). Confirmed on live HTTP 200 responses
for the HTML shells and for JSON:

| Control | On live HTTP 200 |
|---|---|
| Content-Security-Policy | Absent (GitHub's own 404 page sends a policy; successful pages do not) |
| Strict-Transport-Security | Absent. HTTP on the custom domain redirects to HTTPS, and Pages has HTTPS enforced. There is no HSTS header. |
| X-Frame-Options / `frame-ancestors` | Absent. The report can be embedded in another site. |
| Referrer-Policy | Absent |
| Permissions-Policy | Absent |
| X-Content-Type-Options | Absent |
| X-Robots-Tag | Absent. HTML noindex is a meta tag only, so it does not cover JSON. |
| Access-Control-Allow-Origin | `*` |

## Dependencies

This repo has no `package.json` and no lockfile. `npm audit` does not apply.
The interface arrives as an already-built `assets/` bundle. Audit that build
in the source project that produces the dist archive.

## Accessibility

axe-core (report only, via a headless Chrome run; no fixes applied) against
the live pages' initial view on 4 Dec 2026:

| Page | Critical | Serious | Moderate |
|---|---|---|---|
| `/` and `/wmt/` (same shell) | `aria-allowed-attr` (4) | `aria-command-name` (24), `nested-interactive` (3) | `heading-order` (1) |
| `/wg/` | `aria-allowed-attr` (4) | `aria-command-name` (17), `nested-interactive` (2) | `heading-order` (1) |
| `/hq-accounting/` | none | none | `landmark-one-main` (1), `region` (6) |

No minor violations were reported on that initial view. This did not walk
every tab, period, or drill-down.

## Layout at 360 / 768 / 1280

The document itself does not scroll sideways at those widths: `scrollWidth`
matches the viewport on `/`, `/wmt/`, `/wg/`, and `/hq-accounting/`.

Wide tables scroll inside a card instead of stretching the page:

- Executive cockpit at 360: `table.grid` is about 514px inside `.table-scroll` (`overflow-x: auto`, about 322px). At 768 and 1280 that grid fits.
- HQ accounting statement: at 768 the table is about 1280px inside `.sheet.card` (`overflow-x: auto`). At 1280 it still sticks out by a few tens of pixels and stays in that scroller.

Checked on the initial view only.

## Options

| Option | Effort | What it changes | Trade-off |
|---|---|---|---|
| Cloudflare Access (Zero Trust) on the custom domain | A DNS cutover and an Access policy | Login in front of the hostname | Only helps traffic that Cloudflare proxies. GitHub Pages expects the hostname to point at GitHub for its own certificate. Proxy the name through Cloudflare, terminate TLS at Cloudflare, and origin to `*.github.io`. Access does **not** hide a public GitHub repo. |
| Cloudflare Pages + Access | New deploy path, then Access | Headers such as `_headers` start working, and Access gates the site | Same repo problem if the source stays public. The dist-archive release in `DEPLOY_AND_ROLLBACK.md` has to gain a Pages project. |
| Private repo + private Pages | Plan change | Hides the git tree and, on the right plan, the site | GitHub Free serves Pages from public repos only. A private repo on Pro or Team can still publish a site the internet can open. Login-gated GitHub Pages is GitHub Enterprise Cloud. Old public history can remain in forks and caches. |
| Aggregate or strip personal fields in `data/` | Edit the ledger publish | Removes payee text and account-shaped values from new publishes; historical months need a rewrite | Revenue, payout, salary totals, and ads totals remain. Worth doing together with a real gate, not instead of one. |
| Encrypt the JSON with a password in the page | Application change | Browser asks for a password before drawing numbers | Weak. The ciphertext and the unlock logic ship to every visitor. A shared password cannot be revoked per person. Not a substitute for a login at the edge. |

## Recommendation

Put **Cloudflare Access** in front of `report.wecopyconsultant.ae`, and **stop
publishing this tree from a public repository**.

Access alone leaves the files on github.com. A private repo alone, on a plan
below Enterprise Cloud, either turns Pages off or leaves a public site. The
pair that actually closes anonymous access is: proxy the custom domain through
Cloudflare and require Access, and move the files to a private repo (Enterprise
Cloud with Pages access control, or Cloudflare Pages fed from a private repo).

While that is in progress, stop putting payee names and account-shaped values
in ledger `desc` and `notes`. Publish category totals for payroll instead of
line text that identifies a person.

Do not adopt a client-side password as the control.

This review did not change visibility, DNS, Pages settings, or any file under
`data/`.
