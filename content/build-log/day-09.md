---
day: 9
series: "Documenting the process"
title: "First Look at Rooko, the App That Counts Your Reels"
date: 2026-12-08
summary: "A first look at Rooko’s splash screen and onboarding, and what the app explains before it asks for a permission."
reel_url: "https://www.instagram.com/hey.kakaa/reel/DgsONhDyBPU/"
cover_image: "/assets/day-09-cover.webp"
cover_alt: "Day 09 cover: The app that counts your Reels."
cover_width: 1080
cover_height: 1920
tags: [reels-counter, onboarding, app-ui, build-in-public]
status: published
---

## Goal today

Show the first working screens of Rooko.

## What I did

I recorded the first two things a new person sees.

**Splash.** It appears briefly when you open the app and shows its identity right from the start.

**Onboarding.** It introduces Rook, asks a few questions, shows a preview of the app, and explains privacy and the tracking permission.

## Decisions + why

**Explain first, ask second.** Rooko needs Android’s Accessibility access to notice that a Reel or Short went by. That is a big permission, so onboarding says what it is for before you decide.

**A short splash.** It is there to say hello, then get out of the way.

## Docs / assets

- See the finished screens on [the Rooko page](/projects/rooko).
- What Rooko can and can’t see is in [Day 14](/build-log/day-14).

## Learnings / blockers + Tomorrow

People decide whether to trust an app in the first minute, so this screen carries more than the others. Next: [the home screen](/build-log/day-10).
