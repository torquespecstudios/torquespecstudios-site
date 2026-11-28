# Torque Spec Studios website

This repo is the public website (GitHub Pages). It also holds the public beta copy of each game.
Each game also has its own **private** backup repo on GitHub.

## Rule: every game change goes to the game's own repo too

Whenever you change a game, commit and push the change to **both** places:

1. **The game's private repo** (its own backup and full history), and
2. **this site repo**, if the game has a public beta page here.

Never put one game's files into another game's repo.

| Game | Private repo | Beta copy in this site repo |
| --- | --- | --- |
| Swervy | `torquespecstudios/swervy` (game file `hairpin.html`) | `play/index.html` (beta), `swervy/` (game page) |
| Swoopy Wings | `torquespecstudios/swoopy` (game file `swoopy.html`) | `swoopy-beta/` (beta, restored Nov 28, 2026) |
| Tuggy | `torquespecstudios/tuggy` | `tug/index.html` (beta, restored Nov 22, 2026) |
| Scoopy | `torquespecstudios/scoopy` | `scoopy-beta/` (beta, restored Nov 28, 2026) |
| Poker Floor | `torquespecstudios/poker-floor` (source at `app/index.html`; build the site copy with `node scripts/web.mjs`) | `poker/index.html` (scrambled build; home-page section since Nov 28, 2026) |

**Nov 28, 2026: all betas are back on the site** (Swervy, Swoopy Wings, Tuggy, Scoopy) plus a Poker Floor section on the home page. The Nov 21 takedown of Swoopy and Scoopy is undone; their pages, home-page sections and images are restored.

## Rule: every game page on this site is scrambled

**This repo is public, so nothing readable goes in it.** Every game page here is a scrambled (obfuscated) build. The readable code lives only in each game's private repo.
After copying or rebuilding a game page from its private repo (as the notes below describe), scramble it in place before committing:

```sh
cd _tools && npm ci && cd ..          # once
node _tools/scramble.mjs tug/index.html     # or play/, swoopy-beta/, scoopy-beta/
```

The tool uses game-safe settings (no slowdowns in the 60 fps loop), keeps the copyright comment, strips other HTML comments, and marks the page `<meta name="build" content="scrambled">`. It skips a page that is already scrambled, so always start from a fresh readable copy. Poker Floor is scrambled by its own repo's `node scripts/web.mjs` instead. Before committing, check that the page has the scrambled marker. Test the game in a browser after scrambling.

Notes:
- **Poker Floor:** `poker/index.html` is a scrambled build made in the poker-floor repo with `node scripts/web.mjs`; copy `dist/web/index.html` here. Like the game betas it has a noindex tag and is not in sitemap.xml; the home page links to it (#poker). Commit style: "Poker Floor vN: what changed".
- **Tuggy:** `tug/index.html` here is the private repo's `index.html` plus the site's copyright lines and visit counter, then scrambled. Use the same commit message (e.g. "Tuggy beta v36").
- **Scoopy:** the private repo holds the full project (`index.html`, README, icons, Capacitor files). `scoopy-beta/index.html` here is the same game with beta-only `<head>` tags added (noindex, Open Graph, manifest) and the offline `lib/three.min.js` fallback line removed. Make game changes in the private repo first, then copy them into `scoopy-beta/index.html`, keeping those head differences. Bump the version label in Settings ("Scoopy beta vN") in both.
- **Swervy:** `play/index.html` is the private repo's `hairpin.html` with beta-only `<head>` tags added; keep those when copying.
- **Swoopy:** rebuild `swoopy-beta/` from the private repo with `python3 web/build_beta.py <this repo>/swoopy-beta` (its icon step uses macOS `sips`; elsewhere keep the existing icon.png), then add the site's copyright lines after the first line, then scramble.
- Each private repo also has its own `CLAUDE.md` with the same rule.
- If you can't push to a game's private repo (for example a cloud session without access to it), say so plainly to the user. Don't skip it silently, and don't push it to a different repo instead.
- Commit messages follow the existing style: "<Game> beta vN: what changed".

## Visit counting (GoatCounter)

Every page on this site has this line just before `</head>`:

```html
<script data-goatcounter="https://torquespecstudios.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
```

It is a website-only addition. When you copy or rebuild a game's beta page from its private repo (Tuggy, Swervy, Swoopy, Scoopy), put this line back if the copy removed it. Any new page added to the site gets it too. Stats: torquespecstudios.goatcounter.com
