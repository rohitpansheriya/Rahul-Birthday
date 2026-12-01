# Happy 32nd Birthday, Rahul! 🎉

A dark neon party 2-stage interactive birthday wish built with plain HTML, CSS, and JavaScript (ready for GitHub Pages):
1. **Stage 1 — 3D Birthday Cake (`cake.js`):** Rotate the 3D cake, enable your microphone, and blow out all 8 candles (or use the **Hold to Blow** fallback button).
2. **Stage 2 — Scratch-Off Mystery Card (`scratch.js`):** Scratch off the metallic neon foil to reveal Rahul's photo, birthday message, and gift.

## Personalize Before Publishing

1. **Add Rahul's Photo:**
   Drop his photo into the `assets/` folder and name it `rahul.jpg` (`assets/rahul.jpg`).
   *(If no photo is added, it automatically displays a glowing neon `R` monogram.)*
2. **Edit the Message & Gift:**
   Open `index.html` and edit the text inside `.message-box` and `.gift-reveal-box` (`#gift-title` and `#gift-note`).

## Publish Live on GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Share the generated `https://<username>.github.io/<repo>/` link with Rahul!

> **Note:** Microphone access requires HTTPS (which GitHub Pages provides automatically) or `http://localhost` when testing locally.
