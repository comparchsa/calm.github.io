---
title: "Announcements"
layout: default
---

# Announcements

<p class="lede">News about CALM sign-ups and program cycles, newest first. Announcements are also
shared on CASA's <a href="https://forms.gle/NxxgVGAcVmFs5kRcA">Slack</a> and
<a href="https://x.com/CompArchSA">X</a> accounts.</p>

<!-- This page is generated from _data/announcements.yml. Edit that file, not this page. -->

{% include announcement.html more=false %}

## Past announcements

<p class="archive-note">These are kept as a record. Their sign-up forms are closed; for the current
cycle, see <a href="{{ '/pages/participate.html' | relative_url }}">Participation</a>.</p>

<ol class="news-list">
{%- for a in site.data.announcements %}
{%- if a.current == true -%}{%- continue -%}{%- endif %}
  <li class="news-item">
    <p class="news-meta"><time datetime="{{ a.date | date: '%Y-%m-%d' }}">{{ a.date | date: "%B %-d, %Y" }}</time>{% if a.label %} ({{ a.label }}){% endif %}</p>
    <h3>{{ a.title }}</h3>
    {{ a.body | markdownify }}
  </li>
{%- endfor %}
</ol>
