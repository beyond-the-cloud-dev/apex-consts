---
description: Free skills that teach AI coding agents how to use constants and add new ones for an object with Apex Consts.
aside: false
pageClass: ai-skills-page
---

# AI Skills

Skills are short guides for AI coding agents, such as Claude Code, Cursor, Codex and GitHub Copilot. This skill tells your agent how to use constants and add new ones for an object.

They are free and open source (MIT), like the library.

| Skill | What it helps with | Source |
| --- | --- | --- |
| `apex-consts` | Using constants and adding them for an object | [GitHub](https://github.com/beyond-the-cloud-dev/apex-consts/tree/main/skills/apex-consts) |

<llm-exclude>

<AiSkillExample />

</llm-exclude>

## Install

Run this in the root folder of your Salesforce project. You need Node.js.

```bash
npx skills add beyond-the-cloud-dev/apex-consts
```

The installer asks which agent you use and copies the files to the right folder.

You can also copy the folders from `skills` by hand: to `.claude/skills` for Claude Code, or to `.agents/skills` for Cursor, Codex and GitHub Copilot.

The skill does not install Apex Consts itself. For that, see [Installation](/installation).

## Try it

Ask your agent for something like this:

> Add constants for Case status and priority, and use them instead of the texts in CaseService.

The agent picks the right skill on its own. You don't need to name it.

## Update

```bash
npx skills update
```

## Something wrong or missing?

Open an [issue](https://github.com/beyond-the-cloud-dev/apex-consts/issues) or a pull request.

Need help with your project? [Talk to us](https://beyondthecloud.dev/contact?utm_source=apex-consts&utm_medium=docs&utm_campaign=ai-skills).
