---
day: 14
series: "Documenting the process"
title: "What an App That Counts Your Reels Can’t See"
date: 2026-12-13
summary: "Not who you watch, not what you watch, not your messages. What Rooko sees, and what stays on your phone."
reel_url: "https://www.instagram.com/hey.kakaa/reel/Dg49qwXS1sL/"
cover_image: "/assets/day-14-cover.webp"
cover_alt: "Day 14 cover: What my app can’t see."
cover_width: 1080
cover_height: 1920
tags: [app-privacy, accessibility-permission, reels-counter, build-in-public]
status: published
---

## Goal today

Answer the obvious question: isn’t an app that counts your Reels creepy?

## What I did

I wrote down what Rooko can’t see:

- who you watch
- what you watch
- your messages

It counts that a Reel went by. There is no account, and the count stays on your phone.

## Decisions + why

**Say it before people ask.** Rooko uses Android’s Accessibility access, and that deserves a straight answer.

**Be exact.** The count stays on your phone. The app does use analytics and crash reporting, and the privacy policy covers those.

## Docs / assets

- [Rooko’s privacy policy](https://sites.google.com/view/rooko/home)
- [The Rooko page](/projects/rooko), with answers about Accessibility access

## Learnings / blockers + Tomorrow

If I can’t explain a permission in one sentence, I shouldn’t ask for it. Next: [what the app should cost](/build-log/day-15).
