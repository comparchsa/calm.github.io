# Maintaining the CALM website

This is the website of the Computer Architecture Long-term Mentorship Program (CALM),
www.comparchmentoring.org. It is a [Jekyll](https://jekyllrb.com/) site hosted on
GitHub Pages. Almost every routine update is a change to one YAML file in `_data/`;
you should not need to edit HTML or CSS.

| To change… | Edit |
|---|---|
| Cycles, registration, sign-up forms, timeline, next milestone | `_data/program.yml` |
| Announcements (homepage and Announcements page) | `_data/announcements.yml` |
| Committee page | `_data/committee.yml` |
| Resources page | `_data/resources.yml` |
| Menu | `_data/navigation.yml` |
| Footer links | `_data/footer_links.yml` |
| Page text | `index.md` and `pages/*.md` |
| Contact email address | `email:` in `_config.yml` |
| Colours, fonts, spacing | the `:root` block at the top of `assets/css/style.scss` |

YAML tips: indentation is two spaces and matters; put text containing `:` or `–` in
quotes; write dates as `YYYY-MM-DD`. Never enter a guessed date to make something
look complete; leave it out until it is confirmed.

## 1. Update the annual program cycle

Each CALM cycle runs from March to the following February: sign-ups open around December,
matching happens around February, and mentorships start in March.

In `_data/program.yml`, under `cycles:`:

1. Copy the newest cycle block and paste it below. Change `id` (for example `"2028-29"`),
   `label` (`"CALM 2028–2029"`) and the milestones.
2. When the new cycle's sign-ups start, set `current_cycle: "2028-29"`. Home and
   Participation then show that cycle's registration.
3. Archive a finished cycle with `visible: false`. It disappears from the timeline but
   stays in the file as a record.

## 2. Update registration dates

In the cycle's `registration:` block, set `closes: 2028-01-15`. The closing date appears
automatically on Home, Participation and the current announcement. `closes_tz:` (for
example `"AoE"`, Anywhere on Earth) is shown after the date if set. Also update the
sign-ups milestone's `date_label` (for example `"Until Jan 15, 2028"`) and, if used, its
`end:` date.

## 3. Open and close registrations

`registration.status` is one of:

- `coming-soon`: "CALM 2028–2029 sign-ups coming soon." No form links.
- `open`: "sign-ups are open until …" with both form links.
- `closed`: "Sign-ups for … are closed." Form links disappear everywhere.

## 4. Change mentor and mentee form links

Set `mentor_form:` and `mentee_form:` in the cycle's `registration:` block. Every
sign-up link on the site comes from these two lines. Do not paste form links into page
text or announcements; old links left there look active after the forms close.

## 5. Update the homepage timeline

`timeline.mode: provisional` (the default) draws bars on an equal grid of `columns`
slots. Each milestone has `slot` (where it starts) and `span` (how many slots). Positions
show order, not exact duration. `here:` places the red "We are here" line (5 means the
start of slot 5).

Once dates are confirmed you can switch to `mode: dates`: set `axis_start`/`axis_end`
(first and last day of the months shown) and give milestones `start:`/`end:` dates. The
"We are here" line then follows today's date, and undated milestones are listed as
"Not yet scheduled" instead of being drawn.

Milestone fields: `title`, `short_title` (shown on narrow bars), `date_label` (free
text, shown on the bar and in Participation's key dates), `status`, `slot`, `span`,
optional `start`, `end`, `link` and `visible: false`.

## 6. Change milestone statuses

Set a milestone's `status:` to `completed`, `ongoing`, `open`, `upcoming`,
`coming-soon` or `closed`. Grey bars are completed or closed, solid blue bars are
ongoing or open, and dashed outlines are upcoming. Every bar also shows its status in
words. In dates mode, statuses follow the calendar; set `override:` to force one.

## 7. Update the next milestone

Edit `next_milestone:` at the top of `_data/program.yml` (`title`, `text`, `link`,
`link_text`). It is shown under the timeline.

## 8. Publish announcements

In `_data/announcements.yml`, add a new entry at the top and set `current: false` on the
previous one. The homepage shows the first entry with `current: true` (in CASA red), and
the Announcements page lists the rest as past announcements, newest first.

```yaml
- date: 2027-12-01
  cycle: "2028-29"
  label: "CALM 2028–2029"
  title: "CALM 2028–2029: Sign-ups are open"
  body: >-
    Mentor and mentee sign-up forms for CALM 2028–2029 are now live.
  current: true
  registration_cycle: "2028-29"   # adds the form links while registration is open
```

Write past announcements in the past tense and keep them; they are the program's record.

## 9. Add committee members

In `_data/committee.yml`, add an entry under `current:` with `name`, `role` (for
example Chair, Co-chair, Committee member), `affiliation`, and optional `website` and
`photo`. Photos go in `assets/img/committee-membs/` as a 3:4 portrait, about 300×400 px.
Remove location data from phone photos before adding them (for example, by exporting a
copy, or `exiftool -all= photo.jpg`).

## 10. Archive former committee members

Delete the person's entry under `current:` and add them under `past:` with their name
and `sort:` (last name, used for ordering). Optionally add `years: "2026–2028"`. Past
members are listed by name only, without photos.

## 11. Add resources

In `_data/resources.yml`, add an item under the right section:

```yaml
- name: "Name of the resource"
  url: "https://..."            # or /pages/... for a page on this site
  description: "One plain sentence on what it is."
  note: "Optional, e.g. that an article is historical."
```

Check that the link works first. Leave out `url` if a resource no longer has a working
page. A new section needs an `id`, a `title` and `items`.

## 12. Preview and build the website

You need Ruby (3.x) and Bundler. From the repository folder:

```sh
bundle install                 # first time only
bundle exec jekyll serve       # then open http://localhost:4000
```

`bundle exec jekyll build` writes the site to `_site/` without serving it. The
`Gemfile` uses the `github-pages` gem, so a local build uses the same Jekyll version
and plugins as GitHub Pages. Before pushing, check the pages you changed on a phone-width
window as well as a wide one.

## 13. Deploy using the existing workflow

GitHub Pages builds and publishes the `main` branch automatically; there is no separate
deploy step. Work on a branch, preview locally, then open a pull request into `main`.
Merging it publishes the site within a few minutes. The custom domain is set by the
`CNAME` file; do not remove or change it.

## Other notes

- Repository-only files (this guide, `README.md`, `docs/`, `script/` and others) are
  listed under `exclude:` in `_config.yml` so they are not published.
- `/pages/events.html` is a redirect page (`layout: redirect`, `redirect_to:`). Use the
  same two lines to redirect any page that moves.
- `assets/js/time-fmt-local.js` shows event times in the visitor's time zone. It is not
  loaded at the moment; add
  `<script src="{{ '/assets/js/time-fmt-local.js' | relative_url }}"></script>` to a page
  that needs it, and see `README.md` for the markup.
