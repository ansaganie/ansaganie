# [Grilling] New projects, company mapping and AI credentials

Part of [Wayfinder Map](../MAP.md)

- **Type**: wayfinder:grilling (HITL)
- **Status**: completed
- **Assignee**: Ansagan Islamgali (HITL) & agent:wayfinder
- **Blocked by**: none

## Question

Which recent projects should the site and LinkedIn show, under what public names, and which company does each belong to? Which AI certifications, skills and tools go with them?

This repository is public. Never write a real client or project name here: use only the public name. Real names stay in the chat or in the gitignored `source/` folder.

## How it runs

1. The owner names and describes each recent project in their own words.
2. The agent asks follow-up questions in rounds until each project has every field below.
3. The agent drafts the copy in EN, and the owner approves it before RU and KK follow.

## To collect for each project

| Field | Goes to |
| --- | --- |
| Public name (not the client's name for it) | `projects[].title` |
| Company section and dates it belongs to | `experience[]` |
| What it does and who uses it | `projects[].summary` |
| The owner's own part, separate from the team's | `projects[].role`, `experience[].achievements` |
| Outcome, without time or speed-up figures (D2) | `projects[].impact` |
| Stack, including AI tools actually used | `projects[].technologies` |
| What must not be published | left out |

## Work this unblocks

- Remove the pet projects from `src/data/cv-{en,ru,kk}.json` and `README.md`.
- Add the new projects and map each one to its company section, on the site and on LinkedIn.
- Add the AI certifications, skills and tools, on LinkedIn first and then on the site (D12).
- Regenerate the PDFs and check that the CV still fits 2 pages.

## Decisions

Round 1 (2026-12-23):

- **Employment**: unchanged. Tengizchevroil, Jan 2024–Present, stays as on LinkedIn.
- **Public Names**: every client project gets one, including those already on the site. It reads as a description of the project in corporate wording, close to the real name but not the same. No brand-style or fictional names. Company names stay. Award citations are shortened so they don't quote real project names.
- **Pet projects**: remove Prices Monitor, GeoExploration and the Power BI visuals card, on the site and in `README.md`. The Power BI work is mentioned instead under the Tengizchevroil / AtyrauTechInvest role.
- **Certifications on the site**: Claude Certified Architect – Foundations, Gemini Agent Development, Gemini Deployment, Codex Solutions Practitioner and Codex Deployment Practitioner. Course badges stay on LinkedIn only.
- **AI skills**: a separate "AI" line about agentic development. Everyday tools: Claude Code, Copilot, Antigravity. Building agents: Claude Agent SDK.
- **New projects**: five, all described by the owner. Working titles: asset reconciliation, lifting and cargo scheduling, turnaround planning, security incidents, integrity alerts.

Round 2 (2026-12-23):

- **Company mapping**: all five new projects belong to the AtyrauTechInvest role (Jan 2024–Present).
- **Grouping**: turnaround planning, progress tracking and handover notes are one application package, so they share one card. The economic evaluation, shut-in and capacity tools from the Norsec Delta role also share one card.
- **Power BI**: one line under the AtyrauTechInvest role about helping Chevron teams extend open-source visuals. No GitHub link.
- **Security incidents**: leave the sign-in setup off the card.
- **AI**: also mention the "AI factory" way of working: refining requirements, specifications, task breakdown, unit and end-to-end tests, and custom skills, instructions and workflows for each project.
- **Confidentiality note**: the Projects section says that project names are changed.
- **OpenAI credential links** (public, checked 2026-12-23):
  - Codex Deployment Practitioner: https://www.credential.net/c84304c0-e6cc-4acb-a134-0dbe121451a4
  - Codex Solutions Practitioner: https://www.credential.net/a51cd0ea-f0f7-4352-bae0-7b18d75f6685

Round 3 (2026-12-23):

- **Draft**: the English copy is approved.
- **Lifting system stack**: .NET, Angular with Angular Material, Azure, and SQL Server with a separate SQL project instead of EF Core.
- **Turnaround planning**: a step-by-step request form, synced both ways with Oracle Primavera.
- **Certifications**: OpenAI Cyber Architect and Cyber Solutions Practitioner are added too. Claude Certified Architect – Foundations is the most important one, so it comes first and is linked in the Overview hero.
- **LinkedIn**: the six skill swaps, the six projects, the new role text and the renamed award are approved, with network notifications off.

## Resolution (2026-12-23)

- **Site**: six projects under Public Names replace the pet projects in EN, RU and KK. The AI skills line, eight certifications and the confidentiality note are added. The CV PDFs are regenerated and have 2 pages each.
- **LinkedIn**: seven certifications with files, six skill swaps, six projects, two role descriptions, two award texts and one sentence in About are updated.
- **LinkedIn order**: LinkedIn offers no way to reorder certifications and lists the newest entry first, so the Claude certification was added again and the old entry deleted. It now comes first. Certifications added later will push it down.
- **Not done**: the new LinkedIn projects have no dates.
