---
name: little-car-puzzle-skill
description: |
  Build and maintain a kid-friendly interactive quiz web app with React + Vite + TypeScript + Tailwind.
  Use local question.txt as the single source of truth for levels, generate visual-first options,
  and ensure each question has matching animation context.
---

# Little Car Puzzle Skill

## Purpose
Use this skill when building or updating the interactive learning game in this repo.
The product target is preschool/early-elementary users: visual first, simple interactions, fast feedback.

## Stack and Runtime
- React + Vite + TypeScript
- Tailwind CSS + Framer Motion
- No router for MVP; app flow is state-based: `home -> level -> trophy`
- Windows terminal note: use `npm.cmd` commands if PowerShell blocks `npm`

## Core Product Rules
1. Show visuals before text whenever possible.
2. Question animation must match the question story (no generic placeholder scene).
3. Option set must be logically valid to the prompt.
4. Wrong answers should be retry-friendly (unless explicitly configured otherwise).
5. Avoid mixed datasets: one active source at a time.

## Single Source of Truth
- Primary level source: `question.txt`
- Generated output: `src/data/levels.ts`
- Do not manually merge old fallback levels into generated levels.

## Required Project Structure
- `src/components/layout/GameLayout.tsx`
- `src/components/ui/AudioButton.tsx`
- `src/constants/gameConfig.ts`
- `src/assets/sounds/`
- Existing game modules under `src/components/game`, `src/hooks`, `src/pages`, `src/types`

## Question Pipeline
1. Parse `question.txt` sections (`### n. title`) into level entries.
2. Extract prompt and canonical answer.
3. Infer:
   - `topic`: `color | shape | size | count`
   - `animationType`: `measure | count | sequence | temperature | force | shape | color | story`
4. Build options:
   - Include exactly one correct answer.
   - Distractors must be plausible and consistent with prompt numbers/entities.
5. Emit `Level[]` to `src/data/levels.ts`.
6. Reindex ids as `level-1..level-n` after any filtering/removal.

## Animation Mapping Rules
- Color questions: vehicle color variants should be visible in options.
- Size questions: visual size difference must be obvious.
- Count questions: use actual objects from prompt (orange/coconut/etc.), not unrelated symbols.
- Sequence questions: multi-step mode; user solves step 1 -> step 2 -> step 3.
- Shape/congruence questions: scene must show target object (for example airplane hole) and candidate shape context.

## UX Behavior Rules
- HomePage: clear single CTA (`Start Mission`).
- LevelPage: question card, animated scene, options, feedback, stars, progress.
- TrophyPage: completion summary and restart action.
- Audio button may be stubbed in MVP, but keep `onClick` interface.

## Config Rules (`src/constants/gameConfig.ts`)
Centralize:
- `starsPerLevel`
- `correctAnimationMs`
- `allowRetryAfterWrong`
- completion redirect behavior

## Quality Gates
Before finishing any change, run:
```bash
npm.cmd run build
```
If level generation changed, run:
```bash
npm.cmd run generate:levels
npm.cmd run build
```

## Acceptance Checklist
- App runs and pages flow correctly: `home -> level -> trophy`.
- No missing images/icons in options.
- No duplicated/contradictory options.
- Question story and animation are aligned.
- Removed questions are fully absent from generated dataset.
- Build passes without TS errors.

## Guardrails
- Do not use unrelated symbols (for example stars for orange counting) unless prompt explicitly asks stars.
- Do not keep legacy hard-coded sample questions after switching to `question.txt` mode.
- Do not ship scenes where key entities are hidden behind other layers.
- Do not change answer logic without checking option validity and prompt semantics.

## Quick Commands
```bash
npm.cmd install
npm.cmd run dev
npm.cmd run generate:levels
npm.cmd run build
```
