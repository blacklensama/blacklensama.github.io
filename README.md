# blacklensama's technical blog

Live: **https://blacklensama.github.io/** · [English](https://blacklensama.github.io/en/)

Hugo + PaperMod, hosted on GitHub Pages. Public repository, standard GitHub-hosted Actions runners, Giscus, Mermaid and KaTeX; no paid services or analytics.

## Local development

Install Git, Node.js 24 or newer and the Hugo version in `.hugo-version`. On the original Windows machine, Hugo and GitHub CLI are installed under `%LOCALAPPDATA%\Programs\blog-tools` and added to the user PATH. Restart the terminal if needed.

```sh
git clone --recurse-submodules https://github.com/blacklensama/blacklensama.github.io.git
cd blacklensama.github.io
npm ci
npm run dev
```

`npm run dev` serves drafts on loopback for local review. `npm run build` excludes drafts, future posts and expired posts. Mermaid and KaTeX bundles/fonts are self-hosted; Giscus loads only on pages with comments enabled.

## Write and publish

Read [AGENTS.md](AGENTS.md) before changing content. Never put private notes or unapproved real articles in this public repository, even with `draft: true`. Draft front matter only controls the generated website; GitHub source remains public.

Create approved content under `content/zh/posts/<slug>/index.md` and, when available, `content/en/posts/<slug>/index.md`. Share the same `translationKey`. Use `hugo new content zh/posts/<slug>/index.md` to start from the draft archetype, but keep unapproved writing outside the public repository.

```yaml
---
title: "An approved title"
date: "2026-11-27T12:00:00+08:00"
draft: true
description: "A concise summary for search and social previews."
tags: [engineering]
translationKey: "stable-topic-key"
math: false
---
```

After the owner approves publication, set `draft: false`, validate locally and push the approved change to `main`. GitHub Actions builds and deploys automatically. A pull request builds without deploying.

### Current runner configuration

The account's GitHub-hosted jobs were rejected by GitHub with a billing/spending-limit message; artifact uploads were also rejected because the account's artifact storage quota was exhausted. No billing settings were changed and no paid service was enabled. As a free fallback, repository variable `BLOG_RUNNER` selects the repository-scoped Windows runner `blacklensama-blog-local`, and `BLOG_DEPLOY_MODE=branch` publishes verified output to `gh-pages`. GitHub Pages then performs its native deployment. **Automatic publishing currently requires the original Windows computer to be on and the runner online.** The published website remains available when the computer is off.

The runner is installed outside this repository under `%LOCALAPPDATA%\Programs\blog-tools\actions-runner`. The Windows login startup shortcut is named `blacklensama blog runner.lnk`. Branch publication uses the owner's existing GitHub CLI login in the OS credential store; no token is committed or saved as a repository secret. Keep that login active. Fork pull requests use GitHub-hosted runners; all external contributors require workflow approval. Review workflow changes before granting approvals.

When both account restrictions are resolved, delete the repository variables `BLOG_RUNNER` and `BLOG_DEPLOY_MODE`, switch Settings > Pages > Source to **GitHub Actions**, and run the workflow. This restores the standard free `ubuntu-latest` runner and artifact-based deployment. Then remove the local runner and its login startup shortcut if no longer needed.

## Verification

```sh
npm run build
node scripts/check-output.mjs
npx playwright install chromium
npm run preview
# In a second terminal:
npm test
```

To test the live deployment, set `BLOG_TEST_URL=https://blacklensama.github.io` before `npm test`. Browser checks read the public Giscus interface without posting comments. Draft-only search/tag/archive checks use the ignored `.qa/` directory as described in AGENTS.md.

## URLs and configuration

- Chinese: `/`; English: `/en/`.
- Search: `/search/`, `/en/search/`; archive: `/archives/`, `/en/archives/`; tags: `/tags/`, `/en/tags/`.
- RSS: `/index.xml`, `/en/index.xml`; sitemap: `/sitemap.xml`; crawler aid: `/llms.txt`, `/en/llms.txt`.
- `hugo.toml`: languages, navigation, SEO and public Giscus IDs.
- `giscus.json`: allowed comment origins. Translations share a discussion by `translationKey` or `commentId`.
- `.hugo-version`: pinned Hugo; `package-lock.json`: pinned npm dependencies; `themes/PaperMod`: pinned upstream submodule.

The initial site contains only site documentation. Article lists, tags and article RSS remain empty until approved articles are published. Search and AI crawlers are allowed; discovery and indexing remain at each platform's discretion.

## Credits and licenses

[Hugo](https://gohugo.io/), [PaperMod](https://github.com/adityatelange/hugo-PaperMod), [Mermaid](https://github.com/mermaid-js/mermaid), [KaTeX](https://github.com/KaTeX/KaTeX), and [Giscus](https://giscus.app/) retain their upstream licenses. Bundled dependency license notices ship with the static assets. No blanket license is granted to future original article content.
