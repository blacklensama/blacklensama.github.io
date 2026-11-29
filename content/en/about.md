---
title: About this site
description: A minimal, open bilingual technical blog and a guide to its reading features.
translationKey: about
commentId: site-about
hideMeta: true
hiddenInRss: true
math: true
---

This is **blacklensama**'s personal technical blog, available in Chinese and English.

This page describes the site and demonstrates its typography. Articles will be published after review.

## Reading and discovery

Use the navigation to switch languages, search full text, or browse the archive and tags. Search covers the current language. The theme button switches between light and dark mode; on your first visit, the site follows your system preference.

Subscribe to the [English RSS feed](/en/index.xml) or [Chinese RSS feed](/index.xml) to receive new articles in your reader. The table of contents links to each section, and code blocks include a copy button.

## An open publishing workflow

The site uses Hugo and PaperMod, built automatically by GitHub Actions and hosted on GitHub Pages.

```mermaid
flowchart LR
    A[Markdown] --> B[GitHub]
    B --> C[GitHub Actions]
    C --> D[Hugo + PaperMod]
    D --> E[GitHub Pages]
```

Articles are stored as Markdown. Here is a syntax highlighting example:

```go
package main

import "fmt"

func main() {
    fmt.Println("Hello, world!")
}
```

## Mathematical typesetting

Articles support inline math such as \(E = mc^2\), as well as display equations:

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

## Comments and subscriptions

Giscus stores comments in this site's public GitHub Discussions. Sign in with GitHub to participate. The Chinese and English versions share one discussion. Please keep passwords, tokens, and other private information out of comments.

This site uses no ads or paid services. GoatCounter provides aggregate page visit and referral statistics. Public pages are open to search engines and AI search crawlers. Each platform decides whether to index them.
