# Blog maintenance and publishing rules

## Scope and stack

- This public repository publishes https://blacklensama.github.io/ using Hugo + PaperMod, GitHub Actions and GitHub Pages. Keep all services free.
- Use the exact Hugo version in `.hugo-version`, `npm ci`, and the PaperMod commit pinned by the Git submodule. Do not edit files inside `themes/PaperMod`; extend the theme using `layouts/` and `assets/`.
- If `.codegraph/` exists, use CodeGraph before searching or reading code. Otherwise do not index it without the owner's request.

## Content and privacy

- Never commit private notes, credentials, access tokens, personal data, capture files, or unreviewed real articles. Ignored paths are convenience guards, not a security guarantee: inspect the complete staged diff before every commit.
- The owner must explicitly approve a real article for publication. Drafting or translating is not approval to publish. Keep unapproved work outside the public repository (`notes/`, `private/` or another local directory); `draft: true` prevents site publication but DOES NOT make committed source private.
- The initial `about.md` pages are site documentation and formatting demonstrations, not authored technical articles. Do not invent a biography, employer, expertise claims, article dates, or personal opinions.
- Public articles belong under `content/zh/posts/<slug>/index.md` and `content/en/posts/<slug>/index.md`. Only create the languages actually written or approved; do not invent a translation.
- Use UTF-8 Markdown, concise titles, a specific `description`, ISO 8601 dates with an explicit timezone, relevant `tags`, and a stable shared `translationKey` for translated versions. Use one slug per topic. Never alter a published slug without adding an alias redirect.
- New article archetypes default to `draft: true`. Change to `draft: false` only after explicit owner approval. Never enable drafts, future posts or expired posts in a production build.

## Writing features

- Use meaningful `##` and `###` headings for the automatic TOC. Always specify a code fence language (`go`, `python`, `bash`, etc.).
- Use fenced `mermaid` blocks for diagrams; rendering is detected automatically. Use `math: true` for equations, `\(...\)` for inline math, and `$$...$$` or `\[...\]` for display math. Single dollar signs are ordinary text.
- Comments are enabled by default. Translation pairs share a thread through `translationKey`; an explicit shared `commentId` can preserve a discussion if content paths change. Never publish API keys in Giscus configuration: repository/category IDs are public identifiers.
- Respect copyright and cite primary sources. Do not add analytics, ads, paid services, crawler blocks, or a custom domain without the owner's request.

## Validation and release

1. Run `npm ci`, `npm run build`, and `node scripts/check-output.mjs`. `hugo` must be on PATH.
2. Preview the production output with `npm run preview`; run `npm test`. Install the browser with `npx playwright install chromium` when missing.
3. When changing search, archive, RSS or tags, generate local fixtures with `npm run test:fixtures`; build a separate preview with `hugo --config hugo.toml,.qa/hugo.toml --buildDrafts --destination .qa/public --environment production`. Serve it with `node scripts/serve.mjs .qa/public 1314` and run tests with `BLOG_QA_FIXTURES=1` and `BLOG_TEST_URL=http://127.0.0.1:1314`. Keep `.qa/` ignored. Never upload this directory or pass draft flags in CI.
4. Verify both languages, mobile layout, theme persistence, search, TOC, code copy, Mermaid, math, Giscus, RSS, canonical URLs, Open Graph, sitemap and robots.txt after feature changes. Do not post test comments or discussions merely to test UI.
5. Review `git status`, `git diff --cached --check`, and `git diff --cached`. Stage only intended paths, never blanket-add unknown files. Exclude `public/`, `static/vendor/`, `node_modules/`, test output and machine-local settings.
6. Follow the owner's authorization for pushing and publishing. For approved changes, push to `main`, wait for **Build and deploy blog** to succeed, and check the public HTTPS URL. Use pull requests for work that needs review. Never force push or overwrite an existing site without explicit authorization.

## Deployment and maintenance

- `.github/workflows/pages.yml` builds PRs without deploying; approved pushes to `main` deploy automatically. The default cloud path uses GitHub's built-in `GITHUB_TOKEN` and the `github-pages` environment. Never enable paid runners or services.
- `BLOG_RUNNER` currently selects the repository-scoped Windows runner `blacklensama-blog-local` because GitHub rejected hosted jobs with a billing restriction. `BLOG_DEPLOY_MODE=branch` also avoids the account's exhausted artifact storage quota: verified output goes to `gh-pages` and GitHub Pages performs its native deployment. This needs the owner's Windows computer online and its GitHub CLI login active. The publishing helper uses that existing OS credential-store login; never copy tokens into source, logs, arguments, environment variables, or repository secrets. Never change billing settings or delete unrelated artifacts.
- After both account restrictions are resolved, deleting `BLOG_RUNNER` and `BLOG_DEPLOY_MODE` and switching Pages source back to **GitHub Actions** restores standard free cloud runners and artifact deployment.
- Never execute fork pull requests on the local runner; retain GitHub-hosted PR builds and the repository policy requiring workflow approval for all external contributors. Review all workflow changes before approval. Keep runner credentials and work directories outside this repository.
- In branch mode, GitHub Pages source is `gh-pages` at `/`; in the default artifact mode it is **GitHub Actions**. Keep generated output out of `main`, preserve exact asset bytes using the publishing helper's `.gitattributes`, and never edit the generated branch by hand. Preserve the account domain, HTTPS, absolute production `baseURL`, multilingual sitemap, Canonical and Open Graph metadata.
- `robots.txt` permits all crawlers. Keep public pages indexable in production. `llms.txt` is an optional discovery aid, not an indexing guarantee.
- Giscus requires a public repo, Discussions, and the Giscus GitHub App installed on this repository. Use Announcements to limit new discussion creation to maintainers and the app. Preserve `giscus.json` origin restrictions.
- Dependency upgrades must update lock files and action commit pins deliberately, then repeat build/browser checks. Preserve third-party license notices. Do not commit credentials or change global Git identity.
