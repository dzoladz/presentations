---
# ====================================================================
# GLOBAL OPTIONS
# ====================================================================
theme: seriph
advanceDebounce: 300
colorSchema: auto
aspectRatio: 16/9
transition: slide-left
clickAnimation: fade-in
comark: true
favicon: images/favicon/favicon.png
contextMenu: true
wakeLock: true
pwa: false
overviewSnapshots: true
routerMode: history
selectable: false
record: true
presenter: true
htmlAttrs:
  dir: ltr
  lang: en
  
# ====================================================================
# Slides
# ====================================================================
title: Test Presentation
background: images/covers/Solaris1972.jpg
backgroundAlt: Solaris 1972
duration: 35min
info: false
author: Derek Zoladz
summary: This is the first presentation created with the newest template for Slidev.

# apply UnoCSS classes to the current slide
class: text-center

# SEO meta tags
seoMeta:
  ogTitle: Test Presentation
  ogDescription: Presentation slides for Test Presentation
  ogImage: images/covers/Solaris1972.jpg
  twitterCard: summary_large_image
  twitterTitle: Test Presentation
  twitterDescription: Presentation slides for Test Presentation
  twitterImage: images/covers/Solaris1972.jpg

# ====================================================================
# EXPORT OPTIONS
# https://sli.dev/guide/exporting.html
# ====================================================================
keywords: presentation,slides,slidev
browserExporter: true
download: true
exportFilename: presentation-slides
export:
  format: pdf
  timeout: 30000
  dark: false
  withClicks: false
  withToc: false

# ====================================================================
# CODE
# ====================================================================
lineNumbers: false
monaco: true

# ====================================================================
# FONTS | https://sli.dev/custom/config-fonts.html
# auto-imported from Google fonts
# ====================================================================
fonts:
 sans: Roboto
 serif: Roboto Slab
 mono: Fira Code

# ====================================================================
# DRAWING | https://sli.dev/guide/drawing.html
# ====================================================================
drawings:
  enabled: true
  persist: false
  presenterOnly: true
  syncAll: true

# ====================================================================
# EXTRAS
# https://sli.dev/guide/theme-addon.html#use-addon
# ====================================================================
addons: []
---

# Welcome to Test Presentation

The is the cover slide of the presentation

<div @click="$slidev.nav.next" class="mt-12 py-1" hover:bg="white op-10">
  Press Space for next page <carbon:arrow-right />
</div>

<div class="abs-br m-6 text-xl">
  <button @click="$slidev.nav.openInEditor()" title="Open in Editor" class="slidev-icon-btn">
    <carbon:edit />
  </button>
  <a href="https://github.com/slidevjs/slidev" target="_blank" class="slidev-icon-btn">
    <carbon:logo-github />
  </a>
</div>

<!--
The last comment block of each slide will be treated as slide notes. It will be visible and editable in Presenter Mode along with the slide. [Read more in the docs](https://sli.dev/guide/syntax.html#notes)
-->

---
transition: fade-out
---

# Slide 2