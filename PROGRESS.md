# Taara rebuild: progress (read this first after any context reset)

Reference chart: Shivam, 23/08/1990 10:22:29 IST, Agra 27.15N 78.0E. Screenshots/OCR: /tmp/claude-0/-home-claude/27b3a6b1-45ec-5b32-ac5c-c4717c3df747/scratchpad/{shots,ocr}
Old prototype page (recovered, has UI/i18n/places/rashifal/AI code): .../scratchpad/old/proto.html (published artifact K1nD83ti8SvkxvsDMpvqE6; must Read whole file before republish)

## DONE (in /home/claude/astro/src)
- engine.js: Meeus Moon, Standish inner planets, Schlyter Jupiter/Saturn, mean node, Lahiri AYA0=23.85629, ΔT, nutation. Errors vs ref: Sun/Merc/Ven/Moon/Mars <=~1', Jup/Sat <=~3'.
- jyotish.js: KP lords (10/10 match), KP Placidus cusps + significators (all match; KP ayanamsa = Lahiri-0.09), Ashtakvarga (84/84 exact), Panchang, sunrise, Vimshottari 3 levels, Yogini, Char dasha (matches ref), friendship (matches), avkahada (matches), doshas, yogas, karakamsha, Sade Sati/dhaiya phases (match ref table to ~1 day), solar return, gochar, varga D1..D60 (D9 checked).
- features.js: UI renderers for tabs charts/kp/dashas/av/more/gochar/varsh (bilingual L2/NM). Written, NOT yet run or tested.
- Test scripts in /home/claude/astro/t*.js

## TODO
1. Build shell: take proto.html, replace engine block (lines 89-133) with shim to window.Eng/Jy, patch build() to store lat/lon/tz in C, add tab buttons + sections (charts,kp,dashas,av,more,gochar,varsh) , call features() from paintChart(), extend facts() for AI.
2. Inline engine.js+jyotish.js as separate <script> before main script. Insert features.js before "// ---------- Language, form and navigation ----------".
3. Test with Playwright (Pixel 7 emulation), fix errors.
4. PWA: manifest, sw.js (cache prefix taara-, bump VERSION), icons (PIL), CSP, API-key AI (api.anthropic.com, header anthropic-dangerous-direct-browser-access, model claude-sonnet-5-5), India city download (country-state-city@3.2.1 via unpkg/jsDelivr; UNVERIFIED path/format).
5. Zip taara-app v4, republish artifact (same file path), tell user: validated vs not (Shadbala, Lal Kitab, matching, Panchadhikari NOT done; likely default birth time 10:22).

