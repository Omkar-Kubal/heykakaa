---
day: 13
series: "Documenting the process"
title: "Why Counting Reels Is Harder Than It Sounds"
date: 2026-12-12
summary: "Swipe back, swipe forward, leave and come back. Does that count once or three times? The hardest part of building Rooko."
reel_url: "https://www.instagram.com/hey.kakaa/reel/Dg2XFoPyHDS/"
cover_image: "/assets/day-13-cover.webp"
cover_alt: "Day 13 cover: Counting Reels sounds easy. It isn’t."
cover_width: 1080
cover_height: 1920
tags: [reels-counter, android-development, app-testing, build-in-public]
status: published
---

## Goal today

Count each Reel and Short once.

## What I did

I worked on the case that breaks a simple counter: you swipe back, swipe forward, leave the app and come back. It is one Reel, and a simple counter could say three.

Rooko is on the Play Store now, for free.

## Decisions + why

**Only tested versions.** Instagram and YouTube update all the time, and an update can change what Rooko sees. So it counts only on versions I have tested.

**A bar to pass.** It had to be right 98 times out of 100 before I released it.

**Still an estimate.** An app update or a missing signal can cause a missed or repeated item, and the Play listing says so.

## Docs / assets

- [Get Rooko from its page](/projects/rooko).

## Learnings / blockers + Tomorrow

The feature that sounds easiest took the most testing. Next: [what Rooko can’t see](/build-log/day-14).
