---
title: "Publications | Quantum Fluids Group"
layout: publications
excerpt: Research papers from the Quantum Fluids Group. Browse highlights or filter the full list by year.
sitemap: false
permalink: /publications/
---
# Publications

[Browse all publications by year](#full-list-of-publications) or [find preprints on arXiv](https://arxiv.org/a/bradley_a_1).

## Group highlights

<div class="publication-highlights" markdown="0">
  {% for highlight in site.data.publications.highlights %}
    {% assign publi = site.data.publications.full_list_openalex | where: "title", highlight.title | first %}
    {% include publication_highlights.html %}
  {% endfor %}
</div>

## Full list of publications

[Back to highlights](#group-highlights)

<div markdown="0">
{% include publications_list.html %}
</div>
