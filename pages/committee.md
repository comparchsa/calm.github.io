---
title: "Committee"
layout: default
---

# CALM Committee

<p class="lede">The CALM committee runs the program as part of the
<a href="https://www.sigarch.org/casa/">Computer Architecture Student Association (CASA)</a>:
it collects sign-ups, matches mentors and mentees, and stays in touch with participants
during each cycle.</p>

<!-- This page is generated from _data/committee.yml. Edit that file, not this page. -->

## Current committee

<ul class="directory">
{%- for m in site.data.committee.current %}
  <li class="directory-entry">
    {%- if m.photo %}
    <img class="directory-photo" src="{{ m.photo | relative_url }}" alt="Photo of {{ m.name }}" width="120" height="150">
    {%- endif %}
    <div class="directory-text">
      <p class="directory-name">{% if m.website %}<a href="{{ m.website }}">{{ m.name }}</a>{% else %}{{ m.name }}{% endif %}</p>
      {%- if m.role %}<p class="directory-role">{{ m.role }}</p>{% endif %}
      {%- if m.affiliation %}<p class="directory-affil">{{ m.affiliation }}</p>{% endif %}
    </div>
  </li>
{%- endfor %}
</ul>

## Past committee members

We thank everyone who has served on the CALM committee.

{% assign past = site.data.committee.past | sort: "sort" -%}
<ul class="name-list">
{%- for m in past %}
  <li>{{ m.name }}{% if m.years %} <span class="name-years">({{ m.years }})</span>{% endif %}</li>
{%- endfor %}
</ul>

## Join the committee

We are always looking for CALM committee members to help with the day-to-day work of running
a long-term mentoring program. If you can commit 1–2 hours a week to a role that involves
communicating with members of the computer architecture community, please email us at
[comparchsa@gmail.com](mailto:comparchsa@gmail.com).
