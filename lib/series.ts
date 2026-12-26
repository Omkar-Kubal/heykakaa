export type SeriesVideo = {
  /** Same slug as the build log entry, the video in /public/videos and the cover in /public/series. */
  slug: string;
  label: string;
  title: string;
  date: string;
  phase: "Idea" | "Plan" | "Build" | "Launch";
  summary: string;
  seconds: number;
  transcript?: string;
};

export const seriesPhases = [
  { name: "Idea", text: "A problem worth an app" },
  { name: "Plan", text: "Documents, rules, wireframes" },
  { name: "Build", text: "From mascot to working screens" },
  { name: "Launch", text: "The hard parts, then the store" },
] as const;

export const seriesVideos: SeriesVideo[] = [
  {
    "slug": "introduction",
    "label": "Prologue",
    "title": "Not Day 1 yet.",
    "date": "2026-11-13",
    "phase": "Idea",
    "summary": "The story before the story: why I wanted to build a screen time app, and why I would film it.",
    "seconds": 75
  },
  {
    "slug": "day-1",
    "label": "Day 01",
    "title": "I’m building app #11 in public.",
    "date": "2026-11-14",
    "phase": "Idea",
    "summary": "Naming the problem: short videos eat the day, and nobody notices the number.",
    "seconds": 71
  },
  {
    "slug": "day-2",
    "label": "Day 02",
    "title": "Every app starts as an idea on paper.",
    "date": "2026-11-15",
    "phase": "Idea",
    "summary": "Putting the idea down on paper, and giving the build a home at heykakaa.com.",
    "seconds": 40
  },
  {
    "slug": "day-3",
    "label": "Day 03",
    "title": "Before any code: the PRD and SRS.",
    "date": "2026-11-16",
    "phase": "Plan",
    "summary": "Two documents that say what the app does, and what it must not do.",
    "seconds": 50
  },
  {
    "slug": "day-4",
    "label": "Day 04",
    "title": "Building my global kit.",
    "date": "2026-11-17",
    "phase": "Plan",
    "summary": "Colours, type and icons, decided once so every screen matches.",
    "seconds": 42
  },
  {
    "slug": "day-5",
    "label": "Day 05",
    "title": "Setting up my AI agents and skills.",
    "date": "2026-11-18",
    "phase": "Plan",
    "summary": "The rulebook and reusable skills my coding agent works from.",
    "seconds": 49,
    "transcript": "What is AGENTS.md, and what are skills? Hi, this is day 5 of me building apps, where I take you guys along with me in this app development process. Now that the project has been set up, I'm going to give my Codex some guidance using AGENTS.md. AGENTS.md is a project instruction file. It tells the agent what the PRD and SRS are and how to use them, which decisions we have already made, and which rules to follow every time. Skills are a guide for very specific jobs. For this app I have one for Flutter designing, one for Android testing and one for checking if the feature is working or not. The agent then uses the relevant skill when the task comes up. Think of AGENTS.md as the ground rules and skills as the instruction guide for a particular job. They help the work stay consistent as the app grows."
  },
  {
    "slug": "day-6",
    "label": "Day 06",
    "title": "Wireframes first. Pixels later.",
    "date": "2026-11-19",
    "phase": "Plan",
    "summary": "Rough screens for the daily count and the first-use flow.",
    "seconds": 70,
    "transcript": "Wireframes and mock-ups. Hi, this is day 6 of me building Android apps, where I take you guys along with me in this app development process. Yesterday I set up AGENTS.md and skills so that my coding agent knows what the project is about. Now I'm planning what the app will actually look like. I'm starting with wireframes. These are rough layouts that show where things go and how someone moves between screens. At this stage I'm focusing on questions like: can I find the daily count easily? Can I see the progress, or the settings? It's much easier to change these things before I spend time polishing the screens. After this, I'll start creating mock-ups based on these wireframes, with real typography, color schemes and icons. I've also been collecting inspiration from Pinterest, especially for spacing and simple ways to present the information. I'll use those references to explore ideas, then shape the screens according to my minimalistic style."
  },
  {
    "slug": "day-7",
    "label": "Day 07",
    "title": "My app’s mascot is a brain.",
    "date": "2026-12-06",
    "phase": "Build",
    "summary": "Numbers are easy to scroll past. A face isn’t. Meet the first Rook.",
    "seconds": 19,
    "transcript": "Rook is a little brain that changes expression as the daily count grows. A mascot gives the app a recognizable character and helps make the experience feel more personal. Each expression is about Rook's in-app progress. It isn't judging the user or making bold statements about health."
  },
  {
    "slug": "day-8",
    "label": "Day 08",
    "title": "The rulebook I give my AI.",
    "date": "2026-12-07",
    "phase": "Build",
    "summary": "I write the plan and the rules. An AI agent writes the code. I reject what’s wrong until it looks right.",
    "seconds": 34,
    "transcript": "The building starts. So far I've planned the app, put together the design direction and set up the project's instructions. Now I'll be handing all of those things to my Codex and the actual build begins. I'll work through the screens in this order: the splash screen, onboarding screen, home screen, progress screen, and settings screen. First I'll be asking Codex to build the UI so that I can see how the screen looks and fits together. Then I'll keep refining it with prompts until I get the desired outcome. Once all of this is done, I'll show you guys the first look of the app in the next video."
  },
  {
    "slug": "day-9",
    "label": "Day 09",
    "title": "The app that counts your Reels.",
    "date": "2026-12-08",
    "phase": "Build",
    "summary": "First look at Rooko: splash, onboarding, and the one permission it asks for.",
    "seconds": 23,
    "transcript": "Here's the first look of Rooko's app UI. The splash screen appears briefly when you open the app. It shows the identity of the app right from the start. Onboarding is the introduction for someone opening Rooko for the first time. It introduces Rook, guides you through a few questions and an app preview, and explains privacy and tracking permissions. I'll be showing more of the app in the next video."
  },
  {
    "slug": "day-10",
    "label": "Day 10",
    "title": "My home screen has one job.",
    "date": "2026-12-09",
    "phase": "Build",
    "summary": "Show one number: today’s Reels and Shorts. Everything else got cut.",
    "seconds": 19,
    "transcript": "My home screen has one job: show one number. How many Reels and Shorts you've watched today. That's it. Rook sits next to it and changes as the number climbs. I cut everything else. Charts live somewhere else. Can you guess how many you watch a day? Comment your guess."
  },
  {
    "slug": "day-11",
    "label": "Day 11",
    "title": "What does a week of Reels look like?",
    "date": "2026-12-10",
    "phase": "Build",
    "summary": "One bar per day, heavy days against light days. No shame streaks.",
    "seconds": 20,
    "transcript": "What does a week of scrolling actually look like? This is Progress in Rooko. Each day gets a bar. You see your heavy days, your light days, and how your week went. No streaks that shame you. Just the pattern, so you can pick one day to win back."
  },
  {
    "slug": "day-12",
    "label": "Day 12",
    "title": "The boring screens make or break an app.",
    "date": "2026-12-11",
    "phase": "Build",
    "summary": "Settings and Help, the screens nobody films. Plain words on every switch.",
    "seconds": 21,
    "transcript": "Nobody shows Settings. But this is where people quit an app. So in Rooko, every switch says what it does in plain words, and Help is two taps away. Have a feature idea? It opens an email straight to me, the one person who builds this."
  },
  {
    "slug": "day-13",
    "label": "Day 13",
    "title": "Counting Reels sounds easy. It isn’t.",
    "date": "2026-12-12",
    "phase": "Launch",
    "summary": "Swipe back, swipe forward, leave and return. Counting each one once was the hard part.",
    "seconds": 26,
    "transcript": "Counting Reels sounds easy, but it isn't. Swipe back, swipe forward, leave, then come back. Does that count once or three times? Instagram and YouTube update all the time. Rooko only counts on versions that I have tested, and it had to be right 98 of 100 times before the release. It's on the Play Store now for free. Tell me, what's your count?"
  },
  {
    "slug": "day-14",
    "label": "Day 14",
    "title": "What my app can’t see.",
    "date": "2026-12-13",
    "phase": "Launch",
    "summary": "Who you watch, what you watch, your messages. It only counts that a Reel went by.",
    "seconds": 16,
    "transcript": "An app that counts your Reels sounds creepy. So here's what Rooko can't see. Not who you watch, not what you watch, nor your messages. It counts that a Reel went by. That's it. No account, and the count stays on your phone."
  }
];

export const videoSrc = (slug: string) => `/videos/${slug}.mp4`;
export const videoCover = (slug: string) => `/series/${slug}.webp`;

export function shortDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}
