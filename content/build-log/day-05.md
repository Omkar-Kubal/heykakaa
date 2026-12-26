---
day: 5
series: "Documenting the process"
title: "AGENTS.md and Skills: How I Brief an AI Coding Agent"
date: 2026-11-18
summary: "AGENTS.md holds the project rules and skills hold the steps for one job. This is how I split them before my coding agent touched the app."
reel_url: "https://www.instagram.com/hey.kakaa/reel/Df4vGQKqmME/"
cover_image: "/assets/day-05-cover.webp"
cover_alt: "Day 05 cover: Setting up my AI agents and skills."
cover_width: 1080
cover_height: 1920
tags: [agents-md, ai-coding, codex, build-in-public]
status: published
---

## Goal today

The project is set up. Before Codex writes any code, it needs to know what we are building and which decisions are already made.

## What I did

I wrote an `AGENTS.md` file for the project and picked three skills to go with it.

`AGENTS.md` is a project instruction file. The agent reads it every time. Mine covers:

- what the PRD and SRS are, and how to use them
- which decisions are already made
- which rules to follow on every task

A skill is a guide for one specific job. This app has three:

- one for designing Flutter screens
- one for testing on Android
- one for checking whether a feature works

## Decisions + why

**Rules in one place, steps in another.** `AGENTS.md` is the ground rules. A skill is the instruction guide for a particular job, and the agent opens it only when that job comes up. Keeping them apart makes each one short enough to keep correct.

**Write it before the code.** The app will grow over many sessions. The same rules in every session keep the work consistent.

## Docs / assets

- The PRD and SRS that `AGENTS.md` points to are explained in [Day 03](/build-log/day-3).
- [The PRD and SRS guide](/guides/app-prd-srs) has an outline you can reuse.
- The colours, type and icons it must follow come from [Day 04](/build-log/day-4).

## Learnings / blockers + Tomorrow

An agent with no brief guesses. A short file of decisions stops it from guessing the same thing twice. Next: [wireframes](/build-log/day-6).
