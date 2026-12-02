# Claims audit: 8 public Work entries

Date: 2026-12-01. Source: audit agent run against each repo. Counts are verified / wrong / unverifiable.

| Work | Counts | Result |
| --- | --- | --- |
| Deadwax | 15 / 0 / 0 | Keep. All proof numbers match the README. |
| Lulla | 12 / 0 / 0 | Keep. |
| IronLog | 11 / 0 / 0 | Keep. Minor: it runs Spring Boot 4, so do not imply 3. |
| LinkedList | 12 / 0 / 0 | Keep. Strongest small app. |
| FLUX | 9 / 1 / 0 | Keep with one wording fix. |
| Warp Bay Auto Lab | 10 / 2 / 1 | Keep with two wording fixes. |
| Ledger | 5 / 2 / 0 | Keep with two wording fixes. |
| TwilightVotes | 1 / 3 / 1 | Archive, or rewrite before publishing. |

## Wording fixes required before publishing

**Warp Bay Auto Lab**
- WRONG: tech lists "SQL Server". The shipped config runs SQLite (`appsettings.json` `"Provider": "Sqlite"`, `render.yaml`). SQL Server is only an optional branch in `Program.cs:39`.
- WRONG: "refused at the database level". Overlap is an application-level query plus non-unique indexes (`Data/WarpBayDb.cs:23-24`), not a database constraint. Say "refused by the booking check".
- UNVERIFIED: "role policies". `AddAuthorization()` exists but there is no `AddPolicy` (`Program.cs:67`). Say "role-based access" only if roles are checked in code, otherwise drop it.

**FLUX**
- WRONG: "the only non-React project in the catalog". Ledger and Tic-Tac-Toe are vanilla JS. Say "the only Svelte project".

**Ledger**
- WRONG: "running totals". There is no cumulative column, only summary revenue, expense and net cards.
- WRONG: "category color chips". `.cat-label` is plain muted text (`styles.css:314`); only the CSV and Manual badges are colored.

**TwilightVotes** (repo `cycoconutz/Twilight-Votes`, no local clone)
- WRONG: the real-time premise ("session-scoped state with instant updates across connected players"). There is no WebSocket client, the server exposes only 4 player CRUD routes (`server/routes.ts:12-41`), and `shared/schema.ts:31` says data lives in localStorage.
- WRONG: role "Front-end" understates it, and the tech list omits Express and Postgres (both present but vestigial).
- UNVERIFIED: "speaker order, ties and outcome resolution handled for you". `VotingPage.tsx` and `Dashboard.tsx` were not fully read.
- Honest description: a local-first agenda vote tally for Twilight Imperium, state in localStorage. The data has no repo link; add one.

## Links
- Deadwax and IronLog live URLs return 200 but only after more than 10 s (Render cold start; the Deadwax README admits about 33 s).
- All other repo and live links returned 200.

## Open
- TwilightVotes speaker order, ties, abstentions and ballot revision were not verified.
- Home page copy for Lulla, Deadwax and IronLog (`new-portfolio/src/data.js`) matched the repo findings, with no false claims spotted. A line-by-line pass was not finished.
