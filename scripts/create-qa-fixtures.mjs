import { cp, mkdir, writeFile } from 'node:fs/promises';

// All test content stays in the ignored .qa directory; never copy it to production.
await mkdir('.qa', { recursive: true });
await cp('content', '.qa/content', { recursive: true });
await writeFile('.qa/hugo.toml', `[languages.zh]\ncontentDir = '.qa/content/zh'\n[languages.en]\ncontentDir = '.qa/content/en'\n`);
for (const lang of ['zh', 'en']) {
  await mkdir(`.qa/content/${lang}/posts`, { recursive: true });
  await writeFile(`.qa/content/${lang}/posts/qa-fixture.md`, `---
title: "QA fixture ${lang}"
date: 2026-11-27T12:00:00+08:00
draft: true
tags: [qa-verification]
translationKey: qa-fixture
description: "Local-only browser verification content."
---

## Search verification

needlefulltext2026 测试专用词条，仅用于本地验证。

## Second heading

This fixture must never be published.
`);
}
console.log('Created ignored draft fixtures under .qa/content.');
