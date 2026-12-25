---
title: Give it to your AI tool
description: A skill file, a ready prompt and machine readable docs for Claude Code, Cursor and similar tools.
---

So that your tool takes icons from the set instead of drawing its own.

## Install the skill

```sh
npx terzicon skill
```

This writes `.claude/skills/terzicon/SKILL.md` for Claude Code. If you use another tool, add the same file to its rules.

## A prompt that works

```text
Set up our icons to match our brand. Site: example.com, sector: cosmetics.
List what the icons in the project mean, search the set once, replace the ones that match.
Leave the ones without a match as they are and tell me.
```

## Addresses for tools to read

- [`/llms.txt`](https://terzicon.designedbyburak.com/llms.txt): a short index of the docs
- [`/llms-full.txt`](https://terzicon.designedbyburak.com/llms-full.txt): all docs in one file
- [`/icons.json`](https://terzicon.designedbyburak.com/icons.json): names, meanings and states of every icon

The commands `search`, `list`, `get` and `adapt` print JSON with `--json`.

## Rules given to the tool

- Do not redraw icons or take them from another set.
- Ask for all icons of a task in one search, separated by commas.
- Do not invent an icon you cannot find; say that it is missing.
