{{- $slug := .File.ContentBaseName -}}
{{- if eq $slug "index" -}}
{{- $slug = path.Base (path.Dir .File.Path) -}}
{{- end -}}
---
title: '{{ replace $slug "-" " " | title }}'
date: '{{ .Date }}'
draft: true
description: ''
tags: []
translationKey: '{{ $slug }}'
math: false
---

<!-- Keep this draft until the owner explicitly approves publication. -->
