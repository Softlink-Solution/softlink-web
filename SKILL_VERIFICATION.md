# Skill Verification Report

Date: 2026-11-30 · Platform: Windows · Agent: Devin Desktop

## Installation commands

```bash
npx -y skills add obra/superpowers
npx -y skills add anthropics/skills --skill frontend-design
npx -y skills add vercel-labs/agent-skills --skill vercel-react-best-practices
npx -y skills add vercel-labs/agent-skills --skill web-design-guidelines
```

Note: the spec requested `--skill react-best-practices`; the actual skill name in
vercel-labs/agent-skills is `vercel-react-best-practices`. No substitution was
made — this is the intended skill from the same repository.

## Verification

| Skill | Required status | Path | Verified |
|---|---|---|---|
| Superpowers | Installed and verified | `.agents/skills/` (17 sub-skills: brainstorming, writing-plans, executing-plans, test-driven-development, systematic-debugging, verification-before-completion, using-superpowers, etc.) | ✅ SKILL.md files read; `using-superpowers` loaded as governing workflow |
| Anthropic Frontend Design | Installed and verified | `.agents/skills/frontend-design/SKILL.md` | ✅ Read in full — applied to design decisions (hero, cards, typography, motion restraint) |
| Vercel React Best Practices | Installed and verified | `.agents/skills/vercel-react-best-practices/` (SKILL.md + AGENTS.md + rules/) | ✅ Read — applied: direct imports (no barrels), manualChunks for motion/icons, passive scroll listeners, derived state during render |
| Vercel Web Design Guidelines | Installed and verified | `.agents/skills/web-design-guidelines/` (SKILL.md + references/command.md) | ✅ Read — applied to accessibility audit checklist (focus states, aria, keyboard, reduced motion) |

## How skills are invoked in this environment

Skills live under `.agents/skills/` and are discovered by the agent's skill
tool (`skill` command, `source`/`path` scanning). Each SKILL.md is readable
directly. Superpowers skills are additionally listed in the session's
available-skills surface via the `skills` CLI shim.

## Versions / commits

- `skills` CLI fetched latest `main` of each repository at install time
  (2026-11-30). Security assessments reported by the installer:
  frontend-design — Safe / 0 alerts / Low Risk;
  vercel-react-best-practices — Safe / 0 alerts / Low Risk;
  web-design-guidelines — Safe / 0 alerts / Low Risk.
- web-design-guidelines pins upstream web-interface-guidelines @ 434b7f9
  (SHA-256 recorded inside its SKILL.md).
