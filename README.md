# Taara (Vedic astrology app)

Everything is in this one folder (flat, no sub-folders), so it can be uploaded from the GitHub website on a phone.

## Put it online (GitHub Pages)
1. On github.com create a new public repository, for example `taara`.
2. Tap Add file > Upload files and upload ALL files from this folder: index.html, sw.js, manifest.webmanifest, the five .png icons and this README. Commit.
3. Settings > Pages > Source: Deploy from a branch > main > / (root) > Save.
4. After a minute open https://YOUR-USERNAME.github.io/taara/

## Install
- Android (Chrome): menu > Install app / Add to Home screen.
- iPhone (Safari): Share > Add to Home Screen.

## AI reader
The AI tab needs your own Anthropic API key (console.anthropic.com). It is stored only in this browser and sent only to api.anthropic.com. Everything else works without a key.

## Updating
When you change any file, edit `VERSION` at the top of sw.js (for example 4.0.1), otherwise phones keep the old cached copy.

## Honest notes
Calculations are done on the phone (Lahiri ayanamsa, Meeus Moon, Standish/Schlyter planets). Planet longitudes agree with the reference app to roughly 1 arc-minute (Jupiter and Saturn up to about 3). Astrology itself is not scientifically validated.
