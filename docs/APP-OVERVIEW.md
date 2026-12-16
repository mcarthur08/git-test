# NT70 Quest: complete app overview

*A reference for planning what comes next. It describes the app as it is on `master` (version 1.5, December 16, 2026), how it is built and run, and what the next big ideas would touch.*

---

## 1. What the app is

NT70 Quest is a web app for a youth group of young adults (18+). Together they read **the whole New Testament, Matthew to Revelation, in 70 days**: 260 chapters, about 4 a day. Everything is **King James Version**.

It turns the reading plan into a light role-playing game:

- **A character:** each person builds a first-century character with a Bible name or their own first name.
- **Tribes:** everyone is placed into one of **four tribes**: Judah, Benjamin, Levi and Ephraim.
- **The journey:** reading moves your character along **Jesus' journey from Bethlehem to Jerusalem**, arriving for the Passover on Day 70.
- **Weekly unlocks:** every 7 days unlocks an Old Testament **Victory Moment** to discuss.
- **Rewards:** streaks, badges, unlockable clothing, keepsakes, quizzes, emoji reactions and a group chat keep it social and motivating.

| | |
|---|---|
| **Live app** | https://nt70-quest.web.app |
| **Test site** (sample data, red "Test environment" bar) | https://nt-quest.web.app |
| **Code** | https://github.com/mcarthur08/git-test |
| **Current schedule** | Day 1 = Thu, Oct 22, 2026 · Day 70 = Wed, Dec 30, 2026 |
| **People** | McArthur (owner, leader) · Fred Gravil (developer, collaborator) |

---

## 2. A tour of the app (what a reader sees)

### Signing in
- **Three ways in:** Google, an email link, or a **username + password**. The username option needs no email, for youth whose email or Google sign-in doesn't work.
- **Forgotten passwords:** these can't be reset. The person makes a new username, and a leader taps **Recover** on the old character to move all progress over.
- **Character creation:** first-timers see a **quick start**: pick a name, tap **Surprise me** for a ready-made look, done. Everything else can be customized later.

### Header (top of every screen)
- **Chat bubble:** the group chat, with a red number for new messages.
- **?:** How it works, a short guide.
- **Your avatar:** opens Me.
- **Save status:** shows "Saving… / Saved / Not saved · tap to retry".

### Bottom tabs: Today · Journey · Group · Victories · Me

**Today**
- **Today's reading:** the day number, date and chapters, with **Read Day X** (in-app reader) and **I already read it**.
- **Continue reading:** jumps back to the verse you stopped at (the bookmark).
- **Weekly recap:** at the start of each week, how you, the group and your tribe did.
- **Catching up:** calm, guilt-free help with one clear next step, plus **Mark everything read through Day X** for paper-Bible readers.
- **Quiz nudge:** for the last day you read.
- **Reactions received:** who reacted to you in the last 24 hours.
- **Journey card:** where your character is on the road.
- **My progress:** stats, badges, and the next Victory Moment.
- **See the full plan:** opens the Plan.

