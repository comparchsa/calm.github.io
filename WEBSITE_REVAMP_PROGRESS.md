# CALM website revamp: progress

Branch: `website-revamp` (from `main` at `fe2e971`). Nothing is pushed or deployed.
Screenshots and review material are kept outside the repo in
`/p/pimtransformers/khyati/calm_revamp_review/`.

## Phase 0: inspection and branding audit (done 2026-12-03, awaiting approval)

### Stack and deployment
- Jekyll site served by GitHub Pages from `main`. `CNAME` is `www.comparchmentoring.org`.
  The repo has no `.github/workflows`, and `.travis.yml` is a leftover from the template.
- The theme is `jekyll-theme-minimal`, but every layout and the stylesheet are local
  overrides (`_layouts/default.html`, `assets/css/style.scss`). Font Awesome 4.7 is loaded
  from cdnjs only for the two footer icons. GoatCounter analytics is in the head.
- The local build works with Jekyll 3.10 (the version GitHub Pages runs), installed outside the repo.
- Nav items come from pages with `categories: navigation`. Their URLs are rebuilt from page titles,
  so renaming a page breaks its link. Nav items are `div onclick`, so they are not keyboard-reachable.
  The hamburger shows at every width up to 1600 px.

### Verified CASA branding
| Token | Value | Source |
|---|---|---|
| CASA blue | `#2274a5` | Measured pixels of `assets/img/logo.jpg`, the old CASA site's `images/logo.png`, and the CASA avatar. It also equals `colors.theme` in `_config.yml`. 5.11:1 on white. |
| CASA blue, dark | `#006699` | `colors.theme-dark` in `_config.yml`, the existing link hover. 6.25:1 on white. |
| CASA red (logo accent) | `#af1b3f` | Measured logo pixels, drawn at alpha 230. 6.88:1 on white. |
| Body text | `#424242` | Computed body colour on sigarch.org/casa/; also the existing CALM body colour. |
| Neutral surfaces | `#f2f2f2`, `#eaeaea` | Section backgrounds on sigarch.org/casa/. |
| Rule | `#e5e5e5` | Existing CALM `hr`/border colour. |
| Not usable for text | `#668cae` (SIGARCH link blue, 3.54:1), `#54b4eb` (`theme-light`, 2.31:1) | Fail WCAG AA. |

- comparchsa.org redirects to https://sigarch.org/casa/ (a SIGARCH WordPress page). That page uses Source Sans Pro
  at 16 px for body text and Roboto Condensed for headings. Its nav is horizontal, uppercase, rectangular and on
  the right, with the logo on the left.
- CALM self-hosts Noto Sans in `assets/fonts/`.

### Content findings
- Two-track text in active content: `index.md:22-30` and `pages/faqs.md:112,145-180`.
- Committee data (`_data/members.yaml`) lists the 2023-era committee, while the homepage names
  Khyati Kiyawat and Haiyue Ma as organizers. The current committee has to be confirmed.
- Participate page still shows the 2023 sign-up forms as active and says "currently in its second year".
- Broken links: FAQ "past research" Drive PDF (404), uArch 2021 (404), Zixuan Wang's site (dead),
  Akshitha Sriraman's old URL on the kickoff page (dead), and bare `http://comparchsa.org` (no response; https://www works).
  In addition, `index.md` "email" link has no `mailto:`, and `assets/js/redir.js` maps to a page that does not exist.
- The FAQ has policies that conflict with or are not stated in current sources (see open questions).

## Decisions (Khyati, 2026-12-03)
1. Cycle names are **CALM 2026–2027** and **CALM 2027–2028**. 2027–2028 sign-ups start December 2026
   and close **January 15, 2027** (changed from December 23, 2026 on 2026-12-03). Matching is around **February 2027**.
