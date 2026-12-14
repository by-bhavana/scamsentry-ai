# ScamSentry AI – Stage 1 prototype with Buddy

## Run on Windows
1. Right-click `scamsentry-buddy.zip` > Extract All... (do not run it from inside the zip).
2. Open the extracted `scamsentry-buddy` folder.
3. Double-click `index.html`. It opens in Edge or Chrome. No install, no internet needed.
4. Click Dashboard, paste a message such as:
   Your account will be blocked, complete KYC and share OTP urgently
   then click Check message. Buddy reacts and speaks. Use "Buddy settings" for girl/boy, language, sound.

Keep the `assets` folder next to `index.html`, or the characters will not show.

Optional local server (only if images do not load): open Command Prompt in the folder and run
`py -m http.server 8000`, then visit http://localhost:8000

## What works (tested in Chromium at 390 px and 1280 px wide)
- Message check for SMS, WhatsApp, email and job offers: risk level, matched phrases, plain-language reasons, next steps
- Buddy (girl or boy) with pose matched to result; Listen and Repeat buttons; 5 languages when the device has the voice
- Learn page (6 common scams), Emergency help (1930, cybercrime.gov.in, lost-money steps), local history with delete

## What does not work / limits
- Detection is fixed keyword rules, not a trained AI model. It can miss scams and flag harmless text.
- Detailed reasons are in English only; spoken output covers the verdict, next steps and the never-share warning.
- Spoken Telugu, Tamil, Marathi, Hindi text was drafted by me and needs a native-speaker review. Speech not tested on real phones.
- Not built: link/QR/screenshot/call checks, accounts, backend, family and admin tools.



## Pastel redesign + floating Buddy (latest)
Design: ivory #F8F5EF background, sage #B9CDBB primary, peach #F3C8B7 secondary, lavender #D8C9EA decoration, dusty rose #E9BFC7 highlights, charcoal #49443F text. One light theme only (no dark mode).
Buddy: floats in the hero on the home page; on laptops it then sits in a bottom corner and drifts toward the cursor (max ~34 px) with a head tilt; on phones/tablets it lives in the app header so it never covers content. Tap it for a tip (read aloud if sound is on). Minimise with the small "-" button; restore with the round chip.
Settings (Dashboard > Buddy settings): show floating Buddy, float/follow on-off, girl/boy, language, sound. The system "reduce motion" setting also stops floating and following.
Honest limits: the Buddy images are single flat pictures, so there is no real eye tracking or blinking. "Following" is a gentle lean and head tilt, and "waving" is the Welcoming picture. Cursor position is never stored or sent.

## Share a suspicious message (new)
Real and tested (Chromium, desktop + mobile widths, plus a simulated share):
- Share page with 3 choices: paste text, choose a screenshot, share from another app
- First-use privacy promise (Buddy voice in 5 languages), with Continue and Not now; asked once, only before sharing/screenshot use
- Chosen screenshots are shown from memory only (never saved), removed when you check, press Remove or Not now
- "Delete my history and any picture" button; nothing is sent to any server
- Service worker + manifest receive text/images shared to the installed web app; tested by simulating the share request on http://localhost. Shared items are held briefly in the browser cache, then deleted on read; nothing is checked until you press Check

NOT tested / needs setup:
- The real Android Share menu (no phone available). Needs the app opened from HTTPS (or localhost) and installed ("Add to Home screen"). A LAN address like http://192.168.x.x is not HTTPS, so it will not install.
- Reading words from a screenshot (OCR): not included, not tested. Needs tesseract.js files in vendor/tesseract/ (see vendor/tesseract/README.txt) AND the local server below, because browsers block this from file://. Until then you type/paste the words.
- Not built, and not planned without explicit user permission: automatic WhatsApp/SMS/call/notification monitoring. That would need a native Android app.

## Local server (Windows) for sharing features
Open Command Prompt in the `scamsentry-buddy` folder and run: py -m http.server 8000
Then open http://localhost:8000/index.html in Chrome. (The Share menu / install features work only from http://localhost or HTTPS.)

## Hosting for real Android sharing
Upload the whole folder to any free static HTTPS host (for example GitHub Pages or Netlify), open it on the phone in Chrome, choose Install app. Not tested by the author.

## Pose mapping
Low = Happy, Medium = Thinking, High = Concerned, Critical = Stop, Home page and settings = Welcoming.

## Files
- index.html – the whole app (HTML, CSS, JavaScript)
- assets/buddy/ – 10 optimised WebP images used by the app (cleaned of stray fragments, 440 px tall)
- assets/supplied-png/ – your supplied PNGs, unchanged

## Notes
Spoken warnings use the browser/Windows voices. Telugu, Tamil, Marathi and Hindi need a matching voice installed
(Windows Settings > Time & language > Speech); otherwise the page says no voice is available.
Scan history is stored only in the browser. This prototype is the front end only; no backend yet.
