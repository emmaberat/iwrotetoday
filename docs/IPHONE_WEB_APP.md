# I Wrote Today on iPhone, as a web app

iPhone users don't need the App Store. They open the website in Safari and add it to their Home Screen. After
that it has its own icon, opens full screen without the Safari bars, and works offline.

**The link to share:** https://emmaberat.github.io/iwrotetoday/

## How an iPhone user installs it

1. Open the link in **Safari** or **Chrome** (Chrome needs iOS 16.4 or newer; in Chrome the Share button is in the
   address bar at the top right, and "Add to Home Screen" may be under **More**).
2. Tap the **Share** button (the square with an arrow pointing up, at the bottom of the screen, or behind the
   "..." button on newer iPhones).
3. Scroll down and tap **Add to Home Screen**, then **Add**.
4. Open **I Wrote Today** from the Home Screen from now on, not from Safari. That keeps the writing days safe
   (see below).

The website shows these steps itself on phones (a box with numbered steps, on the welcome page and the main
screen). "got it" hides it on the main screen, but the "how it works" page always keeps it until the app is
installed. Android phones get the Chrome steps instead.

## Daily reminder on iPhone

A web app can't schedule its own notifications without a server, so on iPhone the reminder goes into the phone's
Calendar instead. On the "daily reminder" screen, pick a time and tap **add to my calendar**; the phone shows the
event with **Add to Calendar** (or **Add All**). Calendar then alerts them every day at that time.

- Times come in 15-minute steps (8:07 becomes 8:00), because each time is a ready-made file in `reminders/`.
- To stop it, delete the "Did you write today?" event in Calendar.
- It reminds even on days they've already checked in (the store apps stay quiet on those days).

## How it compares to a store app

| | Web app (Home Screen) | Store app |
| --- | --- | --- |
| Icon, full screen, works offline | Yes | Yes |
| One-tap check-in, quotes, calendar, share | Yes | Yes |
| Daily reminder | Calendar alert | Real notification, skips days you wrote |
| Red badge on the icon | No | Yes |
| Found by searching the App Store | No, people need the link | Yes |
| Rate in the store | No | Yes (Android) |
| Cost to publish | Free | Apple charges $99 a year |
| Updates | Instant, on the next open | Needs a new build and review |

**Saved writing days:** everything stays on the phone, as in the store apps. Safari may clear a website's data
if it isn't opened for a few weeks, but it doesn't do that for apps added to the Home Screen. That's why step 4
matters. Deleting the Home Screen icon deletes the history, just like deleting a store app.

**Data is separate per place:** history in the Home Screen app, in a Safari tab and in the Android app are three
separate copies. There is no syncing.

## For developers

- The PWA pieces are `manifest.webmanifest`, `sw.js` and the `apple-*` tags at the top of `index.html`.
- `reminders/*.ics` are made by `node scripts/make-reminder-files.mjs`. They are only used by iPhone/iPad
  browsers; other browsers still download a file made on the fly, and the store apps use real notifications.
- GitHub Pages serves `main`, so merging to `main` updates the web app for everyone. Bump `CACHE` in `sw.js`
  whenever `index.html`, images or icons change.
