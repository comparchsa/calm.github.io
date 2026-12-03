---
title: "Resources"
layout: default
---

# Resources

<p class="lede">Articles about CALM, mentoring material, recordings and links to the wider computer
architecture community.</p>

<!-- This page is generated from _data/resources.yml. Edit that file, not this page. -->

{% for sec in site.data.resources.sections %}
<h2 id="{{ sec.id }}">{{ sec.title }}</h2>
<ul class="resource-list">
{%- for r in sec.items %}
  <li>
    {%- if r.url -%}
    {%- assign first = r.url | slice: 0 -%}
    <a class="resource-name" href="{% if first == '/' %}{{ r.url | relative_url }}{% else %}{{ r.url }}{% endif %}">{{ r.name }}</a>
    {%- else -%}
    <span class="resource-name">{{ r.name }}</span>
    {%- endif %}
    {%- if r.description %}<br>{{ r.description }}{% endif %}
    {%- if r.note %}<br><span class="resource-note">{{ r.note }}</span>{% endif %}
  </li>
{%- endfor %}
</ul>
{% endfor %}

Is something missing? Email us at [comparchsa@gmail.com](mailto:comparchsa@gmail.com).
