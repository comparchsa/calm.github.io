# CALM website

Source for www.comparchmentoring.org, the website of the Computer Architecture Long-term
Mentorship Program (CALM), an initiative of the
[Computer Architecture Student Association (CASA)](https://www.sigarch.org/casa/).

**To update the site, see [MAINTAINING.md](MAINTAINING.md).** Registration, the timeline,
announcements, the committee and resources are all edited in `_data/*.yml`. GitHub Pages
publishes the `main` branch automatically.

## Embedding a YouTube video

Used on the archived kickoff page (`pages/events/calm-kickoff.md`):

```
{% include start-embedded-yt.html %}
https://www.youtube.com/embed/VIDEO_ID
{% include end-embedded-yt.html %}
```

## Security policy

Read [SECURITY.md](SECURITY.md), and verify it with the
[GPG signature](assets/.signature/saketpublickey.asc).

## Credits

The site started from the [Simple Conf Website](https://suyashmahar.com/jekyll-conf-website/)
Jekyll template, based on the [Minimal theme](https://github.com/pages-themes/minimal)
(see [LICENSE](LICENSE)).
