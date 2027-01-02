export type AppId = "spend" | "tasks" | "rooko" | "nag" | "dog" | "rock" | "slot";

export type AndroidApp = {
  id: AppId;
  slug: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  schemaCategory: string;
  /** null until the app is live on Google Play. */
  playUrl: string | null;
  privacyUrl: string | null;
  heading: string;
  short: string;
  lineA: string;
  lineB: string;
  need: string;
  tag: string;
  status: string;
  price: string;
  priceNote: string;
  proName: string;
  proPrice: string;
  icon: string;
  fan: string[];
  shots: string[];
  tablets?: string[];
  facts: [string, string][];
  free: string[];
  pro: string[];
  highlights: [string, string][];
  releases: { version: string; date: string; notes: string[] }[];
  faq: [string, string][];
  description: { heading: string; text: string; items: string[] }[];
};

export const playDeveloperUrl = "https://play.google.com/store/apps/dev?id=6025681523096125279";

// Copied from the live Google Play listings on 2 January 2027. Update version, date and notes with each release.
export const androidApps: AndroidApp[] = [
  {
    "id": "spend",
    "slug": "syncspend",
    "name": "Sync Spend",
    "seoTitle": "Automatic Expense Tracker App for Android | Sync Spend",
    "seoDescription": "Sync Spend is an SMS based expense tracker for Android. Bank and UPI messages become expenses on your phone, with a monthly budget, charts and Notion sync.",
    "schemaCategory": "FinanceApplication",
    "playUrl": "https://play.google.com/store/apps/details?id=com.appylab.syncspend",
    "privacyUrl": "https://sites.google.com/view/sync-spend/home",
    "heading": "The automatic expense tracker that reads your bank SMS",
    "short": "Automatic expense tracker: bank SMS become expenses. Budget planner and charts.",
    "lineA": "Spends that",
    "lineB": "log themselves.",
    "need": "Where did my money go?",
    "tag": "Expense tracker",
    "status": "Live on Google Play",
    "price": "Free, Pro ₹49 to ₹199",
    "priceNote": "Pro comes as a monthly plan, a yearly plan or one lifetime purchase. Google Play shows the price for your country.",
    "proName": "Pro",
    "proPrice": "₹49 to ₹199",
    "icon": "/apps/syncspend/icon.webp",
    "fan": [
      "/apps/syncspend/s2.webp",
      "/apps/syncspend/s1.webp",
      "/apps/syncspend/s5.webp"
    ],
    "shots": [
      "/apps/syncspend/s1.webp",
      "/apps/syncspend/s2.webp",
      "/apps/syncspend/s3.webp",
      "/apps/syncspend/s4.webp",
      "/apps/syncspend/s5.webp",
      "/apps/syncspend/s6.webp",
      "/apps/syncspend/s7.webp",
      "/apps/syncspend/s8.webp"
    ],
    "facts": [
      [
        "Version",
        "5.1.1"
      ],
      [
        "Updated",
        "2 Jan 2027"
      ],
      [
        "Needs",
        "Android 8.0+"
      ],
      [
        "Downloads",
        "1,000+"
      ],
      [
        "Category",
        "Finance"
      ],
      [
        "Rated",
        "3+"
      ]
    ],
    "free": [
      "10 Auto Sync expenses",
      "Monthly budget with alerts",
      "Spending charts",
      "Notion sync, CSV and PDF export",
      "Encrypted backups"
    ],
    "pro": [
      "Unlimited Auto Sync",
      "Several accounts, each with its own currency",
      "Category limits and forecasts",
      "Reports for past months",
      "Five more colour themes"
    ],
    "highlights": [
      [
        "It fills itself",
        "A debit SMS arrives and the amount, merchant, category and payment method are saved."
      ],
      [
        "It stays on your phone",
        "SMS is read on the device and never uploaded. No bank login, no sign-up."
      ],
      [
        "It speaks up in time",
        "Set a monthly budget and get a nudge at 80% and again at 100%."
      ]
    ],
    "releases": [
      {
        "version": "5.1.1",
        "date": "2 Jan 2027",
        "notes": [
          "Fixed a crash when typing your PIN on the app lock screen.",
          "Fixed a crash after connecting Notion.",
          "Pro plans load again, so you can buy or restore Pro.",
          "Fixed an error that could stop the app opening after an update."
        ]
      },
      {
        "version": "5.0.2",
        "date": "26 Dec 2026",
        "notes": [
          "Measures how ads perform. Sync Spend can tell Meta when you install, open or buy Pro.",
          "Expenses and SMS are never sent to Meta.",
          "New Ad measurement switch in Settings turns it off."
        ]
      },
      {
        "version": "5.0.1",
        "date": "14 Dec 2026",
        "notes": [
          "Holiday sale on Pro.",
          "New opening animation."
        ]
      },
      {
        "version": "5.0.0",
        "date": "4 Dec 2026",
        "notes": [
          "Auto Sync for everyone, first 10 expenses free.",
          "Remembers categories for merchants you have used before."
        ]
      }
    ],
    "faq": [
      [
        "Does Sync Spend upload my SMS?",
        "No. SMS is read on your phone and never uploaded. You can turn Auto Sync off at any time."
      ],
      [
        "Does it work with UPI?",
        "Yes, when your bank sends a debit SMS for the payment. Some banks and message formats may not be recognised yet."
      ],
      [
        "Can I send expenses to Notion?",
        "Yes. You can sync them to your own Notion database, or export a CSV or PDF."
      ]
    ],
    "description": [
      {
        "heading": "",
        "text": "Sync Spend is the automatic expense tracker that logs your spending for you. Pay by card, bank transfer or mobile payment, and Auto Sync turns your bank's SMS alert into an expense. No typing.",
        "items": []
      },
      {
        "heading": "Auto sync: an expense tracker that fills itself",
        "text": "When a debit SMS arrives, Sync Spend saves the amount, merchant, category and payment method, then sends a quiet notification such as \"$12.40 at Corner Café added\". Merchants you have used before keep their category, so your spending tracker stays tidy without effort.",
        "items": [
          "Works with supported bank and card debit SMS",
          "No bank login, no linking accounts",
          "Your first 10 Auto Sync expenses are free"
        ]
      },
      {
        "heading": "Private by design",
        "text": "",
        "items": [
          "SMS is read on your phone and never uploaded",
          "No bank login and no sign-up",
          "Turn Auto Sync off at any time"
        ]
      },
      {
        "heading": "Budget planner and spending charts",
        "text": "",
        "items": [
          "Set a monthly budget and get alerts at 80% and 100%",
          "Monthly total and weekly bars on the home screen",
          "Daily spending chart and your highest-spend day",
          "See spending by payment method"
        ]
      },
      {
        "heading": "A simple expense manager for daily expenses",
        "text": "",
        "items": [
          "Add an expense from the home screen widget in one tap",
          "Type a familiar title and the last amount fills in",
          "Notes, tags, custom categories and payment methods",
          "Undo a deleted expense"
        ]
      },
      {
        "heading": "Bill and subscription tracker",
        "text": "Monthly and yearly subscriptions and bills add themselves when they are due.",
        "items": []
      },
      {
        "heading": "Your data, your way",
        "text": "",
        "items": [
          "Sync expenses to your own Notion database",
          "Export CSV or PDF reports for any date range",
          "Encrypted backups you can restore on a new phone"
        ]
      },
      {
        "heading": "150+ currencies",
        "text": "A money manager for home and travel: pick from more than 150 currencies, each with its symbol.",
        "items": []
      },
      {
        "heading": "Sync Spend Pro",
        "text": "",
        "items": [
          "Unlimited Auto Sync",
          "Multiple accounts, each with its own currency and budget",
          "Category limits, forecasts and reports for past months",
          "Five colour themes besides Monochrome"
        ]
      },
      {
        "heading": "",
        "text": "Pro is available as a monthly or yearly subscription, or a one-time lifetime purchase. Sync Spend is an expense tracker and budget planner in one: Auto Sync logs the spends, and you see where your money goes. Some banks or message formats may not be recognised yet.",
        "items": []
      }
    ]
  },
  {
    "id": "tasks",
    "slug": "synctasks",
    "name": "SyncTasks",
    "seoTitle": "To Do List and Daily Planner App with Widgets | SyncTasks",
    "seoDescription": "SyncTasks is a free to do list and daily planner for Android with widgets, reminders and voice add. No account needed. Print a receipt of what you finished.",
    "schemaCategory": "ProductivityApplication",
    "playUrl": "https://play.google.com/store/apps/details?id=com.appylab.synctasks",
    "privacyUrl": "https://sites.google.com/view/synctask/home",
    "heading": "A to do list and daily planner that prints your wins",
    "short": "To do list, daily planner and reminders with widgets. No account needed.",
    "lineA": "Plan it.",
    "lineB": "Finish it.",
    "need": "What do I do next?",
    "tag": "To do list and planner",
    "status": "Live on Google Play",
    "price": "Free, Pro ₹79 once",
    "priceNote": "Pay once. No subscription. Google Play shows the price for your country.",
    "proName": "Pro",
    "proPrice": "₹79 once",
    "icon": "/apps/synctasks/icon.webp",
    "fan": [
      "/apps/synctasks/s2.webp",
      "/apps/synctasks/s1.webp",
      "/apps/synctasks/s4.webp"
    ],
    "shots": [
      "/apps/synctasks/s1.webp",
      "/apps/synctasks/s2.webp",
      "/apps/synctasks/s3.webp",
      "/apps/synctasks/s4.webp",
      "/apps/synctasks/s5.webp",
      "/apps/synctasks/s6.webp",
      "/apps/synctasks/s7.webp",
      "/apps/synctasks/s8.webp"
    ],
    "facts": [
      [
        "Version",
        "2.1.1"
      ],
      [
        "Updated",
        "30 Dec 2026"
      ],
      [
        "Needs",
        "Android 7.0+"
      ],
      [
        "Downloads",
        "1,000+"
      ],
      [
        "Category",
        "Productivity"
      ],
      [
        "Rated",
        "3+"
      ]
    ],
    "free": [
      "Tasks, calendar and folders",
      "Reminders and repeating tasks",
      "Home screen widgets",
      "Voice add",
      "3 receipts each week"
    ],
    "pro": [
      "Unlimited receipts",
      "Full Insights: what slips, and when"
    ],
    "highlights": [
      [
        "Say it, saved",
        "Type a task or speak it, then pick today, tomorrow, morning or evening in one tap."
      ],
      [
        "A receipt for your day",
        "Print everything you finished, add a photo or a doodle, and share it."
      ],
      [
        "No account at all",
        "Tasks live on your phone and work offline."
      ]
    ],
    "releases": [
      {
        "version": "2.1.1",
        "date": "30 Dec 2026",
        "notes": [
          "After you finish a number of tasks, Google may ask you to rate SyncTasks. It never changes how the app works."
        ]
      },
      {
        "version": "2.0.0",
        "date": "17 Dec 2026",
        "notes": [
          "New look and smoother motion.",
          "Print a receipt of what you finished.",
          "Rewards and Insights.",
          "New home screen widgets.",
          "Voice add, gentle reminders and soft haptics."
        ]
      }
    ],
    "faq": [
      [
        "Do I need an account?",
        "No. There is no sign-up, and SyncTasks works offline."
      ],
      [
        "Which widgets are there?",
        "Your next task, a brain dump, a calendar page, a month of wins, and today’s progress."
      ],
      [
        "Where are my tasks stored?",
        "Only on your device. Uninstalling the app or clearing its data deletes them."
      ]
    ],
    "description": [
      {
        "heading": "",
        "text": "SyncTasks is a simple to do list and daily planner that helps you plan your day, remember what matters and see what you got done. No account. No sign up. Your tasks are stored on your phone and work offline.",
        "items": []
      },
      {
        "heading": "Plan your day",
        "text": "",
        "items": [
          "Today view that shows only what needs you now",
          "Calendar with your whole month at a glance",
          "Upcoming and overdue tasks in one place",
          "Folders, tags and priority to keep work, home and health apart"
        ]
      },
      {
        "heading": "Add tasks in seconds",
        "text": "",
        "items": [
          "Type a task, or speak it",
          "Pick today, tomorrow, morning or evening in one tap",
          "Add from a home screen widget, app shortcut or Quick Settings tile",
          "One tap call, message or email buttons on tasks"
        ]
      },
      {
        "heading": "Never forget",
        "text": "",
        "items": [
          "Task reminders and notifications",
          "Repeating tasks for habits and routines",
          "Subtasks to break big work into small steps"
        ]
      },
      {
        "heading": "Home screen widgets",
        "text": "",
        "items": [
          "One thing: your next task, one tap to finish",
          "Brain dump: speak or type a task",
          "Calendar page: today's date and checklist",
          "Month of wins: a square for every productive day",
          "Progress: today's tasks at a glance"
        ]
      },
      {
        "heading": "Finish and feel it",
        "text": "",
        "items": [
          "Print a receipt of everything you completed, add a photo or a doodle, and share it",
          "Set a reward on a task and enjoy it when you finish",
          "Insights show your progress and streak"
        ]
      },
      {
        "heading": "SyncTasks Pro",
        "text": "Pay once. No subscription.",
        "items": [
          "Unlimited receipts (the free app includes 3 each week)",
          "Full Insights: what slips, and when"
        ]
      },
      {
        "heading": "",
        "text": "Good to know: tasks are saved on this device only. Uninstalling the app or clearing its data deletes them. Use SyncTasks as your to do list, task manager, daily planner, reminder app or checklist. Plan it. Finish it.",
        "items": []
      }
    ]
  },
  {
    "id": "rooko",
    "slug": "rooko",
    "name": "Rooko",
    "seoTitle": "Reels and Shorts Counter App for Android | Rooko",
    "seoDescription": "Rooko counts the Instagram Reels and YouTube Shorts you watch each day, helps you stop doomscrolling, and takes you straight to the creators you like.",
    "schemaCategory": "LifestyleApplication",
    "playUrl": "https://play.google.com/store/apps/details?id=com.heykakaa.rooko",
    "privacyUrl": "https://sites.google.com/view/rooko/home",
    "heading": "The Reels and Shorts counter for people who doomscroll",
    "short": "See how many Reels & Shorts you watch each day. Set a daily limit with Pro.",
    "lineA": "Your thumb scrolls.",
    "lineB": "Rooko counts.",
    "need": "How many Reels was that?",
    "tag": "Reels and Shorts counter",
    "status": "Live on Google Play",
    "price": "Free, Pro ₹50 to ₹200",
    "priceNote": "Pro comes as a monthly plan, a yearly plan or one lifetime purchase. Any free trial is shown in the app before you buy.",
    "proName": "Pro",
    "proPrice": "₹50 to ₹200",
    "icon": "/apps/rooko/icon.webp",
    "fan": [
      "/apps/rooko/s2.webp",
      "/apps/rooko/s1.webp",
      "/apps/rooko/s4.webp"
    ],
    "shots": [
      "/apps/rooko/s1.webp",
      "/apps/rooko/s2.webp",
      "/apps/rooko/s3.webp",
      "/apps/rooko/s4.webp",
      "/apps/rooko/s5.webp",
      "/apps/rooko/s6.webp",
      "/apps/rooko/s7.webp"
    ],
    "facts": [
      [
        "Version",
        "2.0.1"
      ],
      [
        "Updated",
        "28 Dec 2026"
      ],
      [
        "Works with",
        "Instagram, YouTube"
      ],
      [
        "Ads",
        "None"
      ],
      [
        "Category",
        "Productivity"
      ],
      [
        "Rated",
        "3+"
      ]
    ],
    "free": [
      "One daily count for Reels and Shorts",
      "Rook, whose eyes follow your count",
      "Day and week progress",
      "Floating counter",
      "Pause for payment apps"
    ],
    "pro": [
      "Daily count limit",
      "Sleep routine",
      "Creator shelf",
      "Hashtag shelf",
      "YouTube shelf"
    ],
    "highlights": [
      [
        "One honest number",
        "Every Reel and Short you pass today, with each app’s share."
      ],
      [
        "The feed pauses, not the app",
        "At your limit Rooko pauses Reels and Shorts. Messages, search and profiles keep working."
      ],
      [
        "It can’t see what you watch",
        "No feed videos, images, audio or text are saved. Your history stays on your phone."
      ]
    ],
    "releases": [
      {
        "version": "2.0.1",
        "date": "28 Dec 2026",
        "notes": [
          "After several days of use, Google Play may ask once for a rating."
        ]
      },
      {
        "version": "2.0.0",
        "date": "15 Dec 2026",
        "notes": [
          "Pause Rooko for payment and banking apps from Quick Settings.",
          "New logo, and a new look for Rook."
        ]
      },
      {
        "version": "1.0.0",
        "date": "8 Dec 2026",
        "notes": [
          "First release on Google Play."
        ]
      }
    ],
    "faq": [
      [
        "Can Rooko block Reels and Shorts?",
        "Rooko Pro can pause the Reels and Shorts feeds it recognises, at a daily limit or during your sleep routine. It never blocks the whole app."
      ],
      [
        "Is the count exact?",
        "Counts are estimates. An app update or a missing feed signal can cause missed or repeated items."
      ],
      [
        "Why does it need Accessibility access?",
        "To recognise the Reels and Shorts feeds so it can count and pause them. You give consent first and can turn it off at any time."
      ]
    ],
    "description": [
      {
        "heading": "",
        "text": "Rooko is a free Reels counter and Shorts counter for Instagram and YouTube. A pair of eyes reacts as your number climbs, and charts show your day and week. With Rooko Pro, set a daily limit or a bedtime, and Rooko pauses the feed while messages and search keep working.",
        "items": []
      },
      {
        "heading": "Scroll with purpose (Rooko Pro)",
        "text": "",
        "items": [
          "Creator shelf: keep the Instagram creators who inspire you in one place. Tap one and land on their profile, not in the Reels feed.",
          "Hashtag shelf: save the hashtags you use for ideas, from recipes to design to workouts, and jump straight to them.",
          "YouTube shelf: save the channels, videos, and playlists you learn from, or search YouTube, and open them directly instead of Shorts."
        ]
      },
      {
        "heading": "Guardrails against doomscrolling (Rooko Pro)",
        "text": "",
        "items": [
          "Daily count limit: decide how many Reels and Shorts you allow yourself each day. When you reach it, Rooko pauses recognized Reels and Shorts feeds in Instagram and YouTube until midnight. Changed your mind? Unblock for today in one tap.",
          "Sleep routine: set a weekly bedtime schedule, and Rooko pauses Reels and Shorts feeds during it so late-night scrolling does not eat your sleep. Cancel tonight's pause at any time."
        ]
      },
      {
        "heading": "",
        "text": "Rooko only pauses the short-video feed. It never blocks the whole app, so messages, search, profiles, and long videos keep working.",
        "items": []
      },
      {
        "heading": "Free: see your scrolling habit",
        "text": "",
        "items": [
          "One daily count of Reels and Shorts across Instagram and YouTube, with each app's share.",
          "Rook, a pair of eyes whose expression changes as your count grows.",
          "Progress: Day view with an hourly chart, and Week view with your highest day and daily totals.",
          "An optional floating counter that shows today's count right over the feed.",
          "Pause Rooko from Quick Settings before using a payment or banking app, then turn it back on in Android Settings."
        ]
      },
      {
        "heading": "Rooko Pro",
        "text": "Rooko Pro is a monthly or yearly subscription, or a one-time lifetime purchase, through Google Play. Prices and any free trial are shown in the app before you buy. Manage or cancel a subscription in Google Play at any time. Counting, Progress, Rook, and the floating counter stay free, and Rooko never shows ads.",
        "items": []
      },
      {
        "heading": "How it works",
        "text": "Shelves open Instagram or YouTube directly and need no special access. To count and pause feeds, Rooko uses Android Accessibility, with your consent, to recognize Instagram Reels and YouTube Shorts feeds. It explains this access before opening system settings, and you can turn it off at any time. Pauses work only on feeds Rooko recognizes, which depends on your installed app version, and each pause tool asks for separate consent. The floating counter needs Android's separate “Display over other apps” permission.",
        "items": []
      },
      {
        "heading": "What the numbers mean",
        "text": "Counts are estimates. App updates, device behavior, or unavailable feed signals can cause missed or repeated items. Observed feed time is approximate and does not establish video playback or attention.",
        "items": []
      },
      {
        "heading": "Privacy",
        "text": "Your count history and shelves stay on your device. Rooko does not save feed videos, images, audio, or readable feed text. It uses Firebase for technical analytics and crash reports, RevenueCat to confirm Rooko Pro purchases, and checks a signed detector list online. Privacy Policy: https://sites.google.com/view/rooko/home",
        "items": []
      },
      {
        "heading": "Need help? omkarkubal@protonmail.com",
        "text": "",
        "items": []
      }
    ]
  },
  {
    "id": "nag",
    "slug": "nagbird",
    "name": "Nagbird",
    "seoTitle": "Nagging Reminder and Push-Up Alarm App | Nagbird",
    "seoDescription": "Nagbird is a nagging reminder app and alarm for Android. It keeps ringing until you prove the task is done with a photo, push-ups, sums, a barcode or steps.",
    "schemaCategory": "ProductivityApplication",
    "playUrl": "https://play.google.com/store/apps/details?id=com.heykakaa.nagbird",
    "privacyUrl": "https://sites.google.com/view/nagbird",
    "heading": "The nag reminder app that wants proof",
    "short": "Reminder app with alarm that keeps ringing until you prove the task is done.",
    "lineA": "It rings until you",
    "lineB": "prove it.",
    "need": "I swipe my reminders away.",
    "tag": "Nag reminder and alarm",
    "status": "Live on Google Play",
    "price": "Free, Pro ₹49 to ₹199",
    "priceNote": "₹49 a month, ₹139 a year or ₹199 once, in India. Google Play shows the price for your country.",
    "proName": "Pro",
    "proPrice": "₹49 to ₹199",
    "icon": "/apps/nagbird/icon.webp",
    "fan": [
      "/apps/nagbird/s2.webp",
      "/apps/nagbird/s1.webp",
      "/apps/nagbird/s7.webp"
    ],
    "shots": [
      "/apps/nagbird/s1.webp",
      "/apps/nagbird/s2.webp",
      "/apps/nagbird/s3.webp",
      "/apps/nagbird/s4.webp",
      "/apps/nagbird/s5.webp",
      "/apps/nagbird/s6.webp",
      "/apps/nagbird/s7.webp",
      "/apps/nagbird/s8.webp"
    ],
    "facts": [
      [
        "Version",
        "1.0.2"
      ],
      [
        "Updated",
        "28 Dec 2026"
      ],
      [
        "Needs",
        "Android 7.0+"
      ],
      [
        "Ads",
        "Contains ads"
      ],
      [
        "Category",
        "Productivity"
      ],
      [
        "Rated",
        "3+"
      ]
    ],
    "free": [
      "2 active nags",
      "Photo and push-up proofs",
      "Streaks, quests and the flock",
      "7 days of history",
      "Emergency stop, always"
    ],
    "pro": [
      "Unlimited nags",
      "All 5 proofs: sums, scan and walk too",
      "Savage mode",
      "Full history",
      "Home screen widgets"
    ],
    "highlights": [
      [
        "Five kinds of proof",
        "A photo, push-ups, sums, a barcode or real steps. Then it goes quiet."
      ],
      [
        "Pick how rude it gets",
        "Gentle, Cheeky or Savage. Turn on the talking rooster to hear it out loud."
      ],
      [
        "There is a way out",
        "Stuck in a meeting? Type the emergency sentence. That is never locked behind Pro."
      ]
    ],
    "releases": [
      {
        "version": "1.0.2",
        "date": "28 Dec 2026",
        "notes": [
          "Nagbird may now ask you to rate it on Google Play. It asks once, after your fifth proved nag."
        ]
      },
      {
        "version": "1.0.1",
        "date": "26 Dec 2026",
        "notes": [
          "New purchase system for Nagbird Pro.",
          "New switch in Settings to turn usage statistics on or off.",
          "Clearer monthly price on the yearly plan."
        ]
      },
      {
        "version": "1.0.0",
        "date": "25 Dec 2026",
        "notes": [
          "Hello from Nagbird. Set a task, pick your proof, and the bird keeps ringing until it is done."
        ]
      }
    ],
    "faq": [
      [
        "Can it make me do push-ups to stop the alarm?",
        "Yes. Choose push-ups as the proof and the camera counts your reps."
      ],
      [
        "Are my photos uploaded?",
        "No. Photos are checked on your phone."
      ],
      [
        "What if I really can’t do the task?",
        "Type the emergency sentence and the alarm stops. It is always free."
      ]
    ],
    "description": [
      {
        "heading": "",
        "text": "Most reminders ring once. You swipe, you forget, and the task is still there tomorrow. Nagbird works differently. Pick a task, pick a time and pick the proof. When the alarm goes off, a very judgmental rooster keeps coming back until you show that the job is done.",
        "items": []
      },
      {
        "heading": "How it works",
        "text": "",
        "items": [
          "Add a task, such as \"Drink water\" or \"Work out\"",
          "Choose the time and the days it repeats",
          "Choose the proof",
          "When it rings, do the task and prove it. Then it goes quiet"
        ]
      },
      {
        "heading": "Pick your proof",
        "text": "",
        "items": [
          "Photo: show a glass of water, your desk, your shoes, a made bed and more",
          "Push-ups: the camera counts your reps",
          "Sums: solve them to stop the alarm (Pro)",
          "Scan: scan a barcode or QR code you chose, like the one on your toothpaste (Pro)",
          "Walk: take real steps to get moving (Pro)"
        ]
      },
      {
        "heading": "A task reminder that does not give up",
        "text": "Set it to ring non-stop, or to go quiet and return every 3, 5 or 10 minutes. Use it as a daily reminder for water, workouts, study time and chores, or as a wake up alarm that gets you out of bed.",
        "items": []
      },
      {
        "heading": "Choose how hard it pushes",
        "text": "",
        "items": [
          "Gentle: \"Ready when you are.\"",
          "Cheeky: \"Third reminder. I have time.\"",
          "Savage: \"It is 7:12. Up. Now.\" (Pro)"
        ]
      },
      {
        "heading": "",
        "text": "Turn on the talking rooster and it says your task out loud.",
        "items": []
      },
      {
        "heading": "Make it a game",
        "text": "",
        "items": [
          "Keep a daily streak and build better habits",
          "Finish daily quests and earn seeds",
          "Land a hit on the weekly boss, the Rotten Rooster, with every proof",
          "Hatch a flock of 12 birds and dress up your nagger"
        ]
      },
      {
        "heading": "See where you slip",
        "text": "Your proof rate, your streak, how fast you answer, and which tasks you keep dodging.",
        "items": []
      },
      {
        "heading": "Stuck in a meeting?",
        "text": "There is always a way out. Type the emergency sentence and the alarm stops. This is never locked behind Pro.",
        "items": []
      },
      {
        "heading": "Private by design",
        "text": "",
        "items": [
          "No account needed",
          "Photos are checked on your phone and are not uploaded",
          "No accessibility access and no drawing over other apps",
          "Anonymous crash and usage statistics only. No task names, no photos"
        ]
      },
      {
        "heading": "Free and Pro",
        "text": "Free includes 2 active nags, photo and push-up proofs, streaks, quests, the flock and 7 days of history. Nagbird Pro adds unlimited nags, all 5 proofs, your full history, Savage mode and home screen widgets. Choose monthly, yearly or a one-time lifetime purchase. Monthly and yearly plans renew until you cancel them in Google Play.",
        "items": []
      },
      {
        "heading": "For a reliable alarm",
        "text": "Some phones stop background apps to save battery. Nagbird checks your settings and shows you what to allow, so your reminders ring on time. Nagbird is a reminder app, not a medical device. It gives no medical advice. Made by an indie developer. Ideas and bug reports are welcome from Settings, under Help & feedback. Set one nag for the thing you keep putting off. The bird will take it from there.",
        "items": []
      }
    ]
  },
  {
    "id": "dog",
    "slug": "dog-on-couch",
    "name": "Dog on Couch",
    "seoTitle": "Cute Pomodoro and Study Timer App | Dog on Couch",
    "seoDescription": "Dog on Couch is a cute Pomodoro and study timer for Android. Press Start and a sleepy dog naps until you finish. Free, no ads, no account.",
    "schemaCategory": "ProductivityApplication",
    "playUrl": "https://play.google.com/store/apps/details?id=com.heykakaa.dogoncouch",
    "privacyUrl": "https://sites.google.com/view/dog-on-couch",
    "heading": "A cute Pomodoro timer with a very sleepy dog",
    "short": "Cute focus timer for study & work. Stay focused with a sleepy Pomodoro dog.",
    "lineA": "You focus.",
    "lineB": "The dog naps.",
    "need": "I can’t sit down and focus.",
    "tag": "Pomodoro focus timer",
    "status": "Live on Google Play",
    "price": "Free, Pro ₹129 once",
    "priceNote": "No ads, no account and no subscription. You win bones from quests, or pay ₹129 once in India for Lifetime Pro. Google Play shows the price for your country.",
    "proName": "Lifetime Pro",
    "proPrice": "₹129 once",
    "icon": "/apps/dog-on-couch/icon.webp",
    "fan": [
      "/apps/dog-on-couch/s4.webp",
      "/apps/dog-on-couch/s1.webp",
      "/apps/dog-on-couch/s3.webp"
    ],
    "shots": [
      "/apps/dog-on-couch/s1.webp",
      "/apps/dog-on-couch/s2.webp",
      "/apps/dog-on-couch/s3.webp",
      "/apps/dog-on-couch/s4.webp",
      "/apps/dog-on-couch/s5.webp",
      "/apps/dog-on-couch/s6.webp"
    ],
    "facts": [
      [
        "Version",
        "2.0.0"
      ],
      [
        "Updated",
        "28 Dec 2026"
      ],
      [
        "Needs",
        "Android 7.0+"
      ],
      [
        "Ads",
        "None"
      ],
      [
        "Category",
        "Productivity"
      ],
      [
        "Rated",
        "3+"
      ]
    ],
    "free": [
      "Focus timer with your own length",
      "Daily and weekly quests that win bones",
      "Collect dogs and chairs",
      "Home screen widgets",
      "Focus stats and streaks"
    ],
    "pro": [
      "Every dog and seat unlocked",
      "No waiting for bones",
      "Restore it free on a new phone"
    ],
    "highlights": [
      [
        "One tap to start",
        "Set your minutes, press Start, and a dog curls up on the chair until you are done."
      ],
      [
        "Quests for bones",
        "Finish daily and weekly quests to win bones. Spend them on new dogs and new chairs."
      ],
      [
        "No pause button",
        "Hold to cancel. There is nothing else to fiddle with."
      ]
    ],
    "releases": [
      {
        "version": "2.0.0",
        "date": "28 Dec 2026",
        "notes": [
          "Daily and weekly quests that win you bones, on a new Rewards page.",
          "Lifetime Pro, a one-time purchase that unlocks every dog and seat.",
          "Bone prices and rewards have changed to match the quests."
        ]
      },
      {
        "version": "1.0.0",
        "date": "23 Dec 2026",
        "notes": [
          "First release: a Pomodoro timer where your dog naps on the couch while you focus."
        ]
      }
    ],
    "faq": [
      [
        "Is it a good study timer?",
        "It was made for homework, revision, deep work and reading. You set the length of each session."
      ],
      [
        "Does it ring with the screen off?",
        "Yes. You get a notification when the timer ends, even with the screen off."
      ],
      [
        "Is it free?",
        "Yes. Lifetime Pro is an optional one-time purchase. There are no ads and no subscription."
      ]
    ],
    "description": [
      {
        "heading": "",
        "text": "Dog on Couch is a cute Pomodoro timer and focus timer that helps you study, work and stay focused. Press Start, and a sleepy dog curls up on the chair until your session is done.",
        "items": []
      },
      {
        "heading": "A cozy pomodoro focus timer",
        "text": "",
        "items": [
          "Set your own focus length",
          "Start a focus session in one tap",
          "Get a notification when the timer ends, even with the screen off",
          "Add home screen widgets for a quick start",
          "Hold to cancel, with no pause button to tempt you"
        ]
      },
      {
        "heading": "A study timer that rewards you",
        "text": "Finish daily and weekly quests to win bones. Spend them to collect cute dogs and unlock new chairs, including a tire bed.",
        "items": []
      },
      {
        "heading": "Lifetime Pro (optional)",
        "text": "One payment unlocks every dog and seat, with no waiting for bones. Restore it free on a new phone.",
        "items": []
      },
      {
        "heading": "Track your focus time",
        "text": "Build a study habit with simple stats:",
        "items": [
          "Minutes focused today",
          "Your last 7 days",
          "Day streak and best streak"
        ]
      },
      {
        "heading": "Who is it for?",
        "text": "",
        "items": [
          "Students: study timer for homework, revision and exam prep",
          "Work: productivity timer for deep work, coding and writing",
          "Readers: reading timer for one more chapter",
          "Procrastinators: a gentle way to get started"
        ]
      },
      {
        "heading": "Why Dog on Couch?",
        "text": "",
        "items": [
          "Calm, hand-drawn art",
          "No ads",
          "No account",
          "No subscription"
        ]
      },
      {
        "heading": "",
        "text": "If you like cozy apps, cute dogs and the Pomodoro technique, make your next study session with Dog on Couch.",
        "items": []
      }
    ]
  },
  {
    "id": "rock",
    "slug": "hard-as-rock",
    "name": "Hard as Rock",
    "seoTitle": "Rolling Rock Slingshot Game, Offline | Hard as Rock",
    "seoDescription": "Hard as Rock is a 3D slingshot and rolling rock game for Android. 5 worlds, 100 stages and 10 giant bosses, all playable offline.",
    "schemaCategory": "GameApplication",
    "playUrl": "https://play.google.com/store/apps/details?id=com.heykakaa.hardasrock",
    "privacyUrl": "https://sites.google.com/view/hard-as-rock",
    "heading": "A rolling rock slingshot game you can play offline",
    "short": "Slingshot a rolling rock downhill and smash everything. Offline, no forced ads.",
    "lineA": "Pull. Aim.",
    "lineB": "Let go!",
    "need": "I just want to smash something.",
    "tag": "Slingshot rolling game",
    "status": "Live on Google Play",
    "price": "Free, extras ₹19 to ₹149",
    "priceNote": "Free to play, with no forced ads. You can choose to watch an ad for an extra reward. Extras, including a No Ads pack, are optional and cost ₹19 to ₹149 per item in India. Google Play shows the price for your country.",
    "proName": "Extras",
    "proPrice": "₹19 to ₹149",
    "icon": "/apps/hard-as-rock/icon.webp",
    "fan": [
      "/apps/hard-as-rock/s2.webp",
      "/apps/hard-as-rock/s1.webp",
      "/apps/hard-as-rock/s4.webp"
    ],
    "shots": [
      "/apps/hard-as-rock/s1.webp",
      "/apps/hard-as-rock/s2.webp",
      "/apps/hard-as-rock/s3.webp",
      "/apps/hard-as-rock/s4.webp",
      "/apps/hard-as-rock/s5.webp",
      "/apps/hard-as-rock/s6.webp",
      "/apps/hard-as-rock/s7.webp",
      "/apps/hard-as-rock/s8.webp"
    ],
    "facts": [
      [
        "Version",
        "1.1.0"
      ],
      [
        "Updated",
        "28 Dec 2026"
      ],
      [
        "Needs",
        "Android 10+"
      ],
      [
        "Ads",
        "Only if you choose"
      ],
      [
        "Category",
        "Action game"
      ],
      [
        "Rated",
        "3+"
      ]
    ],
    "free": [
      "All 5 worlds and 100 stages",
      "10 giant bosses",
      "Daily challenge and weekly tracks",
      "Endless mode",
      "Offline play"
    ],
    "pro": [
      "Diamond packs",
      "Skin and trail packs",
      "No Ads pack: same rewards, no ad to watch"
    ],
    "highlights": [
      [
        "One finger",
        "Pull back, aim, let go and steer. Slam the ground to break what stands in your way."
      ],
      [
        "Everything breaks",
        "Crates, towers, walls and dominoes. Every smash builds the combo."
      ],
      [
        "39 skins",
        "A beach ball, a disco ball, a dragon egg, a burger. Each has its own small power."
      ]
    ],
    "releases": [
      {
        "version": "1.1.0",
        "date": "28 Dec 2026",
        "notes": [
          "Choose to watch an ad for extra rewards, like x3 coins, an extra chest or a diamond. There are no forced ads."
        ]
      },
      {
        "version": "1.0.1",
        "date": "27 Dec 2026",
        "notes": [
          "New, smoother icons and buttons.",
          "Sharper 3D picture on phones and in the menus."
        ]
      },
      {
        "version": "1.0.0",
        "date": "26 Dec 2026",
        "notes": [
          "First release: 5 worlds, 100 stages and 10 giant bosses."
        ]
      }
    ],
    "faq": [
      [
        "Can I play it offline?",
        "Yes. Every stage works without internet."
      ],
      [
        "Are there ads?",
        "There are no forced ads. You watch one only when you choose to, for an extra reward. The No Ads pack gives the same rewards without one."
      ],
      [
        "How big is the game?",
        "5 worlds, 100 stages and 10 bosses, plus an Endless mode for distance records."
      ]
    ],
    "description": [
      {
        "heading": "",
        "text": "Hard as Rock is a rolling rock game with a slingshot. Pull back, launch your rock downhill and smash crates, towers and walls. 100 stages, 10 giant bosses, offline play and no forced ads. Launch your rock, steer it down the track and crash into crates, towers, walls and dominoes. Hit ramps, ride loops, skip over water and slam down at the right moment. Every smash builds your combo, and every run earns coins for a stronger slingshot and a tougher rock.",
        "items": []
      },
      {
        "heading": "Slingshot, roll, smash",
        "text": "",
        "items": [
          "Easy one-finger controls: pull, aim, launch and steer",
          "Smash hundreds of objects and chain huge combos",
          "Slam the ground to break what stands in your way",
          "Upgrade your slingshot and rock to roll farther"
        ]
      },
      {
        "heading": "5 worlds, 100 stages",
        "text": "",
        "items": [
          "Roll through a quarry, a sunny harbour, a fiery forge, a carnival and a frozen mountain",
          "Find ramps, loops, water towers, collapsing bridges and split paths",
          "Beat 10 giant bosses, from Old Grumble to the Comet Colossus"
        ]
      },
      {
        "heading": "Collect rocks and skins",
        "text": "",
        "items": [
          "Start with chalk and grow to granite, obsidian, diamond and starstone",
          "Collect 39 skins: beach ball, disco ball, dragon egg, burger, galaxy and more",
          "Every skin has its own small power",
          "Fill your trophy room"
        ]
      },
      {
        "heading": "Boosters",
        "text": "",
        "items": [
          "Magnet pulls in coins",
          "Rocket blasts your rock forward",
          "Hammer smashes what is ahead"
        ]
      },
      {
        "heading": "Come back every day",
        "text": "",
        "items": [
          "Daily challenge and weekly event tracks",
          "Three quests a day and chests to open",
          "Race the ghost of your own best run",
          "Endless mode for long distance records"
        ]
      },
      {
        "heading": "Play offline",
        "text": "No internet? No problem. You can play every stage offline. Sign in to Google Play Games to save your progress online. There are no forced ads: you watch an ad only when you choose to, for an extra reward. If you like slingshot games, rolling ball games or smash games, this rock is for you. How far can you roll?",
        "items": []
      }
    ]
  },
  {
    "id": "slot",
    "slug": "dayslotter",
    "name": "Dayslotter",
    "seoTitle": "Day Planner for Your Free Time, Coming Soon | Dayslotter",
    "seoDescription": "Dayslotter is a day planner for Android that finds the gaps in your calendar and fits your tasks in. Coming soon to Google Play.",
    "schemaCategory": "ProductivityApplication",
    "playUrl": null,
    "privacyUrl": "https://sites.google.com/view/dayslotter",
    "heading": "A daily planner that shows your free time",
    "short": "Day planner that finds the gaps in your calendar and fits your tasks in.",
    "lineA": "See your",
    "lineB": "free time.",
    "need": "When can I fit this in?",
    "tag": "Day planner",
    "status": "Coming soon",
    "price": "Coming soon",
    "priceNote": "You pay once. There are no subscriptions and nothing else to buy.",
    "proName": "One payment",
    "proPrice": "Pay once",
    "icon": "/apps/dayslotter/icon.webp",
    "fan": [
      "/apps/dayslotter/s2.webp",
      "/apps/dayslotter/s1.webp",
      "/apps/dayslotter/s3.webp"
    ],
    "shots": [
      "/apps/dayslotter/s1.webp",
      "/apps/dayslotter/s2.webp",
      "/apps/dayslotter/s3.webp",
      "/apps/dayslotter/s4.webp",
      "/apps/dayslotter/s5.webp",
      "/apps/dayslotter/s6.webp",
      "/apps/dayslotter/s7.webp",
      "/apps/dayslotter/s8.webp"
    ],
    "tablets": [
      "/apps/dayslotter/t1.webp",
      "/apps/dayslotter/t2.webp",
      "/apps/dayslotter/t3.webp",
      "/apps/dayslotter/t4.webp"
    ],
    "facts": [
      [
        "Status",
        "Coming soon"
      ],
      [
        "Category",
        "Productivity"
      ],
      [
        "Works on",
        "Phones and tablets"
      ],
      [
        "Ads",
        "None"
      ],
      [
        "Internet access",
        "None"
      ],
      [
        "Account",
        "None"
      ]
    ],
    "free": [],
    "pro": [
      "Your day, week and month with the gaps",
      "A to do list with reminders and repeating tasks",
      "Three home screen widgets",
      "No subscription, no ads, no tracking"
    ],
    "highlights": [
      [
        "See your free time",
        "The time you have left today sits at the top of the screen, and every gap shows its length."
      ],
      [
        "Drag a task into a gap",
        "Gaps that are too short are marked before you let go."
      ],
      [
        "Stays on your phone",
        "It reads your calendar and never changes it. The app has no internet access."
      ]
    ],
    "releases": [],
    "faq": [
      [
        "Can I get it now?",
        "Not yet. Dayslotter is coming soon to Google Play."
      ],
      [
        "Does it change my calendar?",
        "No. It can read your calendar but never change it."
      ],
      [
        "Which calendars does it work with?",
        "Calendars that are synced to your phone, such as Google Calendar."
      ],
      [
        "Is it a subscription?",
        "No. You pay once, and there is nothing else to buy."
      ]
    ],
    "description": [
      {
        "heading": "",
        "text": "Dayslotter is a daily planner that shows the free time in your calendar, so you can see where your tasks fit. Most calendar apps show when you are busy. This day planner shows when you are free. It reads the calendars already on your phone, adds up the time you have left today, and lets you drag each task into a gap.",
        "items": []
      },
      {
        "heading": "See your free time",
        "text": "",
        "items": [
          "The time you have left today, at the top of the screen",
          "Your day as a page of hours, with the length of every gap",
          "A weekly planner and a month view that show which days have room"
        ]
      },
      {
        "heading": "Plan your day",
        "text": "",
        "items": [
          "Hold a task and drag it into any gap that is long enough",
          "Gaps that are too short are marked before you let go",
          "Type it once: \"Gym 45 min friday 6pm\" sets the day, time and length",
          "Undo a move with one tap"
        ]
      },
      {
        "heading": "A to do list with a place in your day",
        "text": "",
        "items": [
          "Keep a task list, then give each task a time slot",
          "Repeating tasks for routines, with steps and notes",
          "A reminder for each task: mark it done, wait 10 minutes, or move it to the next gap",
          "An optional morning summary of your free time"
        ]
      },
      {
        "heading": "On your home screen",
        "text": "",
        "items": [
          "Three widgets: your day, what is next, and add a task"
        ]
      },
      {
        "heading": "Private by design",
        "text": "",
        "items": [
          "Your calendar stays on your phone. The app has no internet access",
          "It can read your calendar but never change it",
          "No account, no ads, no tracking"
        ]
      },
      {
        "heading": "Good for time blocking",
        "text": "If you plan with time blocking, or just want to know whether a task fits between two meetings, Dayslotter does the counting for you. Use it as a schedule planner for work, study or home.",
        "items": []
      }
    ]
  }
];

export function findApp(slug: string): AndroidApp | undefined {
  return androidApps.find((app) => app.slug === slug);
}

export function withPlayStoreAttribution(href: string, placement: string): string {
  try {
    const url = new URL(href);
    if (url.hostname !== "play.google.com") return href;

    const referrer = new URLSearchParams({
      utm_source: "heykakaa",
      utm_medium: "website",
      utm_campaign: "android_apps",
      utm_content: placement,
    });
    url.searchParams.set("referrer", referrer.toString());
    return url.toString();
  } catch {
    return href;
  }
}
