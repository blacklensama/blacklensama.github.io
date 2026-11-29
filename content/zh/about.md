---
title: 关于本站
description: 一个简洁、开放的双语技术博客，以及本站的阅读功能说明。
translationKey: about
commentId: site-about
hideMeta: true
hiddenInRss: true
math: true
---

这里是 **blacklensama** 的个人技术博客，提供中文和英文两个版本。

本页是站点说明与排版演示。正式文章将在确认后发布。

## 阅读与发现

使用导航栏切换语言、打开全文搜索，或通过归档和标签查找内容。搜索只检索当前语言。右上角的主题按钮可切换明暗模式，首次访问时跟随系统设置。

可以订阅 [中文 RSS](/index.xml) 或 [English RSS](/en/index.xml)，在阅读器中接收新文章。目录支持跳转到对应章节，代码块支持一键复制。

## 开放的发布流程

本站使用 Hugo 与 PaperMod，通过 GitHub Actions 自动构建并部署到 GitHub Pages。

```mermaid
flowchart LR
    A[Markdown] --> B[GitHub]
    B --> C[GitHub Actions]
    C --> D[Hugo + PaperMod]
    D --> E[GitHub Pages]
```

所有文章以 Markdown 保存。例如，下面是代码高亮的显示效果：

```go
package main

import "fmt"

func main() {
    fmt.Println("Hello, world!")
}
```

## 数学排版

文章支持行内公式，例如 \(E = mc^2\)，以及独立公式：

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

## 评论与订阅

评论由 Giscus 提供，数据存储在本站公开仓库的 GitHub Discussions 中。登录 GitHub 后即可参与；中英文版本共享同一条评论讨论。请勿在评论中发布密码、令牌或其他私人信息。

本站不使用广告或付费服务。GoatCounter 用于汇总页面访问和来源。搜索引擎与 AI 搜索爬虫可访问公开页面，是否收录由各平台决定。
