# A Sacred Calling — Ordination Invitation Website

A responsive, bilingual (English/Malayalam) static invitation website for Dn. Kochilathu Francis.

## 1. Add your four original photographs

Copy your photographs into the `assets` folder and rename them exactly:

- `welcome.jpg` — Photo 1, welcome screen
- `church.jpg` — Photo 2, Marth Mariyam Church
- `deacon-1.jpg` — Photo 3, Dn. Kochilathu Francis
- `deacon-2.jpg` — Photo 4, Dn. Kochilathu Francis

Use JPG or JPEG files. If your originals are PNG or HEIC, export/convert them to JPG first. The website does not recreate or alter the photographs. Use reasonably optimised images (ideally under 1.5 MB each) for faster mobile loading.

## 2. Add optional background music

The project intentionally includes an audio placeholder note rather than an unlicensed recording. Add an original or properly licensed instrumental audio file named:

`assets/sacred-instrumental.mp3`

The music starts only after the visitor taps the welcome screen or music control. The music toggle allows visitors to turn it off. If no MP3 is present, the site still works; the music button explains that the audio file is missing.

## 3. Preview on Android

1. Extract the ZIP file using your phone's Files app.
2. Open the extracted folder and check that `index.html`, `style.css`, `script.js` and `assets` are together.
3. To preview locally, use a code editor app with HTML preview, or upload the project to GitHub/Netlify as described below. Some Android file browsers do not preview local HTML reliably.

## 4. Free publishing with GitHub Pages

1. Sign in to GitHub and create a new **Public** repository, for example `ordination-invitation`.
2. Upload `index.html`, `style.css`, `script.js`, and the complete `assets` folder to the repository's root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish and open the website URL shown in the Pages settings.

## 5. Free publishing with Netlify

1. Open Netlify and sign in.
2. Choose **Add new site → Deploy manually** (wording may vary).
3. Upload the extracted project folder, keeping the files and `assets` folder structure intact.
4. Netlify will provide an HTTPS website URL.

## 6. Before sharing

- Test the site on an Android phone and an iPhone if possible.
- Test the language toggle, countdown, gallery, music toggle and church map link.
- Check that all four photographs are present and correctly named.
- The countdown uses the fixed event time `30 December 2026, 09:15 AM, India Standard Time (UTC+05:30)`.
- The invitation is a static website: no database, paid API or subscription is required.

## Important notes

- Google Fonts are loaded online; if a visitor is offline, the browser will use fallback fonts.
- The audio track is not included because the project must use original or properly licensed music.
- The website is prepared for free static hosting. Actual hosting limits and availability are controlled by the hosting provider.