**Plan** (from Today)
- **List view** (default): every day, week by week, with a **checkbox for each chapter**. Ticking the last chapter completes the day. Each day also has **Read in the app**, **Mark all read** and **Quiz**.
- **Calendar view:** 70 day tiles colored by section of the New Testament (Gospels, Acts, Paul's letters, Hebrews & general letters, Revelation). Tapping a tile shows that day's chapter checkboxes.

**Reader** (in-app KJV)
- **The day's chapters** are shown with chapter jump buttons, text size A− / A+, and a page color switch (White/Sepia in light mode).
- **Bookmarks:** your place saves automatically as you scroll, and you can tap any verse to bookmark it.
- **At the end:** "Read Day X+1", the quiz, or undo.

**Daily quiz** (7 questions, generated from that day's KJV text)
- **Question types:** Who said it? · Who did it? · What happened? · Which verse was in today's reading? · Finish the verse · Who or where?
- **Scoring:** best score per day is saved as "6/7". A perfect score adds **1 point to your tribe**.

**Journey** (map)
- **The map:** a painted map of the land with **13 stops**: Bethlehem → Nazareth → River Jordan → The Wilderness → Cana → Capernaum → Sea of Galilee → Bethsaida → Caesarea Philippi → Samaria → Jericho → Bethany → Jerusalem.
- **Everyone on the road:** every reader appears at their spot, and you can zoom in to see names. There's a **full-screen map**, landmarks by each town, and your character **walks** to new stops.
- **Each stop has:**
  - its story card (KJV reference)
  - an illustrated banner with its own time of day and weather
  - a **keepsake** item you can wear
  - a **walk-around scene**
- **Walk-around scenes:** these are RPG-like, full-screen and animated, with sound in some. You walk, greet people and join in with the story. There's one for all 13 stops:

| Stop | Scene |
|---|---|
| Bethlehem | Born in Bethlehem |
| Nazareth | Growing up in Nazareth |
| River Jordan | Baptized in the Jordan |
| The Wilderness | Tempted in the wilderness |
| Cana | The wedding at Cana (with sound) |
| Capernaum | Fishers of men |
| Sea of Galilee | Peace, be still (the storm) |
| Bethsaida | Feeding the five thousand |
| Caesarea Philippi | Thou art the Christ |
| Samaria | Living water |
| Jericho | Zacchaeus in the sycamore |
| Bethany | Six days before the passover |
| Jerusalem | The Passover |

**Group**
- **The four tribes:** ranked by **average** chapters per member plus perfect-quiz points, so a small tribe can still win. Tap a tribe to see its members.
- **The road to Revelation:** everyone's position on a 70-dot track.
- **Readers:** grouped as **Finished / On pace / Catching up**, with no rank numbers, so it stays encouraging. A **Most improved this week** highlight sits on top.
- **Reactions:** **React** on anyone opens 🙏 🔥 👏 ❤️ 💪 🎉. You get one per friend; it shows for 24 hours, then you can send another.
- **Leader-only actions:** move someone to another tribe, Recover an account, Remove a player.

**Victories**
- **Ten Old Testament Victory Moments,** one unlocking every 7 days:
  1. Red Sea
  2. Hands Held High
  3. Walls of Jericho
  4. Gideon's 300
  5. David and Goliath
  6. The Singers Went First
  7. Fire on Mount Carmel
  8. A Letter Laid Before God
  9. Rebuilding the Wall
  10. Not Even the Smell of Fire
- Each has its story, a KJV verse, a New Testament connection, a "Talk about it" question, and a **discussion thread** (280-character replies).

**Chat** (header bubble)
- **One group conversation:** messages up to 500 characters.
- **Questions:** tick **This is a question** to highlight it. There's an **Open questions** filter, and questions can be marked answered.
- **Leaders:** can pin messages and remove any message.
- **Anyone:** can **Report** a message; leaders review reports in Leader tools.

**Me**
- **Leader tools** (leaders only).
- **Install app:** add it to the phone's home screen.
- **Daily reminder:** adds a 15-minute calendar event every day through Day 70, for Google Calendar or iPhone/Outlook.
- **Appearance:** Light (Desert morning, the default) or Dark (Lamplight).
- **Character editor:**
  - a pinned preview
  - tabs
  - **role presets**
  - a full-screen character view
  - account info (Account ID, sign out)
  - version number and **What's new**

**Leader tools**
- Group name, Day 1 date (Day 70 must land by Dec 31), and tribe names.
- Reported chat messages.

**What's new popups**
- Each release has a version number and a popup. It shows once per device after its start time, and anyone who skipped versions sees everything they missed in one popup.

| Version | Date | Highlights |
|---|---|---|
| 1.0 | Oct 22 | Launch |
| 1.1 | Oct 23 | Tribe rosters, daily quiz, cheers, Victory discussion, in-app reader, weekly recap |
| 1.2 | Oct 24 | Daily reminders, ? guide, kinder leaderboard, bigger text, quick start |
| 1.3 | Oct 30 | Group chat, reading bookmark, 7-question quiz |
| 1.4 | Oct 30 | Desert morning light theme |
| 1.5 | Dec 17 | Tick off each chapter, emoji reactions |

---

## 3. Characters (current system)

**How they're drawn:**
- Characters are **drawn in code** (SVG), not pictures. There are two styles:
  - a flat **portrait**, used for avatars and bubbles
  - an outlined **full-body figure**, used on the map, in scenes and in the character view
- Men and women have different silhouettes and clothing.

**Building blocks:**
- **Identity:** Brother/Sister, a Bible name or own first name, and an optional hometown (e.g. "Ruth of Bethel").
- **Face:**
  - 6 skin tones
  - face shape, eyes, eye color, eyebrows and mouth
  - beard (men)
- **Hair and covering:** hair style and color; headcloth or turban (men), veil or coin headdress (women).
- **Clothing:**
  - mantle or shawl color
  - robe (tunic)
  - girdle (sash)
  - jewelry (women)
  - costume patterns
- **Gear:** headgear and a held **item** (prop).

**Unlocks by reading:**
- **Clothing:** better robes, girdles, headgear and items unlock as days are read. Examples: Scarlet robe on day 3, Lydia's purple on day 12, Crown of life on day 70.
- **Keepsakes:** each journey stop adds an item, such as the Bethlehem star, a dove, a cup of new wine, a catch of fish, or the keys of the kingdom.

**Role presets:** 23 gender-appropriate Bible-era trades.
- **Both:** Shepherd/Shepherdess, Tentmaker
- **Men:** Prophet, Scribe, Psalmist, Herald, Watchman, Builder, Carpenter, Fisherman, Farmer, Tax collector, Priest, Warrior, Defender
- **Women:** Prophetess, Midwife, Nurse, Merchant, Weaver, Farm laborer, Water-bearer, Singer

A role dresses the character and fits the outfit to what the person has unlocked; face, hair and name stay as they are.

**Gemini art (not yet in the app):** McArthur generated painted characters and locations with Gemini (Nano Banana) and uploaded 9 images to the top folder of the repository. They haven't been sorted or wired in yet:
- **Scenes:** Bethlehem street, Jordan River, Wilderness
- **Young woman:** two skin tones
- **Scribe**
- **Warrior:** two skin tones
- **Carpenter**

The prompts used are in section 10.

---

## 4. Rewards and progress rules

- **A day counts as read** when it's checked off, or when all its chapters are ticked.
- **Streak:** consecutive calendar days on which something was read. Best streak is tracked too.
- **Badges (13):**
  - First Steps, Kindled, Week Warrior, Gospel Runner
  - Acts of Courage, Steadfast, Halfway Hero, Letter Carrier
  - Unshakable, Hall of Faith, Finisher
  - Sharp Mind (5 perfect quizzes), Scholar (25 quizzes)
- **Unlock popups:** reaching a badge, Victory Moment, map stop or new clothing shows one combined celebration card.
- **Tribe score:** (chapters read + perfect quizzes) ÷ members.

---

## 5. How it's built

| Part | Technology |
|---|---|
| App | **React 18** single-page app, built with **Vite**; installable as a **PWA** with offline reading via a service worker |
| Scenes | **PixiJS** (2D game engine), **xstate** (story steps), **easystar** (path-finding); loaded only when a scene opens |
| Sign-in and data | **Firebase** Authentication + **Cloud Firestore** |
| Hosting | **Firebase Hosting**, with GitHub Pages as a backup copy |
| Bible text | KJV New Testament as JSON in `public/kjv/` (27 books, 7,957 verses) |
| Tests | **Vitest**: 813 automated tests, run on every change |
| Fonts | Plus Jakarta Sans and Fraunces (light theme); Cinzel and Alegreya Sans (dark theme) |

### Code map
| Folder | What's there |
|---|---|
| `src/views/` | One folder per screen (Today, Plan, Reader, Quiz, Journey, Group, Chat, Victories, Me, Leader, SignIn, Help) and one per walk-around scene (Bethlehem … Jerusalem) |
| `src/lib/` | Logic and data: `data.js` (books, 70-day plan, Victory Moments, stops, unlockables, release notes), `player.js` (stats, badges), `quiz.js`, `roles.js`, `chapters.js`, `reactions.js`, `avatar.js`/`portrait.js`/`full.js` (character drawing), `journey.js`/`landmarks.js`/`scenes.js`/`walk.js` (map), one folder per scene's story |
| `src/actions/` | Everything the app does: sign-in, saving, progress, quiz, chat, reactions, bookmarks, chapter ticks, tribes, release notes |
| `src/components/ui/` | Shared pieces: avatar, popups, toast, reminder card, appearance switch |
| `firestore.rules` | Database security rules |
| `scripts/seed-test.mjs` | Fills the test site with a sample youth group |
| `SETUP.md` | Step-by-step setup and admin guide |
| `weekly-reminders.md` | Ten weekly text messages for the group |

### Stored data (Firestore)
| Collection | Holds | Who can write |
|---|---|---|
| `players/<id>` | Name, gender, tribe, look, days read, quiz scores | The person; leaders can only change the tribe |
| `config/plan` | Group name, Day 1 date, tribe names | Leaders |
| `admins/<id>` | Who is a leader | Set by hand in the Firebase console |
| `chapters/<id>` | Chapters ticked in unfinished days | The person |
| `bookmarks/<id>` | Reading bookmark | The person |
| `cheers/<to>_<from>` | Emoji reactions (24 hours) | The sender |
| `messages`, `reports` | Group chat and reported messages | Authors; leaders moderate; only leaders read reports |
| `replies` | Victory Moment discussion | Authors; leaders can delete |
| `transfers/<username>` | Account recovery hand-off | Leaders |

**Privacy:** real names and emails are never shown to other youth. Only the chosen name appears.

### Environments and releasing
- **Live:** every merge into `master` automatically runs the tests and deploys to https://nt70-quest.web.app.
- **Test:** the `nt-quest` Firebase project (display name "nt70-quest-test"):
  - every pull request gets its own preview link there
  - `staging` deploys to https://nt-quest.web.app
  - database rules publish there automatically
  - **Seed test data** in GitHub Actions resets the sample group
- **Database rules on the live project are published by hand.** Copy `firestore.rules` into Firebase › nt70-quest › Firestore › Rules › Publish after any rules change.
- **Releases:** add an entry at the top of `RELEASES` in `src/lib/data.js` (version, start time, title, items) and the What's new popup does the rest.

---

## 6. Built-in assumptions that matter for the next steps

These are the places where the app currently assumes **"New Testament, 70 days, one group"**. Any new reading plan touches them:

| Assumption | Where | Why it matters |
|---|---|---|
| 70 days, fixed | `DAYS = 70`; `players.done` allows days 1–70 in the rules; the 70-dot track | Other plans have other lengths (e.g. 90 days, a year) |
| The plan is the 260 NT chapters split evenly | `PLAN` in `src/lib/data.js` | Other plans need their own chapter lists per day |
| One plan for the whole group | `config/plan` has one start date; progress is "days read" | Several plans need progress per plan |
| Only the NT text is in the app | `public/kjv/` has 27 books | Old Testament plans need the other 39 books (about 4 MB more) |
| Journey stops are tied to days 0–70 | `STOPS` with a `day` each | A longer plan needs its own map and stops, or stops spaced by percentage |
| Victory Moments unlock every 7 days, 10 of them | `VICTORIES` | Longer plans need more, or a different rhythm |
| Quiz questions come from the NT text | `src/lib/quiz.js` | Works for any book once its text is loaded; event questions suit narrative books best |
| Badges name NT milestones | `BADGES` in `player.js` | E.g. "Gospel Runner" and "Letter Carrier" are NT-specific |

---

## 7. Next steps to plan

### A. Character updates
**Today:** code-drawn characters with lots of customization, role presets, unlocks and keepsakes. The painted Gemini art isn't used yet.

**Ideas on the table:**
1. **Painted characters (Gemini):** a "choose your character" screen of painted role portraits, by gender and three skin tones each, with painted location backgrounds. Customizing would become choosing role → look → background, and unlocks would become new scenes and frames.
2. **Keep the drawn characters, add painted art where it shines:** welcome page, role picker and stop cards.
3. **Mixed:** painted portraits for choosing a role; drawn figures for the map and scenes, because those need movement and outfit changes.

**Decisions needed:**
- Painted, drawn or mixed?
- Which roles, for women and men?
- How many looks per role?
- What unlocks as people read?

**Work involved:**
- Sorting the uploaded images into `art/`
- Removing the green backgrounds
- Making face crops for small avatars
- Building the picker

### B. RPG-like scenes for the full Bible
**Today:** 13 walk-around scenes, one per New Testament stop, built on a shared scene framework (`src/views/play/`, `src/lib/play/registry.js`). Each scene has a story with parts, people who move on their own, greeting, and joining in. Cana has sound.

**To extend to the whole Bible:**
- **Choose scenes for Old Testament stories,** for example:
  - Creation, Noah, Abraham, Joseph, the Exodus/Red Sea, Sinai
  - Jericho, Gideon, Ruth, David and Goliath, Elijah on Carmel
  - Daniel, Esther, Nehemiah's wall
  
  Several already exist as Victory Moments, which could become playable scenes.
- **A map for the Old Testament journey** (e.g. Ur → Canaan → Egypt → Sinai → Promised Land → Jerusalem → Babylon → return), or a timeline instead of a map.
- **How scenes unlock:** by reaching a stop, or by reading the chapter where the story happens.
- **Art direction:** keep the current drawn style so all scenes match, or move to the painted Gemini style. A switch would mean redrawing the existing 13.
- **Performance:** each scene loads on its own. Phones have limited memory, which Fred already tuned for in the Cana scene.

### C. Different reading plans (suggested and chosen by others)
**Goal:** more than the NT in 70 days, for example:
- the whole Bible in a year
- the Gospels in 30 days
- Psalms and Proverbs
- chronological order
- plans suggested by members

**Questions to answer:**
- **Who can create a plan:** leaders only, or anyone (with leader approval)?
- **Plan shape:** chapters per day, length, start date. Is it fixed for everyone, or can each person start any time?
- **One plan at a time per person, or several?** Does progress carry over when the same chapter is in two plans?
- **Groups:** do tribes, the leaderboard, chat and reactions work per plan? Can friends join someone else's plan?
- **Suggesting plans:**
  - A **"Suggest a plan"** form (name, description, books or chapter list, length).
  - Leaders approve before it's listed.
  - Others can browse and **join**.
- **What travels with a plan:** its own map or journey, Victory Moments, badges and quizzes, or shared ones.

**Work involved (rough order):**
1. Load the whole KJV (Old Testament text).
2. Turn the fixed 70-day plan into a **plan definition** (id, title, days → chapters, start date).
3. Store progress per plan (e.g. `players/<id>/plans/<planId>`).
4. Make the plan screen, Today, quiz and reader read from the chosen plan.
5. Add plan browsing, joining and suggesting, with leader approval.
6. Make the journey, Victory Moments and badges per plan, or general.
7. Write rules and tests for each step.

### D. Smaller ideas noted along the way
- **Tribe order display:** places 1st–4th, ▲/▼ movement arrows, and cards sliding into order. This was built and shelved, and can come back.
- **Side-scrolling "Road view":** see who's ahead of and behind you at your stop. Paused, with prompts ready.
- **Hand-written quiz questions** for the letters, which have few story events.
- **Push notifications:** today it's calendar reminders only.

---

## 8. How to run a change (the workflow so far)

1. **Describe the change** (in Claude Code, or to Fred).
2. **A pull request is opened.** It gets an automatic test-site preview link and an automated code review.
3. **Check the preview** on your phone: https://nt-quest--pr…web.app, using test data.
4. **Say "merge it".** Tests run and the live site updates within about 2 minutes.
5. **If the PR changed `firestore.rules`,** publish them to the live project by hand.
6. **The What's new popup** announces the release at the time set.

---

## 9. Where to find more
- **SETUP.md:** setup, leaders, test environment, chat moderation, announcing updates, offline use and code layout.
- **weekly-reminders.md:** weekly texts for the group.
- **Firebase console:**
  - live: https://console.firebase.google.com/project/nt70-quest
  - test: https://console.firebase.google.com/project/nt-quest
- **GitHub Actions:** deploys, the test site, sample data and tests, at https://github.com/mcarthur08/git-test/actions

---

## 10. Art prompts used (Gemini / Nano Banana)

**Style rules used for characters:**
- Hand-painted 2D game illustration: bold dark outlines, flat colors with soft cel shading, a warm earthy palette, and historically grounded first-century clothing.
- One character per image: full body, facing the viewer, portrait 2:3, at the same scale and baseline every time.
- Flat pure-green (#00FF00) background, no green on the character, no text.

**Location backgrounds:** the same painted style, no people or animals, tall 2:3 (or wide 3:1 layers for scrolling). Things to avoid: photorealism, camera blur, borders, and repeated copies.

**Lessons learned:**
- Ask Gemini to *redraw* a photo-like result "in the style of the attached character image".
- Don't ask it to upscale or tile; it repaints instead. Resizing and seamless joins are better done in code.
