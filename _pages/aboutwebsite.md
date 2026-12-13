---
title: "About the website | Quantum Fluids Group"
layout: textlay
excerpt: "How to adapt this Jekyll website for another research group."
sitemap: false
permalink: /aboutwebsite
---
# About this website

We use [Jekyll](https://jekyllrb.com/) to turn Markdown pages and research group data into a static website. The design builds on the [Allan Group website](https://github.com/allanlab/allanlab), [Bootstrap](https://getbootstrap.com/) and [Bootswatch](https://bootswatch.com/).

## Adapt the site for your research group

1. Fork the [website repository](https://github.com/AshtonSBradley/ashtonsbradley.github.io) and clone your copy.
2. Set your group name, contact details and website address in `_config.yml` and `_data/admin/settings.yml`. Replace the domain in `CNAME` and remove or replace the analytics tags before publishing.
3. Edit the homepage in `_pages/home.md` and the navigation links in `_data/navigation.yml`. Research topics and news stories live in `collections`. Team members, publications and funding details live in `_data`.
4. Replace the photographs, illustrations and downloads with your own material. Check which files are included in the public build.

## Preview and publish

Follow the [Jekyll installation guide](https://jekyllrb.com/docs/installation/), then run `bundle install` and `bundle exec jekyll serve` in your project directory. Open `http://localhost:4000` in a browser to preview the site.

Run `JEKYLL_ENV=production bundle exec jekyll build` and publish the contents of `_site`. The search index is generated during the build. If you use a host other than Vercel, configure the response headers from `vercel.json` on your host.