## 3 Dec update (session 2)
- Shell build DONE: build.py -> dist/taara-artifact.html + dist/taara-test.html; pw.js passes (ERRORS []) all 7 new tabs render.
- NOW: build_pwa.py (reads dist/taara-artifact.html, swaps AI tail for API-key version, city loader from country-state-city@3.2.1 lib/assets/city.json (~8MB, array-of-arrays, column order unknown -> auto-detect), writes dist/pwa/*, zip taara-app-v4.zip)
- Then: pw test pwa, republish artifact, final honest message.
- PWA built+tested (pwpwa.js: SW, manifest, city download w/ column autodetect on mock, API-key flow w/ mock stream, Hindi) ERRORS []. dist/taara-app-v4.zip made.
- REMAINING: SendUserFile zip; republish artifact K1nD83ti8SvkxvsDMpvqE6 from dist/taara-artifact.html; final honest message.
- DONE 3 Dec: zip sent, artifact republished (v4). Only final message left.
- 4 Dec: features2.js (pred/life2/asc/plan/mph/nak/rep/rem tabs) done+tested; PWA rebuilt v4.1.0 (6 flat files, no zip) sent; artifact republished. Remaining: final message only.

## 4 Dec evening: user chose ALL FOUR upgrades
1 Event check (dated past events vs dasha/transit + birth time test), 2 Shadbala+Bhava Bala, 3 Ashtakoota matching + Panchadhikari, 4 Timing score engine.
Plan: new src/jyotish2.js (engine: shadbala, ashtakoota, timing) + src/features3.js (tabs: strength, match, timing, events). Wire in build.py (feat concatenation + tabs list + build_pwa). Be honest: no proof astrology predicts.

## 5 Dec: all four upgrades DONE (v4.2.0)
- src/jyotish2.js (Jy2): shadbala, bhavaBala, ashtakoota, panchadhikari, chartAt/dashaAt, eventFit/eventTest, timingSeries. src/features3.js: tabs strength, match, timing, events + panchBlock in Year ahead + factsStrength for AI.
- Validation: Panchadhikari 2026 matches ref (VEN VEN JUP SAT SUN). Shadbala rank vs ref (bars are rank-only, evenly spaced): Sun, Jupiter, Mercury match; Moon/Mars/Venus/Saturn differ. Bhava top (11) matches. Ashtakoota tables (vasya/yoni/gana) vary by book, unverified vs ref.
- Event check: percentile vs ordinary dates + birth-time shift test (-30..+30). Timing: percentile among own months 18-78, dasha-dominated.
- Built + tested (pw.js, pw4.js en/hi, pwpwa.js ERRORS []). sw.js VERSION 4.2.0. 6 flat files sent; artifact v6 republished.
- Remaining ideas: Lal Kitab planet texts/Teva, Shadbala tuning with more reference data, Trirashi/Dinaratri rule verification (only 2026 data point).

## 5 Dec later: v4.3.0 matchmaking + 11 languages
- Matching tab: Ashtakoota (groom/bride roles) + Dasha Porutham (10, Rajju/Vedha essential) + Mangal for both (partner lat/lon optional). Jy2.porutham in jyotish2.js.
- Languages: src/lang.js. Select #lang (en hi mr gu bn ta te kn ml pa or). UL = UI language, LANG = base prose (hi for hi/mr, else en). Curated 63 labels per language (CUR), names transliterated from Hindi (Tamil has hand-made planets/signs/nakshatras), rest translated by AI (claude-haiku-5-5, user's key, cached in localStorage taara:tr:<code>). MutationObserver translates visible text only. Artifact build uses window.claude sample for the same.
- Fixed bug: Lagna row sign in Charts planet table showed undefined.
- Tests: pw.js (19 tabs), pw4.js en/hi, pwpwa.js, pw6.js (all 9 langs, mock AI). sw.js VERSION 4.3.0.

## 6 Dec: v4.4.0 Kundli Milan view + English/Hindi only
- New top-level view "Kundli Milan" (src/milan.js): two full birth forms (state/city pickers, gender, unknown time), results: verdict, side-by-side charts, Ashtakoota, Dasha Porutham, Mangal for both, running dasha, AI button. Saved in localStorage taara:milan. Old Matching tab removed from tab list (renderMatch kept, unused).
- Language selector shows only en/hi (LANGS filters LANGS_ALL in lang.js; other languages stay in code; stored other languages fall back to en/hi). Tests: pw7.js (milan en/hi), pw6.js needs LANGS_ALL to run again.

## 17-18 Dec: v4.5.0 Palm reading
- New 4th top-level view "Palm reading / हस्तरेखा" (src/palm.js): camera (capture=environment) + gallery inputs, left/right hand, photo downscaled to 1280px JPEG (not saved), AI vision (claude-sonnet-5-5) returns JSON with traced paths per line (life, head, heart, fate, sun, mercury, marriage), mounts, hand shape, summary.
- Canvas overlay with numbered coloured lines + tap-to-highlight legend, per-line detail cards, mounts list, schematic SVG diagram (works without a photo) with the traditional meaning of each line. EN/HI. Honest disclaimer (no scientific basis; no lifespan/health/event predictions).
- Hooks: visionComplete (PWA fetch with key; artifact via sample, untested with real AI). CSP img-src now allows blob: (needed for local photo preview). SW VERSION 4.5.0.
- Test: pw8.js en/hi (mock API: no key, 401, unreadable photo, success). Not tested with a real palm photo.
- Git push: not done yet; no Taara repo exists in the accessible list and gh token is invalid.

## 18 Dec: v4.6.0 Palm reading: guided rules engine (no key needed)
- src/palmrules.js: built-in palmistry rules (7 lines x features: length, depth, curve, start/end, marks; hand shape; 7 mounts; 8 cross-line combos), detailed EN+HI text. Works offline, no AI.
- src/palm.js: step 2 "Describe your lines" (tap options, answers saved in taara:palmans, no photo saved) -> "Read my palm" gives overall picture + line-by-line detail + reflection.
- Optional AI: photo button pre-fills answers + draws overlay (claude-sonnet-5-5 vision, f feature ids validated against rules); "Ask the AI" box with suggestion chips uses chosen answers as context.
- Test: pw9.js (guided flow, persistence, no-key message, ask, AI prefill). GitHub repo ss2381991-droid/Taara (push works after Claude GitHub App access). Local clone at /home/claude/taara.

## 18 Dec: v4.7.0 Palm reading: on-phone photo analysis (no AI, no key)
- src/palmcv.js: skin segmentation, PCA straighten + finger-side flip, finger-web based palm box, thumb-side detection, Hessian ridge map with noise-relative (median) normalisation, minimum-cost path tracing per line inside template corridors, end extension, features (len/depth/curve/slope/start/end/fate,sun,mercury presence/marriage count) -> fills the guided answers. Gives low confidence (fills nothing) if the main lines are not clear.
- Tested ONLY on synthetic palms (strong/weak contrast, mirrored, rotated 22deg, no-lines): correct features, no false lines on lineless image. NOT validated on real palm photos. Marks (breaks/islands/forks), hand shape and mounts are not detected: user answers those.
- UI: primary "Analyse photo on this phone (no key)" + secondary AI button. Test: pcv.js (harness), pw10.js (app flow en/hi).

## 19 Dec: v4.8.0 Palm photo analysis now semi-automatic (user box)
- Real photo from the user showed auto skin-segmentation fails on skin-coloured backgrounds (orange tiles). Replaced the UI flow: rotate photo (fingers up), choose thumb side, drag a box on the palm (finger-web line to wrist crease, palm edges), then palmAnalyseBox() runs ridge tracing inside the box (no segmentation). Corridors/windows retuned on this real palm (life line wide arc; head before heart; dark sleeve pixels masked).
- Result on the user's photo: life line (mid/lower part) and head line found; heart line (faint arch near finger bases) not found, so left for the user; marriage not auto-detected. Only ONE real photo tested. Synthetic regression OK (pcv.js). Harness: pcvbox.js real1.jpg x0 y0 x1 y1 L.
- pw11.js = in-app flow with the real photo.

## 19 Dec: v4.8.1 On-phone palm mode narrowed to what is reliable
- User sent 4 more photos (different angles). Tested 5 photos total with pcvbox.js: life/head long part found in 5/5, but head/life shape, start, depth, heart line and sun/fate presence vary or are wrong across angles (spurious sun line, heart never found).
- Change: on-phone mode now auto-fills only life.len and head.len, draws only life + head (labelled approximate). Everything else left to the user or the AI button. Classical CV is not robust enough for more; real fix = AI read.
- Test photos in scratchpad: real1.jpg, p2..p5.jpg (all 2576x1158, rotate CCW before use). Boxes: real1 .20 .43 .90 .775; p2 .38 .50 .93 .77; p3 .17 .50 .87 .82; p4 .32 .48 .90 .80; p5 .30 .48 .90 .80.
