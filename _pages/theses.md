---
title: "Theses of the group"
layout: textlay
sitemap: false
permalink: /theses/
---


# Theses

## PhD theses

<!-- #### Full list of theses of the group -->

<ul>
  {% for thesis in site.data.theses.PhD_theses %}
  <li><strong>{{ thesis.name | escape }}</strong> ({{ thesis.year }}) — {{ thesis.title | escape }}
    {% if thesis.link %}
    <a href="{% include https_url.html url=thesis.link %}">[View record]</a>
    {% endif %}
  </li>
  {% endfor %}
</ul>

## Master’s, Honours and bachelor’s theses

{% for year_group in site.data.theses.internships %}
<h3 id="year-{{ year_group.year }}">{{ year_group.year }}</h3>

<ul>
  {% for thesis in year_group.theses %}
  <li><strong>{{ thesis.name | escape }}</strong> — {{ thesis.title | escape }}
    {% if thesis.link %}
    <a href="{% include https_url.html url=thesis.link %}">[View record]</a>
    {% endif %}
  </li>
  {% endfor %}
</ul>
{% endfor %}