2. Current committee: **Khyati Kiyawat, Chair** (University of Virginia, https://khyatikiyawat.github.io/),
   the only current member. Everyone else, including Haiyue Ma, is a past member, listed by name only
   with no photos (changed 2026-12-03).
3. Mentors include senior PhD students. Mentees include industry engineers.
4. Existing FAQ policies stay as written (two-track wording is still removed).
5. Contact: `mailto:comparchsa@gmail.com`.
6. Font: **Noto Sans** (option A, approved 2026-12-03). Comparison page: https://claude.ai/artifact/BzPWHANf1k2jKhTTGLcBDx
7. Name: "Computer Architecture Long-term Mentorship Program (CALM)".
8. `/pages/events.html` folds into Announcements and Resources and redirects. The kickoff page stays at
   `/pages/events/calm-kickoff.html`, because the 2023 SIGARCH post links to it.
9. 2027–2028 sign-up forms (live, verified 2026-12-03): mentor https://forms.gle/nzhvodLj1AWBwMiq7,
   mentee https://forms.gle/bSGggGFEvXvQoPi5A. Registration status: **open** until 2027-01-15.
10. 2026–2027 ends in **February 2027**; 2027–2028 begins around **March 2027**. Mentorship period: no dates,
    only "Lasts one year" (Khyati, 2026-12-03). Matching stays around February 2027.
11. Committee photo: `Khyati.jpg` from the three provided, zoomed out on request to the full image width
    (3:4, 300×400, shown at 120×160). Location (GPS) and other
    metadata were removed. The old photos in `assets/img/committee-membs/` are unused but kept until Phase 5.

12. Sign-ups close **January 15, 2027 AoE** (`closes_tz: "AoE"` in `program.yml`). Each CALM cycle runs
    **March to the following February**; 2027–2028 mentorship label "One year, March to February".
13. Keep the old committee photos in `assets/img/committee-membs/` (Khyati, 2026-12-03).
14. FAQ "Our past research showed…" sentence removed (its only source, a Google Drive PDF added in
    commit a06c3fd in 2022, returns 404); replaced with the motivation stated in the 2023 SIGARCH call.

## Open questions
- Whether info@comparchsa.org (in `SECURITY.md`) still reaches CASA. Its domain has a mail forwarder
  (NearlyFreeSpeech), but it could not be tested from this machine; Khyati is checking.
- Exact day for the 2026–2027 conclusion and 2027–2028 start (month is known).
- Past committee years (optional; names only for now).

## Phase 1: shared visual foundation (done 2026-12-03, awaiting approval)
- `_layouts/default.html` now uses `_includes/header.html` and `_includes/footer.html`. It has semantic header/nav/main/footer and a skip link.
- The menu is read from `_data/navigation.yml`, with real links and `aria-current`. There is no hamburger. On phones it becomes a 3×2 grid (2 columns under 360 px).
- Footer links are in `_data/footer_links.yml`, which replaces `social.yml`. Contact is comparchsa@gmail.com.
- `assets/css/style.scss` was rewritten. All tokens are in `:root`, with Noto Sans 400/700 and sizes 21/30/22/18/16/15/14 px. Width is 1100 px.
- `_config.yml`: the title is the full name with (CALM), and the `colors` block was removed.
- `assets/img/casa-logo-header.png` is a 2× downscale of `logo.jpg` with no other change.
- Removed: `nav-bar.js`, `scale.fix.js`, the Font Awesome CDN and the Roboto import.
- `pages/announcements.md` is a TEMPORARY stub until Phase 4. The participate page title is now "Participation" (same URL).
- Tests: build OK. There is no horizontal overflow on 7 pages × 4 widths. aria-current, Tab order and focus outline are correct.
  Home, Participation and Resources have no h1, and the kickoff page has 3. These are content fixes for Phases 2–4.
- Review page: https://claude.ai/artifact/2PMPkkmHqjq6if8FyJfXWL. Screenshots are in `calm_revamp_review/screenshots/phase1/`.

## Phase 2: homepage and program timeline (done 2026-12-03, awaiting approval)
- `_data/program.yml` holds the cycles, registration (status, forms, closing date), timeline milestones,
  the "We are here" position and the next milestone. `_data/announcements.yml` holds the announcements;
  the homepage shows the first one with `current: true`.
- New includes: `timeline.html`, `announcement.html` and `registration-status.html`. Home and Participation share
  the registration line. Form links appear only while `registration.status: open`.
- Timeline, provisional mode (live): two lanes on a 10-slot grid, status shown in words on every bar, and a red
  "We are here" line. Below 980 px it becomes a stacked list with a "We are here" sentence.
- Timeline, dates mode (tested, not live): Gantt rows on a month grid with year labels. Statuses come from dates
  unless `override` is set. Undated milestones are listed as "Not yet scheduled". `assets/js/timeline.js`
  (loaded only in this mode) moves "We are here" to the visitor's date.
- The announcement uses the CASA red for its edge and title (Khyati, 2026-12-03).
- The homepage was rewritten as one program with no tracks. The kickoff panels are linked under Resources.
- On the Participation page only the 2023 form links were replaced by the shared registration status.
  The full rewrite is Phase 3.
- Tests: build OK; no horizontal overflow at 1440/1024/768/375/320. Three scenarios were built from throwaway
  copies with test data (closing registration, archiving or adding a cycle, dates mode with a browser clock
  set to 2027-03-15); all checks pass. No test dates are in the repo.
- Review page: https://claude.ai/artifact/WRG83utfJVGfML2Dv9GpFH. Screenshots are in `calm_revamp_review/screenshots/phase2/`.

## Phase 3: Participation and Committee pages (done 2026-12-03, awaiting approval)
- `pages/participate.md` is one page: an intro, the current cycle's registration status and key dates, then
  For mentors and For mentees (who can take part, matching and waitlist, expectations, time commitment,
  what to do if something changes) and a sign-up line for each. All text comes from the FAQ, the 2023
  participation post and Khyati's answers; no track wording.
- New `_includes/cycle-dates.html` lists the current cycle's milestones and `date_label`s from `program.yml`,
  so the Participation dates and the timeline cannot disagree.
- `_data/committee.yml` replaces `members.yaml` (deleted). `current` entries show photo, role, affiliation and
  website. `past` is a name list sorted by last name with optional years. The four PLTea template names
  (Aviral Goel, Rachit Nigam, Paulette Koronkevich, Lucy Menon) from the first commit were not carried over.
- `program.yml`: 2026–2027 conclusion "Feb 2027" (slot 7), 2027–2028 "Program begins" "Around Mar 2027".
- Tests: build OK; no horizontal overflow on Home, Participation and Committee at 1440/1024/768/375/320;
  one h1 each; heading order h1 > h2 > h3; aria-current correct; jump links resolve; photo loads.
- Review page: https://claude.ai/artifact/JRWKTvnNKCq4QAQ2UPJJQ2. Screenshots are in `calm_revamp_review/screenshots/phase3/`.

## Phase 4: Announcements, Resources and FAQs (done 2026-12-03)
Khyati asked to go to Phase 5 after Phase 3; Phase 4 was done first because Phase 5 validates its pages.
- Announcements page is generated from `_data/announcements.yml`: the current announcement (same block as
  the homepage) and five past announcements with dates from the git history (2021-12-22, 2022-03-18,
  2022-06-20, 2023-11-08, 2026-08-04). Past ones are in the past tense and carry no form links.
  The 2026-05 "this webpage is very out of date" banner was not kept as an announcement.
- Resources page is generated from the new `_data/resources.yml`, in seven sections. Includes both SIGARCH
  posts (the 2023 call labelled historical), the CALM tips doc, the kickoff recordings, and the existing
  PhD, workshop, support and community links. `target="_blank"` removed.
- FAQs regrouped into About CALM, Participation and matching, For mentors, For mentees, Communication and
  support. Track questions merged into "What can I expect from my mentor?". Fixed "Mentors may come from"
  (meant mentees). "Co-chairs" became "the committee".
- Kickoff page: one h1, archived note, past tense, heading order fixed, 2021 sign-up forms removed,
  alt text "Photo of …", iframe titles, redirected URLs updated.
- `/pages/events.html` redirects to `/pages/resources.html#talks` (new `_layouts/redirect.html`, no plugin).
- Contact page: h1, iframe title. Its feedback form ("CALM Feedback Form") is open.
- Links checked 2026-12-03 (curl): broken and removed — uArch 2021 site (404), FAQ "past research" Drive
  PDF (404), akshithasriraman.eecs.umich.edu (does not resolve; name kept as text). LinkedIn returns 999
  to scripts (bot block, not broken). Four redirected URLs updated to their targets.

### Policies for committee review (kept from the FAQ, not verified against current practice)
- "Only the CALM committee has access to any information collected" (privacy).
- "In the future, we also hope to support junior faculty."
- Mentees "should not expect" detailed research advice or draft reviews.
- CASA's 2026 SIGARCH post describes mentors as "non-students" and CALM as running January–December with
  sign-ups in late November/December; the site follows Khyati's decisions (senior PhD mentors; March to February).
- Sources disagree on when the pilot ran (2021 kickoff; 2022 six-month pilot; 2023 call says 2022–2023),
  so the FAQ says only "the pilot program lasted six months".

## Phase 5: validation, cleanup and maintainer docs (done 2026-12-03, awaiting final approval)
- `MAINTAINING.md` (new) covers the 13 maintenance tasks; `README.md` now starts with a CALM header
  pointing to it (template notes kept below).
- `_config.yml`: `exclude:` list so repo-only files are not published (before this, this progress file,
  README, docs/, script/ and the gemspec were copied to the live site); `repository:` for local builds;
  a real `description:` (it was empty, so GitHub filled in the repo description "CALM's webpage", which
  appeared in every page title and link preview).
- `Gemfile` replaced with the standard `github-pages` + `webrick` one (the old one pointed at the template
  gemspec and failed under Bundler). GitHub Pages ignores it; it only affects local previews.
- Removed: `time-fmt-local.js` script tag (no page uses it; file kept), unused `.event-header` and
  `.event-thumbnail-img` CSS.
- Tests (2026-12-03), on a build made with the github-pages gem (Jekyll 3.10.0):
  build OK; `bundle exec jekyll serve` serves pages; 8 pages × 5 widths with no horizontal overflow;
  no broken internal links or anchors; 30/31 external links return 200 (LinkedIn answers 999 to scripts);
  axe-core 4.10 WCAG 2.1 A/AA + best practice: 0 violations on 8 pages at 1440 and 375; one h1 per page;
  aria-current correct; skip link works; visible focus on every tabbed element; FAQ opens by keyboard and
  Expand/Collapse all works; /pages/events.html redirects; deadline and form links match on Home,
  Participation and Announcements; no track wording, stale forms or placeholder text.
  Timeline scenarios rebuilt from the current code: 21/21 checks pass.
- Final review page (Phases 4 and 5): https://claude.ai/artifact/RijVdWZqDQmTrCUAmi1skg. Screenshots are in
  `calm_revamp_review/screenshots/phase5/`.
- Old committee photos: kept (decision 13). The 2022 short-link helper (`pages/redir.md`, `redir.js`,
  `_layouts/redir.html`) was deleted: its only mapping pointed to a page that never existed in this repo.
  The `/pages/events.html` redirect stays.
- CASA on LinkedIn added to the footer and to Resources, Community (Khyati, 2026-12-03).

## Phase log
- Phase 0: inspection only. Only this file and the branch were added.
- Phase 1: shared foundation, commit `0ef8d97`.
- Phase 2: homepage and timeline, commit `8ce6095` (review link added in a follow-up commit).
- Phase 3: Participation and Committee pages, commit `e920ffa` (review link added in a follow-up commit).
- Phase 4: Announcements, Resources and FAQs, plus Phase 3 feedback (photo crop, mentorship length).
- Phase 5: validation, cleanup and maintainer docs.
- Follow-up: AoE deadline, March–February cycle wording, past-research sentence removed.
- Follow-up 2: removed the 2022 redirect helper; added CASA on LinkedIn.
