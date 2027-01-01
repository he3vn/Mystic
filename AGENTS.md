# Mystic project instructions

## Project

This repository is a fan-made Lord of Mysteries website. It is a static web project built with HTML, CSS, and browser JavaScript. The main entry points are `index.html`, `style.css`, and `app.js`; related pages and content live in `pathways/` and `characters/`, with visual assets in `images/` and fonts in `fonts/`.

## Work autonomously

- For each user prompt, work continuously for up to 25 minutes of active work toward the requested outcome. Do not stop early just to report progress or ask whether to continue.
- Within that time, inspect the relevant code, implement the requested change, fix issues you discover that block or undermine it, and review the result. If the requested change is already complete, identify and implement a useful, clearly in-scope improvement in the same area.
- Make reasonable implementation decisions without asking the user to approve routine, reversible code and design changes. Ask only when a required choice cannot be inferred, an action is destructive or external, or essential information is missing.
- At the 25-minute limit, stop making changes and give a concise report of what is complete, what remains, and any blockers. Do not interpret this as permission to keep modifying files after the limit.
- Never claim a feature works or verification passed unless you actually checked it. If a check cannot be run, state that clearly.

## Project conventions

- Preserve the site's Lord of Mysteries identity and existing visual language. Keep additions relevant to the site's pages, reading experience, lore navigation, accessibility, responsive layout, or maintainability.
- Inspect nearby code and existing patterns before editing. Prefer focused changes that fit the current plain HTML, CSS, and JavaScript setup; do not add a framework or dependency without a concrete need.
- Keep pages usable on mobile and desktop, semantic where practical, and accessible with keyboard navigation, clear labels, and adequate contrast.
- Avoid fabricated lore or misleading claims. Reuse the project's existing content and assets when extending the site.
- Do not overwrite unrelated user changes. Review `git status` before broad edits and preserve work already present in the working tree.
- After changes, use the most relevant available verification: inspect the diff and, when feasible, open or serve the page and check browser behavior. This repository currently has no package manifest or test script, so do not invent test commands.
