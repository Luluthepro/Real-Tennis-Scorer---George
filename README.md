# Real Tennis Scorer

A tablet-friendly real tennis scoring prototype with:

- setup for singles/doubles, handicap table selection, games per set, and match format
- service/hazard chase maps with clickable chase regions
- automatic end swaps for two chases, or one chase at game point
- Dedan, Winning Gallery, and Grille scoring shortcuts
- match summary with per-side scoring-opening counts and average chase length

## Run Locally

Open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Then visit:

```text
http://127.0.0.1:8000/
```

## GitHub Pages

This is a static site. After pushing the files to GitHub, enable Pages from the repository settings and choose the main branch root folder.
