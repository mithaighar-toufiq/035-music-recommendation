# #035 Music Recommendation — Intermediate

A taste quiz that scores a **sample catalogue of 24 invented tracks** and explains every recommendation. The scoring engine is real; the songs and artists are made up, and nothing plays or streams.

## Features
- Preference sliders: energy, mood (sad to happy), tempo, acoustic vs electronic; genre multi-pick chips; instrumental-only toggle.
- One-tap presets (Workout, Study focus, Chill evening, Party) that set sliders + genres and re-rank instantly.
- Real scoring: weighted Euclidean distance over the four features, + genre-pick bonus, + learned like/dislike feedback per genre; ranked top 8 with match % and bar.
- Human-readable reasons per track ("energy 85 is close to your 80", "Lo-fi is a genre you picked", "you liked Jazz before"…).
- Feedback loop: "Like genre" / "Not for me" adjusts future rankings and persists, along with your sliders/genres, in `localStorage`.
- Empty/error handling if filters exclude everything.

## How to run
Open `index.html` in any browser (works from `file://`). No server, account, or internet needed.

## Tech
One self-contained HTML file: inline CSS, vanilla JavaScript, inline SVG logo, `localStorage` only. No CDN, external assets, APIs, audio, or network calls.

## Honest limits
- The catalogue is 24 invented tracks with hand-set feature values — this demonstrates recommendation logic, not a real music library.
- Match % is a relative score within this small catalogue, not a probability you'll like the song.
- Feedback is per-genre (simple and explainable), not per-artist or collaborative filtering.

Built by MITHAIGHAR TOUFIQ
