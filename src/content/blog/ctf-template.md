---
title: CTF writeup template
description: Copy this file to start a CTF or forensics writeup. Drafts are hidden from the published site.
date: 2026-11-13
tags: [template, forensics]
draft: true
---

## Scenario

One short paragraph: what you were given and what the question was.

## Evidence

| Item | Type | SHA-256 |
| --- | --- | --- |
| `disk.E01` | disk image | `abc123...` |

## Analysis

Explain each step and why you took it. Inline tools look like `vol.py`, and commands go in blocks:

```bash
sha256sum disk.E01
mmls disk.E01
```

```python
from pathlib import Path

for path in Path("evidence").glob("*.pf"):
    print(path.name)
```

> Call out anything that surprised you or that you would do differently.

## Findings

1. What happened.
2. How you know.
3. What you could not prove.
